const db = require("../config/db");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads/profiles");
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
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

const uploadImage = upload.single("profileImage");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendVerificationEmail(college) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: college.email,
      subject: "Your SmartResume.Pro College Account Has Been Activated!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #6f00ff;">Welcome to SmartResume.Pro College Panel!</h2>
          <p>Dear ${college.name},</p>
          
          <p>We're pleased to inform you that your college account has been successfully verified and activated.</p>
          
          <p>You can now access your college dashboard to manage student resumes, track ATS scores, and monitor your students' progress.</p>
          
          <a href="http://smartresumecollege.vercel.app" 
             style="display: inline-block; background-color: #6f00ff; color: white; 
                    padding: 12px 24px; text-decoration: none; border-radius: 4px; 
                    font-weight: bold; margin: 16px 0;">
            Login to Your College Panel
          </a>
          
          <p>If you have any questions or need assistance, please don't hesitate to contact our support team.</p>
          
          <p>Best regards,<br>
          The SmartResume.Pro Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    throw error;
  }
}

exports.registerCollege = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      collegeName,
      universityName,
      address,
      state,
      district,
      password,
      noOfStudents,
    } = req.body;

    // Check if college exists
    const [existingCollege] = await db.query(
      "SELECT * FROM colleges WHERE email = ?",
      [email]
    );

    if (existingCollege.length > 0) {
      return res.status(400).json({ message: "College already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      `INSERT INTO colleges 
       (name, email, phone, collegeName, universityName, address, state, district, password, noOfStudents) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone,
        collegeName,
        universityName,
        address,
        state,
        district,
        hashedPassword,
        noOfStudents || 0,
      ]
    );

    const [newCollege] = await db.query(
      "SELECT id, name, email, phone, collegeName, universityName, address, state, district, noOfStudents, verified, createdAt FROM colleges WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json({
      message: "College registered successfully.",
      college: newCollege[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.loginCollege = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [college] = await db.query("SELECT * FROM colleges WHERE email = ?", [
      email,
    ]);

    if (college.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const collegeData = college[0];

    // Check if verified
    if (!collegeData.verified) {
      return res.status(403).json({
        message:
          "Your account is not verified yet. Please contact the support team.",
      });
    }

    const isMatch = await bcrypt.compare(password, collegeData.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Remove password from response
    const { password: _, ...collegeWithoutPassword } = collegeData;

    res.json({
      message: "Login successful",
      college: collegeWithoutPassword,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllColleges = async (req, res) => {
  try {
    const [colleges] = await db.query(
      "SELECT id, name, email, phone, collegeName, universityName, address, state, district, noOfStudents, profileImage, noOfStudentsAtsCount, verified, createdAt FROM colleges"
    );

    res.status(200).json({
      success: true,
      count: colleges.length,
      data: colleges,
    });
  } catch (err) {
    console.log("ee", err);
    res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
};

exports.getCollegeById = async (req, res) => {
  try {
    const [college] = await db.query(
      "SELECT id, name, email, phone, collegeName, universityName, address, state, district, noOfStudents, profileImage, noOfStudentsAtsCount, verified, createdAt FROM colleges WHERE id = ?",
      [req.params.id]
    );

    if (college.length === 0) {
      return res.status(404).json({ message: "College not found" });
    }

    res.json(college[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateCollegeVerification = async (req, res) => {
  try {
    const { id } = req.params;
    const { verified } = req.body;

    const [result] = await db.query(
      "UPDATE colleges SET verified = ? WHERE id = ?",
      [verified, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: "College not found",
      });
    }

    // Get the updated college data
    const [updatedCollege] = await db.query(
      "SELECT * FROM colleges WHERE id = ?",
      [id]
    );

    const shouldSendEmail = verified && updatedCollege[0].verified;

    if (shouldSendEmail) {
      await sendVerificationEmail(updatedCollege[0]);
    }

    res.status(200).json({
      success: true,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
    });
  }
};

exports.updateAdminProfile = (req, res) => {
  uploadImage(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ success: false, message: err.message });
    } else if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }

    try {
      const adminId = req.params.id;

      const {
        name,
        email,
        phone,
        collegeName,
        universityName,
        address,
        state,
        district,
        noOfStudents,
        password,
      } = req.body;

      // Fetch existing admin
      const [existingAdmins] = await db.query(
        "SELECT * FROM colleges WHERE id = ?",
        [adminId]
      );

      if (existingAdmins.length === 0) {
        return res.status(404).json({ message: "Admin not found" });
      }
      const existingAdmin = existingAdmins[0];

      // Email uniqueness check
      if (email && email !== existingAdmin.email) {
        const [rows] = await db.query(
          "SELECT * FROM colleges WHERE email = ?",
          [email]
        );
        if (rows.length > 0) {
          // Delete uploaded file if any on error
          if (req.file) cleanupUploadedFile(req.file.path);
          return res.status(400).json({ message: "Email already in use" });
        }
      }

      // Hash password if provided
      let hashedPassword = existingAdmin.password;
      if (password) {
        const salt = await bcrypt.genSalt(10);
        hashedPassword = await bcrypt.hash(password, salt);
      }

      // Determine profileImage path, delete old if being replaced
      let profileImagePath = existingAdmin.profileImage;
      if (req.file) {
        profileImagePath = `/uploads/profiles/${req.file.filename}`;
        // Remove old image file if exists
        if (existingAdmin.profileImage) {
          const oldImagePath = path.join(
            __dirname,
            "..",
            existingAdmin.profileImage
          );
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
      }

      const updates = {
        name,
        email,
        phone,
        collegeName,
        universityName,
        address,
        state,
        district,
        noOfStudents,
        password: hashedPassword,
        profileImage: profileImagePath,
      };

      // Remove undefined fields
      Object.keys(updates).forEach(
        (key) => updates[key] === undefined && delete updates[key]
      );

      const fields = Object.keys(updates)
        .map((key) => `${key} = ?`)
        .join(", ");
      const values = Object.values(updates);
      values.push(adminId);

      const sql = `UPDATE colleges SET ${fields} WHERE id = ?`;
      await db.query(sql, values);

      const [updatedAdmins] = await db.query(
        "SELECT id, name, email, phone, collegeName, universityName, address, state, district, noOfStudents, profileImage FROM colleges WHERE id = ?",
        [adminId]
      );

      res.json(updatedAdmins[0]);
    } catch (error) {
      // Delete uploaded file on error
      if (req.file) cleanupUploadedFile(req.file.path);
      console.error(error);
      res.status(500).json({ message: "Server error updating profile" });
    }
  });
};

function cleanupUploadedFile(filePath) {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

exports.getCollegeStudentStats = async (req, res) => {
  try {
    const { collegeId } = req.params;

    const query = `
      SELECT
        COUNT(CASE WHEN DATE(createdAt) = CURDATE() THEN 1 END) AS todayResumes,
        COUNT(CASE WHEN YEARWEEK(createdAt, 1) = YEARWEEK(CURDATE(), 1) THEN 1 END) AS weekResumes,
        AVG(overallScore) AS avgScore,
        COUNT(CASE WHEN updatedResumeLink IS NOT NULL AND updatedResumeLink != '' THEN 1 END) AS updatedResumeCount
      FROM college_students
      WHERE college_id = ?
    `;

    const [rows] = await db.query(query, [collegeId]);

    res.json({
      todayResumes: rows[0].todayResumes || 0,
      weekResumes: rows[0].weekResumes || 0,
      avgScore: rows[0].avgScore ? Number(rows[0].avgScore) : 0,
      updatedResumeCount: rows[0].updatedResumeCount || 0,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching college student stats." });
  }
};
