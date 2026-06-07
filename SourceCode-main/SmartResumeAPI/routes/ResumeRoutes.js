const express = require("express");
const router = express.Router();
const resumeController = require("../controllers/ResumeController");

router.post("/", resumeController.uploadResume);
router.get("/", resumeController.getAllResumes);
router.delete("/:id", resumeController.deleteResume);

module.exports = router;
