const express = require("express");
const router = express.Router();
const {
  registerAdmin,
  loginAdmin,
  getAdminById,
  getAllAdmins,
  updateAssignedCollege,
  updateStatus,
  updateProfileImage,
  deleteAdminById,
  patchUpdateAdmin,
  getDashboardStats,
} = require("../controllers/AdminController");

router.post("/register", registerAdmin);

router.post("/login", loginAdmin);

router.get("/:id", getAdminById);

router.get("/", getAllAdmins);

router.get("/dashboard/stats", getDashboardStats);

router.patch("/:id/assignedcollege", updateAssignedCollege);

router.patch("/:id/status", updateStatus);

router.patch("/:id/profileimage", updateProfileImage);

router.delete("/:id", deleteAdminById);

router.patch("/:id", patchUpdateAdmin);

module.exports = router;
