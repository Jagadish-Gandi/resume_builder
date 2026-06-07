// const mongoose = require("mongoose");

// const otpSchema = new mongoose.Schema({
//   email: { type: String, required: true },
//   otp: { type: String, required: true },
//   createdAt: { type: Date, expires: "5m", default: Date.now },
// });

// module.exports = mongoose.model("Otp", otpSchema);

const db = require("../config/db");

async function initOtpTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS otps (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      otp VARCHAR(10) NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX (email),
      INDEX (createdAt)
    )
  `);

  await db.query(`
    CREATE EVENT IF NOT EXISTS delete_expired_otps
    ON SCHEDULE EVERY 1 MINUTE
    DO
      DELETE FROM otps WHERE createdAt < DATE_SUB(NOW(), INTERVAL 5 MINUTE)
  `);
}

module.exports = { initOtpTable };
