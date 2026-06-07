const express = require("express");
const router = express.Router();
const faqController = require("../controllers/FaqController");

router.post("/", faqController.createFaq);
router.get("/", faqController.getAllFaqs);
router.delete("/:id", faqController.deleteFaqById);

module.exports = router;
