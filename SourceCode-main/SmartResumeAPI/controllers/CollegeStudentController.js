const db = require("../config/db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const resumeAnalyzer = require("../utils/resumeAnalyzer");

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

exports.registerOrUpdate = [
  upload.single("resumeLink"),
  async (req, res) => {
    try {
      const { collegeId, firstName, lastName, email, phone } = req.body;

      const [existingStudents] = await db.query(
        "SELECT * FROM college_students WHERE email = ? AND college_id = ?",
        [email, collegeId]
      );

      let studentId;
      const isNewStudent = existingStudents.length === 0;

      if (isNewStudent) {
        const [insertResult] = await db.query(
          `INSERT INTO college_students 
           (college_id, firstName, lastName, email, phone, resumeLink, createdAt) 
           VALUES (?, ?, ?, ?, ?, ?, NOW())`,
          [
            collegeId,
            firstName,
            lastName,
            email,
            phone || null,
            req.file ? `/uploads/resumes/${req.file.filename}` : null,
          ]
        );
        studentId = insertResult.insertId;
      } else {
        studentId = existingStudents[0].id;

        if (req.file && existingStudents.resumeLink) {
          const oldFilePath = path.join(
            __dirname,
            "..",
            existingStudents.resumeLink
          );
          if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath);
          }
        }

        await db.query(
          `UPDATE college_students SET 
            firstName = ?, 
            lastName = ?,
            phone = ?,
            resumeLink = ?
           WHERE id = ?`,
          [
            firstName || existingStudents[0].firstName,
            lastName || existingStudents.lastName,
            phone || existingStudents.phone,
            req.file
              ? `/uploads/resumes/${req.file.filename}`
              : existingStudents.resumeLink,
            studentId,
          ]
        );

        if (req.file) {
          await db.query(
            "DELETE FROM college_student_analysis WHERE student_id = ?",
            [studentId]
          );
        }
      }

      if (req.file) {
        const filePath = path.join(
          __dirname,
          "../uploads/resumes",
          req.file.filename
        );
        const resumeText = await resumeAnalyzer.extractTextFromPDF(filePath);

        const analysis = await resumeAnalyzer.analyzeResume(resumeText);

        await db.query(
          "UPDATE college_students SET overallScore = ? WHERE id = ?",
          [analysis.overallScore, studentId]
        );

        for (const score of analysis.analysisScores) {
          await db.query(
            "INSERT INTO college_student_analysis (student_id, category, score, feedback, suggestions) VALUES (?, ?, ?, ?, ?)",
            [
              studentId,
              score.category,
              score.score,
              score.feedback,
              JSON.stringify(score.suggestions || []),
            ]
          );
        }
      }

      const [studentData] = await db.query(
        "SELECT * FROM college_students WHERE id = ?",
        [studentId]
      );

      res.status(201).json({
        success: true,
        message: isNewStudent
          ? "College student registered successfully"
          : "College student updated successfully",
        data: studentData[0],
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

      res.status(500).json({ success: false, message: error.message });
    }
  },
];

exports.getCollegeStudentsByCollegeId = async (req, res) => {
  try {
    const { collegeId } = req.params;

    const [students] = await db.query(
      `
      SELECT 
        s.*, 
        c.id as collegeId,
        c.name as college_name,
        c.email as college_email,
        c.collegeName as college_collegeName,
        c.universityName as college_universityName
      FROM college_students s
      JOIN colleges c ON s.college_id = c.id
      WHERE s.college_id = ?
    `,
      [collegeId]
    );

    if (students.length === 0) {
      return res.status(200).json({ success: true, data: [] });
    }

    const studentIds = students.map((s) => s.id);

    const [analysisRecords] = await db.query(
      `SELECT * FROM college_student_analysis WHERE student_id IN (?)`,
      [studentIds]
    );

    const analysisByStudent = {};
    analysisRecords.forEach((record) => {
      if (!analysisByStudent[record.student_id]) {
        analysisByStudent[record.student_id] = [];
      }
      let suggestionsArray = [];
      try {
        suggestionsArray = JSON.parse(record.suggestions || "[]");
      } catch {
        suggestionsArray = [];
      }

      analysisByStudent[record.student_id].push({
        id: record.id,
        category: record.category,
        score: record.score,
        feedback: record.feedback,
        suggestions: suggestionsArray,
      });
    });

    // Assemble result with nested college info
    const result = students.map((student) => ({
      id: student.id,
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      phone: student.phone,
      resumeLink: student.resumeLink,
      overallScore: student.overallScore,
      updatedResumeLink: student.updatedResumeLink,
      createdAt: student.createdAt,
      analysisScores: analysisByStudent[student.id] || [],
      college: {
        id: student.collegeId,
        name: student.college_name,
        email: student.college_email,
        collegeName: student.college_collegeName,
        universityName: student.college_universityName,
      },
    }));

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error fetching college students by collegeId:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllCollegeStudentsWithAnalysis = async (req, res) => {
  try {
    const [students] = await db.query(`
  SELECT 
    s.*, 
    c.id as collegeId,
    c.name as college_name,
    c.email as college_email,
    c.collegeName as college_collegeName,
    c.universityName as college_universityName
  FROM college_students s
  JOIN colleges c ON s.college_id = c.id
`);

    if (students.length === 0) {
      return res.status(200).json({ success: true, data: [] });
    }

    const studentIds = students.map((s) => s.id);

    const [analysisRecords] = await db.query(
      `SELECT * FROM college_student_analysis WHERE student_id IN (?)`,
      [studentIds]
    );

    const analysisByStudent = {};
    analysisRecords.forEach((record) => {
      if (!analysisByStudent[record.student_id]) {
        analysisByStudent[record.student_id] = [];
      }
      let suggestionsArray = [];
      try {
        suggestionsArray = JSON.parse(record.suggestions || "[]");
      } catch {
        suggestionsArray = [];
      }

      analysisByStudent[record.student_id].push({
        id: record.id,
        category: record.category,
        score: record.score,
        feedback: record.feedback,
        suggestions: suggestionsArray,
      });
    });

    // Assemble response with nested college details
    const result = students.map((student) => ({
      id: student.id,
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      phone: student.phone,
      resumeLink: student.resumeLink,
      overallScore: student.overallScore,
      updatedResumeLink: student.updatedResumeLink,
      createdAt: student.createdAt,
      analysisScores: analysisByStudent[student.id] || [],
      college: {
        id: student.collegeId,
        name: student.college_name,
        email: student.college_email,
        collegeName: student.college_collegeName,
        universityName: student.college_universityName,
      },
    }));

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error fetching college students with analysis:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateResumeLink = [
  upload.single("updatedResumeLink"),
  async (req, res) => {
    try {
      const studentId = req.params.id;

      if (!studentId) {
        return res
          .status(400)
          .json({ success: false, message: "studentId is required" });
      }

      const [existingStudents] = await db.query(
        "SELECT * FROM college_students WHERE id = ?",
        [studentId]
      );

      if (existingStudents.length === 0) {
        return res
          .status(404)
          .json({ success: false, message: "Student not found" });
      }

      const existingStudent = existingStudents[0];

      if (!req.file) {
        return res
          .status(400)
          .json({ success: false, message: "No file uploaded" });
      }

      if (existingStudent.updatedResumeLink) {
        const oldFilePath = path.join(
          __dirname,
          "..",
          existingStudent.updatedResumeLink
        );
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      }

      const newResumePath = `/uploads/resumes/${req.file.filename}`;

      await db.query(
        "UPDATE college_students SET updatedResumeLink = ? WHERE id = ?",
        [newResumePath, studentId]
      );

      const [updatedStudentData] = await db.query(
        "SELECT * FROM college_students WHERE id = ?",
        [studentId]
      );

      res.status(200).json({
        success: true,
        message: "Updated resume uploaded successfully",
        data: updatedStudentData[0],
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
      res.status(500).json({ success: false, message: error.message });
    }
  },
];
