const db = require("../config/db");

async function initSubscriptionTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      planName VARCHAR(255) NOT NULL,
      planType VARCHAR(100) NOT NULL,    
      amount DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
      noOfResumes INT NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS subscription_features (
      id INT AUTO_INCREMENT PRIMARY KEY,
      subscription_id INT NOT NULL,
      feature VARCHAR(255) NOT NULL,
      FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE CASCADE
    )
  `);
}

module.exports = { initSubscriptionTable };
