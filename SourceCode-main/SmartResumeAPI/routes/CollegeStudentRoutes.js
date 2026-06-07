const express = require("express");
const router = express.Router();
const CollegeStudentController = require("../controllers/CollegeStudentController");

router.post("/register", CollegeStudentController.registerOrUpdate);

router.get("/", CollegeStudentController.getAllCollegeStudentsWithAnalysis);

router.get(
  "/:collegeId",
  CollegeStudentController.getCollegeStudentsByCollegeId
);

router.patch("/updateresume/:id", CollegeStudentController.updateResumeLink);

module.exports = router;
