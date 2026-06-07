const db = require("../config/db");
const nodemailer = require("nodemailer");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const bcrypt = require("bcrypt");

const saltRounds = 10;

const resumeAnalyzer = require("../utils/resumeAnalyzer");

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads/resumes");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF, DOC, and DOCX files are allowed"), false);
  }
};

const upload = multer({ storage, fileFilter });

// Email configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

function generatePassword(email, phone) {
  const emailPart = email.split("@")[0];
  const phonePart = phone ? phone.slice(0, 5) : "12345";
  return `${emailPart}${phonePart}`;
}

async function sendCredentialsEmail(email, password) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your SmartResume.Pro Account Credentials",
    text: `Here are your login credentials:\n\nEmail: ${email}\nPassword: ${password}\n\nPlease keep this information secure.`,
    html: `<p>Here are your login credentials:</p>
           <p><strong>Email:</strong> ${email}</p>
           <p><strong>Password:</strong> ${password}</p>
           <p>Please keep this information secure.</p>`,
  };

  await transporter.sendMail(mailOptions);
}

exports.register = [
  upload.single("resumeLink"),
  async (req, res) => {
    try {
      const { email, phone, password, resumeDescription, ...rest } = req.body;

      // Check if user exists
      const [existingUser] = await db.query(
        "SELECT * FROM individuals WHERE email = ? OR phone = ?",
        [email, phone]
      );

      const isPasswordProvided = !!password;
      let hashedPassword;
      if (isPasswordProvided) {
        hashedPassword = await bcrypt.hash(password, 10);
      }

      let individualId;
      let isNewUser = false;

      if (existingUser.length > 0) {
        individualId = existingUser[0].id;

        // Use existing hashed password if no new password provided
        const passwordToUse =
          isPasswordProvided && hashedPassword
            ? hashedPassword
            : existingUser[0].password;

        // Update existing user
        await db.query(
          `UPDATE individuals SET 
           firstName = ?, 
           lastName = ?, 
           password = ?,
           ${req.file ? "resumeLink = ?," : ""}
           ${resumeDescription ? "resumeDescription = ?," : ""}
           phone = ?
           WHERE id = ?`,
          [
            rest.firstName || existingUser[0].firstName,
            rest.lastName || existingUser[0].lastName,
            passwordToUse,
            ...(req.file ? [`/uploads/resumes/${req.file.filename}`] : []),
            ...(resumeDescription ? [resumeDescription] : []),
            phone || existingUser[0].phone,
            individualId,
          ].filter(Boolean)
        );

        // Delete old resume file if new one uploaded
        if (req.file && existingUser[0].resumeLink) {
          const oldFilePath = path.join(
            __dirname,
            "..",
            existingUser[0].resumeLink
          );
          if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath);
          }
        }
      } else {
        // Create new user with hashed password or generated password
        const finalPassword = isPasswordProvided
          ? hashedPassword
          : generatePassword(email, phone);

        const [result] = await db.query(
          `INSERT INTO individuals 
           (firstName, lastName, email, phone, password, 
           ${req.file ? "resumeLink," : ""}
           ${resumeDescription ? "resumeDescription," : ""}
           createdAt)
           VALUES (?, ?, ?, ?, ?, ${
             req.file || resumeDescription ? "?, " : ""
           }NOW())`,
          [
            rest.firstName,
            rest.lastName,
            email,
            phone,
            finalPassword,
            ...(req.file ? [`/uploads/resumes/${req.file.filename}`] : []),
            ...(resumeDescription ? [resumeDescription] : []),
          ].filter(Boolean)
        );
        individualId = result.insertId;
        isNewUser = true;
      }

      // Analyze resume if file or description provided
      if (req.file || resumeDescription) {
        try {
          let resumeText = "";

          if (req.file) {
            const filePath = path.join(
              __dirname,
              "../uploads/resumes",
              req.file.filename
            );
            resumeText = await resumeAnalyzer.extractTextFromPDF(filePath);
          } else if (resumeDescription) {
            resumeText = resumeDescription;
          }

          const analysis = await resumeAnalyzer.analyzeResume(resumeText);

          // Save analysis results
          await db.query(
            "UPDATE individuals SET overallScore = ? WHERE id = ?",
            [analysis.overallScore, individualId]
          );

          // Delete old analysis scores
          await db.query(
            "DELETE FROM analysis_scores WHERE individualId = ? AND isUpdated = FALSE",
            [individualId]
          );

          // Insert new analysis scores
          for (const score of analysis.analysisScores) {
            const [scoreResult] = await db.query(
              "INSERT INTO analysis_scores (individualId, category, score, feedback) VALUES (?, ?, ?, ?)",
              [individualId, score.category, score.score, score.feedback]
            );

            // Insert suggestions
            for (const suggestion of score.suggestions || []) {
              await db.query(
                "INSERT INTO analysis_suggestions (analysisScoreId, suggestion) VALUES (?, ?)",
                [scoreResult.insertId, suggestion]
              );
            }
          }
        } catch (analysisError) {
          console.error("Resume analysis failed:", analysisError);
        }
      }

      // Get the full user data to return
      const [individual] = await db.query(
        "SELECT id, firstName, lastName, email, phone, resumeLink, resumeDescription, overallScore, createdAt FROM individuals WHERE id = ?",
        [individualId]
      );

      // Only send credentials email for new users without password provided during registration
      if (isNewUser && !isPasswordProvided) {
        try {
          await sendCredentialsEmail(
            email,
            password || generatePassword(email, phone)
          );
        } catch (emailError) {
          console.error("Failed to send email:", emailError);
        }
      }

      res.status(201).json({
        success: true,
        message:
          existingUser?.length > 0
            ? "Profile updated successfully"
            : "Registration successful",
        data: individual[0],
      });
    } catch (error) {
      if (req.file) {
        const filePath = path.join(
          __dirname,
          "../uploads/resumes",
          req.file.filename
        );
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }

      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
];

// Login individual
exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const [individual] = await db.query(
      "SELECT id, firstName, lastName, email, phone, resumeLink, resumeDescription, overallScore, createdAt FROM individuals WHERE email = ? OR phone = ?",
      [identifier, identifier]
    );

    if (individual.length === 0) throw new Error("Individual not found");

    // In a real application, you should use bcrypt to compare hashed passwords
    const [passwordCheck] = await db.query(
      "SELECT password FROM individuals WHERE id = ?",
      [individual[0].id]
    );

    const isPasswordValid = await bcrypt.compare(
      password,
      passwordCheck[0].password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // if (passwordCheck[0].password !== password)
    //   throw new Error("Invalid password");

    res.status(200).json({
      success: true,
      data: individual[0],
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

// Get individual by ID
exports.getUser = async (req, res) => {
  try {
    const [individual] = await db.query(
      "SELECT id, firstName, lastName, email, phone, resumeLink, resumeDescription, updatedResumeLink, updatedResumeDescription, overallScore, createdAt FROM individuals WHERE id = ?",
      [req.params.userId]
    );

    if (individual.length === 0) throw new Error("Individual not found");

    // Get analysis scores
    const [scores] = await db.query(
      "SELECT id, category, score, feedback FROM analysis_scores WHERE individualId = ? AND isUpdated = FALSE",
      [req.params.userId]
    );

    // Get suggestions for each score
    for (const score of scores) {
      const [suggestions] = await db.query(
        "SELECT suggestion FROM analysis_suggestions WHERE analysisScoreId = ?",
        [score.id]
      );
      score.suggestions = suggestions.map((s) => s.suggestion);
    }

    const response = {
      ...individual[0],
      analysisScores: scores,
    };

    res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllIndividual = async (req, res) => {
  try {
    const [individuals] = await db.query(`
      SELECT 
        i.id,
        i.firstName,
        i.lastName,
        i.email,
        i.phone,
        i.resumeLink,
        i.resumeDescription,
        i.overallScore,
        i.updatedResumeLink,
        i.updatedResumeDescription,
        i.updatedOverallScore,
        i.createdAt,
        p.transactionId,
        p.plan,
        p.amount,
        p.noOfResume,
        p.paymentStatus,
        p.createdAt AS paymentCreatedAt
      FROM individuals i
      LEFT JOIN payments p ON p.id = (
        SELECT id FROM payments 
        WHERE individualId = i.id 
        ORDER BY createdAt DESC 
        LIMIT 1
      )
      ORDER BY i.createdAt DESC
    `);

    res.status(200).json({
      success: true,
      data: individuals,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.updateUpdatedResumeLink = [
  upload.single("updatedResumeLink"),
  async (req, res) => {
    try {
      const { id } = req.params;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file uploaded",
        });
      }

      // Check if individual exists
      const [existing] = await db.query(
        "SELECT * FROM individuals WHERE id = ?",
        [id]
      );

      if (existing.length === 0) {
        // Delete the uploaded file as no user found
        const filePath = path.join(
          __dirname,
          "../uploads/resumes",
          req.file.filename
        );
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }

        return res.status(404).json({
          success: false,
          message: "Individual not found",
        });
      }

      // Delete old updated resume file if exists
      if (existing[0].updatedResumeLink) {
        const oldFilePath = path.join(
          __dirname,
          "..",
          existing.updatedResumeLink
        );
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      }

      // Update db record with new file path
      const updatedPath = `/uploads/resumes/${req.file.filename}`;
      await db.query(
        "UPDATE individuals SET updatedResumeLink = ? WHERE id = ?",
        [updatedPath, id]
      );

      res.status(200).json({
        success: true,
        message: "Updated resume uploaded successfully",
        updatedResumeLink: updatedPath,
      });
    } catch (error) {
      if (req.file) {
        const filePath = path.join(
          __dirname,
          "../uploads/resumes",
          req.file.filename
        );
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
];
