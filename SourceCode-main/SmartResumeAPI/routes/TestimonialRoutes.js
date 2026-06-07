const express = require("express");
const router = express.Router();
const {
  getAllTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/TestimonialController");

router.get("/", getAllTestimonials);

router.post("/", createTestimonial);

router.delete("/:id", deleteTestimonial);

module.exports = router;
