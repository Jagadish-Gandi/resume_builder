const db = require("../config/db");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendReport = async (req, res) => {
  const { to, subject, html } = req.body;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    });

    res.status(200).json({ message: "Report sent to your email" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

exports.sendOtp = async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  try {
    // Delete any existing OTPs for this email
    await db.query("DELETE FROM otps WHERE email = ?", [email]);

    // Insert new OTP
    await db.query("INSERT INTO otps (email, otp) VALUES (?, ?)", [email, otp]);

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Your OTP Code ${otp}`,
      text: `Your OTP code is ${otp}`,
    });

    res.status(200).json({ message: "OTP sent to your email" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  try {
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required." });
    }

    // Find matching OTP
    const [otpEntry] = await db.query(
      "SELECT * FROM otps WHERE email = ? AND otp = ?",
      [email, otp]
    );

    if (otpEntry.length === 0) {
      return res.status(400).json({ message: "Invalid OTP." });
    }

    // Delete the OTP after verification
    await db.query("DELETE FROM otps WHERE email = ? AND otp = ?", [
      email,
      otp,
    ]);

    res.status(200).json({ message: "OTP validated." });
  } catch (error) {
    console.error("Error validating OTP:", error);
    res.status(500).json({ message: "Internal Server Error." });
  }
};
