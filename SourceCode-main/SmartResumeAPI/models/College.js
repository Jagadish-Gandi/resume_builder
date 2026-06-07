const db = require("../config/db");

async function initCollegeTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS colleges (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(20) NOT NULL,
      collegeName VARCHAR(255) NOT NULL,
      universityName VARCHAR(255) NOT NULL,
      address TEXT,
      state VARCHAR(100),
      district VARCHAR(100),
      password VARCHAR(255) NOT NULL,
      noOfStudents INT DEFAULT 0,
      profileImage VARCHAR(255),
      noOfStudentsAtsCount INT DEFAULT 0,
      verified BOOLEAN DEFAULT FALSE,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

module.exports = { initCollegeTable };
