const db = require("../config/db");
const bcrypt = require("bcrypt");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Multer setup for profile image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads/profileImages");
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
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});
const uploadImage = upload.single("image");

// Register Admin
async function registerAdmin(req, res) {
  try {
    const {
      firstName,
      lastName,
      phoneNo,
      email,
      password,
      adminAccess,
      isSuperAdmin,
    } = req.body;

    if (!firstName || !email || !password || !adminAccess) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const accessValue =
      isSuperAdmin === true || isSuperAdmin === "true"
        ? JSON.stringify("ALL")
        : JSON.stringify(adminAccess);

    // Insert Admin
    const [result] = await db.query(
      `INSERT INTO admins (firstName, lastName, phoneNo, email, password, adminAccess, isSuperAdmin)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        firstName,
        lastName || null,
        phoneNo || null,
        email,
        hashedPassword,
        accessValue,
        isSuperAdmin ? 1 : 0,
      ]
    );

    const [newAdmin] = await db.query("SELECT * FROM admins WHERE id = ?", [
      result.insertId,
    ]);

    delete newAdmin[0].password;
    res
      .status(201)
      .json({ message: "Admin registered successfully.", data: newAdmin[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Login Admin
async function loginAdmin(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    }

    const [rows] = await db.query("SELECT * FROM admins WHERE email = ?", [
      email,
    ]);
    const admin = rows[0];

    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Check if status is active before password verification
    if (admin.status !== "active") {
      return res.status(403).json({
        message: `Your account status is '${admin.status}'. Please contact admin or wait until your status is 'active'.`,
      });
    }

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    await db.query(
      "UPDATE admins SET lastLoginDate = CURRENT_TIMESTAMP WHERE id = ?",
      [admin.id]
    );

    delete admin.password;
    res.status(200).json({ message: "Login successful", data: admin });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getAdminById(req, res) {
  try {
    const { id } = req.params;
    const [admins] = await db.query(
      `
      SELECT 
        a.*, 
        c.id AS collegeId,
        c.name AS collegeName,
        c.email AS collegeEmail,
        c.phone AS collegePhone,
        c.collegeName AS collegeOfficialName,
        c.universityName,
        c.address AS collegeAddress,
        c.state,
        c.district,
        c.noOfStudents,
        c.profileImage AS collegeProfileImage,
        c.noOfStudentsAtsCount,
        c.verified,
        c.createdAt AS collegeCreatedAt
      FROM admins a
      LEFT JOIN colleges c ON a.assignedCollege = c.id
      WHERE a.id = ?
    `,
      [id]
    );

    if (!admins.length) {
      return res.status(404).json({ message: "Admin not found." });
    }

    const admin = admins[0];
    delete admin.password;
    res.status(200).json({ data: admin });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getAllAdmins(req, res) {
  try {
    const [admins] = await db.query(`
      SELECT 
        a.*, 
        c.id AS collegeId,
        c.name AS collegeName,
        c.email AS collegeEmail,
        c.phone AS collegePhone,
        c.collegeName AS collegeOfficialName,
        c.universityName,
        c.address AS collegeAddress,
        c.state,
        c.district,
        c.noOfStudents,
        c.profileImage AS collegeProfileImage,
        c.noOfStudentsAtsCount,
        c.verified,
        c.createdAt AS collegeCreatedAt
      FROM admins a
      LEFT JOIN colleges c ON a.assignedCollege = c.id
      ORDER BY a.id DESC
    `);

    admins.forEach((admin) => delete admin.password);

    res.status(200).json({ data: admins });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function updateAssignedCollege(req, res) {
  try {
    const { id } = req.params;
    const { assignedCollege } = req.body;

    await db.query("UPDATE admins SET assignedCollege = ? WHERE id = ?", [
      assignedCollege || null,
      id,
    ]);

    const [updated] = await db.query("SELECT * FROM admins WHERE id = ?", [id]);
    delete updated[0].password;
    res
      .status(200)
      .json({ message: "Assigned college updated.", data: updated[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.query("UPDATE admins SET status = ? WHERE id = ?", [status, id]);

    const [updated] = await db.query("SELECT * FROM admins WHERE id = ?", [id]);
    delete updated[0].password;
    res.status(200).json({ message: "Status updated.", data: updated[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function updateProfileImage(req, res) {
  uploadImage(req, res, async function (err) {
    try {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ success: false, message: err.message });
      } else if (err) {
        return res.status(400).json({ success: false, message: err.message });
      }

      const { id } = req.params;
      if (!req.file) {
        return res.status(400).json({ message: "No image file uploaded." });
      }

      // Get existing admin image to delete if needed
      const [existing] = await db.query(
        "SELECT profileImage FROM admins WHERE id = ?",
        [id]
      );
      if (existing.length > 0 && existing[0].profileImage) {
        const oldImagePath = path.join(
          __dirname,
          "..",
          existing[0].profileImage
        );
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }

      const imagePath = `/uploads/profileImages/${req.file.filename}`;
      await db.query("UPDATE admins SET profileImage = ? WHERE id = ?", [
        imagePath,
        id,
      ]);

      const [updated] = await db.query("SELECT * FROM admins WHERE id = ?", [
        id,
      ]);
      delete updated[0].password;
      res.status(200).json({
        message: "Profile image updated successfully.",
        data: updated[0],
      });
    } catch (error) {
      if (req.file) {
        const filePath = path.join(
          __dirname,
          "../uploads/profileImages",
          req.file.filename
        );
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
      res.status(500).json({
        message: "Failed to update profile image.",
        error: error.message,
      });
    }
  });
}

async function deleteAdminById(req, res) {
  try {
    const { id } = req.params;

    const [result] = await db.query("DELETE FROM admins WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json({ message: "Admin deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function patchUpdateAdmin(req, res) {
  try {
    const { id } = req.params;
    const { firstName, lastName, phoneNo, password } = req.body;

    let fields = [];
    let params = [];

    if (firstName) {
      fields.push("firstName = ?");
      params.push(firstName);
    }
    if (lastName) {
      fields.push("lastName = ?");
      params.push(lastName);
    }
    if (phoneNo) {
      fields.push("phoneNo = ?");
      params.push(phoneNo);
    }
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      fields.push("password = ?");
      params.push(hashedPassword);
    }

    if (fields.length === 0) {
      return res
        .status(400)
        .json({ message: "No valid fields provided to update" });
    }

    params.push(id);

    const sql = `UPDATE admins SET ${fields.join(", ")} WHERE id = ?`;
    const [result] = await db.query(sql, params);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const [updatedRows] = await db.query(
      "SELECT id, firstName, lastName, phoneNo, email, profileImage, status FROM admins WHERE id = ?",
      [id]
    );

    res
      .status(200)
      .json({ message: "Admin updated successfully", data: updatedRows[0] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function getUTCDateRange(date) {
  const start = new Date(
    Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
      0,
      0,
      0
    )
  );
  const end = new Date(
    Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
      23,
      59,
      59
    )
  );
  return {
    startStr: start.toISOString().slice(0, 19).replace("T", " "),
    endStr: end.toISOString().slice(0, 19).replace("T", " "),
  };
}

// Helper to get UTC month start and end
function getUTCMonthRange(year, month) {
  const start = new Date(Date.UTC(year, month, 1, 0, 0, 0));
  const end = new Date(Date.UTC(year, month + 1, 0, 23, 59, 59));
  return {
    startStr: start.toISOString().slice(0, 19).replace("T", " "),
    endStr: end.toISOString().slice(0, 19).replace("T", " "),
  };
}

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// UTC start and end date helper for day
function getUTCDateRange(date) {
  const start = new Date(
    Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
      0,
      0,
      0
    )
  );
  const end = new Date(
    Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate(),
      23,
      59,
      59
    )
  );
  return {
    startStr: start.toISOString().slice(0, 19).replace("T", " "),
    endStr: end.toISOString().slice(0, 19).replace("T", " "),
  };
}

// UTC start and end datetime helper for month
function getUTCMonthRange(year, month) {
  const start = new Date(Date.UTC(year, month, 1, 0, 0, 0));
  const end = new Date(Date.UTC(year, month + 1, 0, 23, 59, 59));
  return {
    startStr: start.toISOString().slice(0, 19).replace("T", " "),
    endStr: end.toISOString().slice(0, 19).replace("T", " "),
  };
}

async function getDashboardStats(req, res) {
  try {
    const today = new Date();
    const year = today.getUTCFullYear();
    const { startStr: todayStart, endStr: todayEnd } = getUTCDateRange(today);

    // --- Today counts ---

    // Registered individuals today
    const [individualsTodayRows] = await db.query(
      `SELECT COUNT(*) AS count FROM individuals WHERE createdAt BETWEEN ? AND ?`,
      [todayStart, todayEnd]
    );
    const registeredStudents = individualsTodayRows[0].count || 0;

    // Registered colleges today
    const [collegesTodayRows] = await db.query(
      `SELECT COUNT(*) AS count FROM colleges WHERE createdAt BETWEEN ? AND ?`,
      [todayStart, todayEnd]
    );
    const registeredColleges = collegesTodayRows[0].count || 0;

    // Resumes uploaded today by individuals
    const [indResumesTodayRows] = await db.query(
      `SELECT COUNT(*) AS count FROM individuals 
       WHERE createdAt BETWEEN ? AND ? AND resumeLink IS NOT NULL AND resumeLink != ''`,
      [todayStart, todayEnd]
    );
    let resumesUploaded = indResumesTodayRows[0].count || 0;

    // Resumes uploaded today by college students (adjust table/column as needed)
    try {
      const [collegeStudentResumesTodayRows] = await db.query(
        `SELECT COUNT(*) AS count 
         FROM college_students 
         WHERE createdAt BETWEEN ? AND ? AND resumeLink IS NOT NULL AND resumeLink != ''`,
        [todayStart, todayEnd]
      );
      resumesUploaded += collegeStudentResumesTodayRows[0].count || 0;
    } catch (e) {
      // Ignore if college_students table not available
    }

    // --- Average overall score ---

    // Average overallScore individuals
    const [indAvgScoreRows] = await db.query(
      `SELECT AVG(CAST(overallScore AS DECIMAL(5,2))) AS avg FROM individuals WHERE overallScore IS NOT NULL AND overallScore != ''`
    );
    let avgScores = [];
    if (indAvgScoreRows[0].avg !== null)
      avgScores.push(parseFloat(indAvgScoreRows[0].avg));

    // Average overallScore college students (optional)
    try {
      const [collegeAvgScoreRows] = await db.query(
        `SELECT AVG(CAST(overallScore AS DECIMAL(5,2))) AS avg FROM college_students WHERE overallScore IS NOT NULL AND overallScore != ''`
      );
      if (collegeAvgScoreRows[0].avg !== null)
        avgScores.push(parseFloat(collegeAvgScoreRows[0].avg));
    } catch (e) {}

    const averageOverallScore =
      avgScores.length > 0
        ? Math.round(
            (avgScores.reduce((a, b) => a + b, 0) / avgScores.length) * 100
          ) / 100
        : 0;

    // --- Monthly payment revenue for current year ---

    const monthlyRevenue = {};

    for (let m = 0; m < 12; m++) {
      const { startStr, endStr } = getUTCMonthRange(year, m);

      const [rows] = await db.query(
        `SELECT
           COALESCE(SUM(amount), 0) AS total,
           COALESCE(SUM(CASE WHEN individualId IS NOT NULL THEN amount ELSE 0 END), 0) AS individualTotal,
           COALESCE(SUM(CASE WHEN collegeId IS NOT NULL THEN amount ELSE 0 END), 0) AS collegeTotal
         FROM payments
         WHERE paymentStatus = 'completed'
           AND createdAt BETWEEN ? AND ?`,
        [startStr, endStr]
      );

      const data = rows[0];

      monthlyRevenue[monthNames[m]] = {
        grossRevenue: parseFloat(data.total) || 0,
        individualRevenue: parseFloat(data.individualTotal) || 0,
        collegeRevenue: parseFloat(data.collegeTotal) || 0,
      };
    }

    res.json({
      today: {
        registeredStudents,
        registeredColleges,
        resumesUploaded,
        averageOverallScore,
      },
      monthlyRevenue,
    });
  } catch (err) {
    console.error("Error fetching dashboard data:", err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  registerAdmin,
  loginAdmin,
  getAdminById,
  getAllAdmins,
  updateAssignedCollege,
  updateStatus,
  updateProfileImage,
  deleteAdminById,
  patchUpdateAdmin,
  getDashboardStats,
};
