const db = require("../config/db");

async function initTestimonialTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS testimonials (
       id INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       title VARCHAR(255) NOT NULL,
       contentTitle VARCHAR(255) NOT NULL,
       content TEXT NOT NULL,
       beforeCheck VARCHAR(255),
       afterCheck VARCHAR(255),
       skills VARCHAR(255),
       image VARCHAR(255),
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}

module.exports = { initTestimonialTable };
