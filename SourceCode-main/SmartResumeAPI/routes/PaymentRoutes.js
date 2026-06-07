const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/PaymentController");

router.post("/", paymentController.createPayment);
router.get("/", paymentController.getAllPaymentsWithDetails);

module.exports = router;
