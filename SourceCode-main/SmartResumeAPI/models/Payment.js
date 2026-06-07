const db = require("../config/db");

async function initPaymentTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS payments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      transactionId VARCHAR(255) NOT NULL,
      plan VARCHAR(100) NOT NULL,
      amount DECIMAL(10,2) NOT NULL,
      noOfResume INT NOT NULL,
      paymentStatus ENUM('completed', 'failed', 'pending') DEFAULT 'pending',
      individualId INT NULL,
      collegeId INT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (individualId) REFERENCES individuals(id) ON DELETE SET NULL,
      FOREIGN KEY (collegeId) REFERENCES colleges(id) ON DELETE SET NULL
    )
  `);
}

module.exports = { initPaymentTable };
