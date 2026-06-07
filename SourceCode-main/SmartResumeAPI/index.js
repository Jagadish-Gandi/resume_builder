const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

const { initSupportTable } = require("./models/Support");
const { initFaqTable } = require("./models/Faq");
const { initResumeTable } = require("./models/Resume");
const { initCollegeTable } = require("./models/College");
const { initOtpTable } = require("./models/Otp");
const { initPaymentTable } = require("./models/Payment");
const { initIndividualTable } = require("./models/Individual");
const { initTestimonialTable } = require("./models/Testimonial");
const { initAdminTable } = require("./models/Admin");
const { initCollegeStudentsTables } = require("./models/CollegeStudent");
const { initSubscriptionTable } = require("./models/Subscription");

const supportRoutes = require("./routes/SupportRoutes");
const faqRoutes = require("./routes/FaqRoutes");
const resumeRoutes = require("./routes/ResumeRoutes");
const collegeRoutes = require("./routes/CollegeRoutes");
const otpRoutes = require("./routes/OtpRoutes");
const paymentRoutes = require("./routes/PaymentRoutes");
const individualRoutes = require("./routes/IndividualRoutes");
const testimonialRoutes = require("./routes/TestimonialRoutes");
const adminRoutes = require("./routes/AdminRoutes");
const collegeStudentRoutes = require("./routes/CollegeStudentRoutes");
const subscriptionRoutes = require("./routes/SubscriptionRoutes");

const app = express();
const PORT = process.env.PORT || 8080;

const corsOptions = {
  origin: [
    "https://smartresume.pro",
    "https://college.smartresume.pro",
    "https://admin.smartresume.pro",
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

// Middlewares
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/support", supportRoutes);
app.use("/api/faq", faqRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/college", collegeRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/individual", individualRoutes);
app.use("/api/testimonial", testimonialRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/collegestudent", collegeStudentRoutes);
app.use("/api/subscription", subscriptionRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("Backend API is running...");
});

app.get("/health", async (req, res) => {
  try {
    const db = require("./config/db");
    await db.query("SELECT 1");
    res.status(200).json({
      status: "OK",
      database: "Connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "Error",
      database: "Disconnected",
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
});

// Initialize DB tables with retry logic
const initializeDatabase = async (retries = 5, delay = 5000) => {
  const db = require("./config/db");

  for (let i = 0; i < retries; i++) {
    try {
      console.log(`Attempting database connection (${i + 1}/${retries})...`);

      // Test connection first
      await db.query("SELECT 1");
      console.log("Database connection successful");

      // Initialize tables
      await initIndividualTable();
      console.log("Individual table initialized");

      // Initialize other tables
      // await initCollegeTable();
      // await initPaymentTable();
      // ... other table initializations
      await initCollegeTable();
      await initPaymentTable();
      await initResumeTable();
      await initOtpTable();
      await initFaqTable();
      await initSupportTable();
      await initTestimonialTable();
      await initAdminTable();
      await initCollegeStudentsTables();
      await initSubscriptionTable();

      console.log("All database tables initialized successfully");
      return true;
    } catch (error) {
      console.error(
        `Database initialization attempt ${i + 1} failed:`,
        error.message
      );

      if (i < retries - 1) {
        console.log(`Retrying in ${delay / 1000} seconds...`);
        await new Promise((resolve) => setTimeout(resolve, delay));

        // Increase delay with each retry (exponential backoff)
        delay *= 1.5;
      } else {
        console.error("All database connection attempts failed");
        console.error("Please check:");
        console.error("1. Your database credentials in environment variables");
        console.error("2. If your database allows remote connections");
        console.error("3. If the database host is correct and accessible");
        return false;
      }
    }
  }
};

// Start server with database initialization
const startServer = async () => {
  try {
    console.log("Starting server initialization...");
    console.log("Database host:", process.env.DB_HOST);
    console.log("Database name:", process.env.DB_NAME);

    const dbInitialized = await initializeDatabase();

    if (dbInitialized) {
      app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(
          `📊 Health check available at http://localhost:${PORT}/health`
        );
      });
    } else {
      console.error("Failed to initialize database. Server not started.");
      // Even if DB fails, start server in limited mode
      app.listen(PORT, () => {
        console.log(
          `⚠️ Server running in limited mode (no DB) on port ${PORT}`
        );
      });
    }
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

// Start the application
startServer();

// Initialize DB tables then start server
// (async () => {
// await initIndividualTable();
// await initCollegeTable();
// await initPaymentTable();
// await initResumeTable();
// await initOtpTable();
// await initFaqTable();
// await initSupportTable();
// await initTestimonialTable();
// await initAdminTable();
// await initCollegeStudentsTables();
// await initSubscriptionTable();
//   app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
// })();
