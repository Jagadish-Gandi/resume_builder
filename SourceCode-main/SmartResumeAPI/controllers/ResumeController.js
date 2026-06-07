const db = require("../config/db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads/resumeTemplates");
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
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// Upload Resume
exports.uploadResume = [
  upload.single("pdfLink"),
  async (req, res) => {
    try {
      if (!req.file) {
        throw new Error("No file uploaded");
      }

      const pdfLink = `/uploads/resumeTemplates/${req.file.filename}`;

      await db.query("INSERT INTO resumes (pdfLink) VALUES (?)", [pdfLink]);

      res.status(201).json({
        success: true,
        message: "Resume template uploaded successfully",
        data: { pdfLink },
      });
    } catch (error) {
      if (req.file) {
        const filePath = path.join(
          __dirname,
          "../uploads/resumeTemplates",
          req.file.filename
        );
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
      res.status(400).json({ success: false, message: error.message });
    }
  },
];

// Get All Resumes
exports.getAllResumes = async (req, res) => {
  try {
    const [resumes] = await db.query(
      "SELECT * FROM resumes ORDER BY createdAt DESC"
    );
    res.status(200).json({ success: true, data: resumes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Resume
exports.deleteResume = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM resumes WHERE id = ?", [
      req.params.id,
    ]);

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Resume template not found" });
    }

    const resume = rows[0];
    const filePath = path.join(__dirname, "..", resume.pdfLink);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await db.query("DELETE FROM resumes WHERE id = ?", [req.params.id]);

    res
      .status(200)
      .json({ success: true, message: "Resume template deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
