const express = require("express");
const router = express.Router();
const collegeController = require("../controllers/CollegeController");

router.post("/register", collegeController.registerCollege);
router.post("/login", collegeController.loginCollege);
router.get("/", collegeController.getAllColleges);
router.get("/:id", collegeController.getCollegeById);
router.get("/stats/:collegeId", collegeController.getCollegeStudentStats);
router.patch("/:id", collegeController.updateCollegeVerification);
router.patch("/profile/:id", collegeController.updateAdminProfile);

module.exports = router;
