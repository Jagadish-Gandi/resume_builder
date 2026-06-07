const express = require("express");
const router = express.Router();
const otpController = require("../controllers/OtpController");

router.post("/sendreport", otpController.sendReport);
router.post("/send", otpController.sendOtp);
router.post("/verify", otpController.verifyOtp);

module.exports = router;
