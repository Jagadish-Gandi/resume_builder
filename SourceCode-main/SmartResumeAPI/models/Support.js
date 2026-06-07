const db = require("../config/db");

async function initSupportTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS support_tickets (
      id INT AUTO_INCREMENT PRIMARY KEY,
      userType ENUM('Individual','College') NOT NULL,
      name VARCHAR(100),
      email VARCHAR(100),
      phone VARCHAR(20),
      description TEXT NOT NULL,
      status ENUM('Pending','Solved') DEFAULT 'Pending',
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

module.exports = { initSupportTable };
