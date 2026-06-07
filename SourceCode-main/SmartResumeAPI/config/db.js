// const mysql = require("mysql2");
// require("dotenv").config();

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   port: process.env.DB_PORT || 3306,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
//   connectTimeout: 20000,
//   acquireTimeout: 20000,
//   timeout: 20000,
//   ssl: false,
//   charset: "utf8mb4",
//   timezone: "+00:00",
// });

// pool.getConnection((err, connection) => {
//   if (err) {
//     console.error("Database connection failed:", err.message);
//     console.error("Error code:", err.code);

//     if (err.code === "ETIMEDOUT") {
//       console.error("Connection timeout. Possible issues:");
//       console.error("1. Database host might be incorrect");
//       console.error("2. Firewall might be blocking the connection");
//       console.error("3. Database might not allow remote connections");
//     } else if (err.code === "ER_ACCESS_DENIED_ERROR") {
//       console.error(
//         "Access denied. Check your database username and password."
//       );
//     } else if (err.code === "ER_BAD_DB_ERROR") {
//       console.error("Database does not exist.");
//     } else if (err.code === "ECONNREFUSED") {
//       console.error(
//         "Connection refused. Check if the database is running and accessible."
//       );
//     }
//   } else {
//     console.log("✅ Database connected successfully");
//     console.log("Host:", connection.config.host);
//     console.log("Database:", connection.config.database);
//     connection.release();
//   }
// });

// // Handle pool errors
// pool.on("acquire", (connection) => {
//   console.log("Connection %d acquired", connection.threadId);
// });

// pool.on("release", (connection) => {
//   console.log("Connection %d released", connection.threadId);
// });

// pool.on("error", (err) => {
//   console.error("Database pool error:", err);
// });

// module.exports = pool.promise();

// PART 2:
const mysql = require("mysql2");
require("dotenv").config();

// Create connection pool with proper configuration
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,

  // Pool configuration (correct level for these options)
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 20000, // Correct: pool-level option
  timeout: 20000, // Correct: pool-level option

  // Connection configuration
  connectTimeout: 20000, // Connection-level timeout
  charset: "utf8mb4",

  // SSL configuration (if needed)
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
});

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err.message);
    console.error("Error code:", err.code);
  } else {
    console.log("✅ Database connected successfully");
    connection.release();
  }
});

// Handle pool events
pool.on("acquire", (connection) => {
  console.log("Connection %d acquired", connection.threadId);
});

pool.on("release", (connection) => {
  console.log("Connection %d released", connection.threadId);
});

pool.on("error", (err) => {
  console.error("Database pool error:", err);
});

module.exports = pool.promise();

// const mysql = require("mysql2");
// require("dotenv").config();

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
// });

// module.exports = pool.promise();
