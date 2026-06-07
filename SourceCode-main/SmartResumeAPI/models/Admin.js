const db = require("../config/db");

async function initAdminTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id INT AUTO_INCREMENT PRIMARY KEY,
      firstName VARCHAR(100) NOT NULL,
      lastName VARCHAR(100),
      phoneNo VARCHAR(20) UNIQUE,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      profileImage TEXT,
      assignedCollege INT,
      status ENUM('active', 'inactive', 'suspended', 'pending') NOT NULL DEFAULT 'active',
      lastLoginDate DATETIME,
      adminAccess JSON NOT NULL DEFAULT (JSON_ARRAY()),
      isSuperAdmin BOOLEAN NOT NULL DEFAULT FALSE,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (assignedCollege) REFERENCES colleges(id)
    )
  `);
}

module.exports = { initAdminTable };
