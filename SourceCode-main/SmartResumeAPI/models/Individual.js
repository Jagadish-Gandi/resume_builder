const db = require("../config/db");

async function initIndividualTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS individuals (
      id INT AUTO_INCREMENT PRIMARY KEY,
      firstName VARCHAR(255) NOT NULL,
      lastName VARCHAR(255),
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(20),
      password VARCHAR(255) NOT NULL,
      resumeLink VARCHAR(255),
      resumeDescription TEXT,
      overallScore INT,
      updatedResumeLink VARCHAR(255),
      updatedResumeDescription TEXT,
      updatedOverallScore INT,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS analysis_scores (
      id INT AUTO_INCREMENT PRIMARY KEY,
      individualId INT NOT NULL,
      category VARCHAR(255),
      score INT,
      feedback TEXT,
      isUpdated BOOLEAN DEFAULT FALSE,
      FOREIGN KEY (individualId) REFERENCES individuals(id) ON DELETE CASCADE
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS analysis_suggestions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      analysisScoreId INT NOT NULL,
      suggestion TEXT,
      FOREIGN KEY (analysisScoreId) REFERENCES analysis_scores(id) ON DELETE CASCADE
    )
  `);
}

module.exports = { initIndividualTable };
