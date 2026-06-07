const db = require("../config/db");

async function initCollegeStudentsTables() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS college_students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      college_id INT NOT NULL,
      firstName VARCHAR(255) NOT NULL,
      lastName VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(20),
      resumeLink TEXT,
      overallScore DECIMAL(5,2),
      updatedResumeLink TEXT,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS college_student_analysis (
      id INT AUTO_INCREMENT PRIMARY KEY,
      student_id INT NOT NULL,
      category VARCHAR(255) NOT NULL,
      score DECIMAL(5,2) NOT NULL,
      feedback TEXT NOT NULL,
      suggestions JSON,  -- store multiple suggestions as JSON array

      FOREIGN KEY (student_id) REFERENCES college_students(id) ON DELETE CASCADE
    )
  `);
}

module.exports = { initCollegeStudentsTables };
