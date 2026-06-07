const db = require("../config/db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads/testimonials");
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

const uploadImage = upload.single("image");

const getAllTestimonials = async (req, res) => {
  try {
    const [testimonials] = await db.query(
      "SELECT * FROM testimonials ORDER BY created_at DESC"
    );

    res.json({
      success: true,
      data: testimonials,
      count: testimonials.length,
    });
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch testimonials",
      error: error.message,
    });
  }
};

const createTestimonial = async (req, res) => {
  try {
    // Handle the image upload
    uploadImage(req, res, async function (err) {
      if (err instanceof multer.MulterError) {
        // A Multer error occurred when uploading
        return res.status(400).json({
          success: false,
          message: err.message,
        });
      } else if (err) {
        // An unknown error occurred
        return res.status(400).json({
          success: false,
          message: err.message,
        });
      }

      const { name, title, contentTitle, content, before, after, skills } =
        req.body;

      // Basic validation
      if (!name || !title || !contentTitle || !content) {
        // If there was a file uploaded but validation failed, delete it
        if (req.file) {
          const filePath = path.join(
            __dirname,
            "../uploads/testimonials",
            req.file.filename
          );
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        }

        return res.status(400).json({
          success: false,
          message: "Name, title, contentTitle, and content are required fields",
        });
      }

      let imagePath = null;
      if (req.file) {
        imagePath = `/uploads/testimonials/${req.file.filename}`;
      }

      const [result] = await db.query(
        `INSERT INTO testimonials 
         (name, title, contentTitle, content, beforeCheck, afterCheck, skills, image) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name,
          title,
          contentTitle,
          content,
          before || null,
          after || null,
          skills || null,
          imagePath,
        ]
      );

      const [newTestimonial] = await db.query(
        "SELECT * FROM testimonials WHERE id = ?",
        [result.insertId]
      );

      res.status(201).json({
        success: true,
        message: "Testimonial created successfully",
        data: newTestimonial[0],
      });
    });
  } catch (error) {
    if (req.file) {
      const filePath = path.join(
        __dirname,
        "../uploads/testimonials",
        req.file.filename
      );
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.status(500).json({
      success: false,
      message: "Failed to create testimonial",
      error: error.message,
    });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if testimonial exists
    const [existing] = await db.query(
      "SELECT * FROM testimonials WHERE id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    // Delete the associated image file if it exists
    if (existing[0].image) {
      const imageFilename = existing[0].image.split("/").pop();
      const filePath = path.join(
        __dirname,
        "../uploads/testimonials",
        imageFilename
      );
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await db.query("DELETE FROM testimonials WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting testimonial:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete testimonial",
      error: error.message,
    });
  }
};

module.exports = {
  getAllTestimonials,
  createTestimonial,
  deleteTestimonial,
};
