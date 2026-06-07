"use client";
import React, { useState, useEffect } from "react";
import styles from "./Settings.module.css";
import { TbEdit } from "react-icons/tb";
import { FiUser } from "react-icons/fi";
import {
  MdOutlineMailLock,
  MdOutlineDashboard,
  MdPayments,
  MdOutlineSettings,
  MdNoteAdd,
} from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { MdLockOutline } from "react-icons/md";
import { LuImage } from "react-icons/lu";
import { IoLogOutOutline } from "react-icons/io5";
import { MdOutlineDelete } from "react-icons/md";
import {
  FaGraduationCap,
  FaUsers,
  FaFileAlt,
  FaQuestionCircle,
} from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";
import { BiSolidUserVoice } from "react-icons/bi";
import { GrBlockQuote } from "react-icons/gr";
import { RiUserSettingsFill } from "react-icons/ri";
import { useAdmin } from "../context/AdminContext";
import API_URL from "../config";

const menuItems = [
  {
    path: "/dashboard",
    icon: <MdOutlineDashboard size={28} />,
    label: "Dashboard",
  },
  {
    path: "/collegelogs",
    icon: <FaGraduationCap size={28} />,
    label: "College Logs",
  },
  {
    path: "/collegestudent",
    icon: <PiStudentBold size={28} />,
    label: "College Student",
  },
  { path: "/studentlogs", icon: <FaUsers size={28} />, label: "Student Logs" },
  {
    path: "/adminaccess",
    icon: <RiUserSettingsFill size={28} />,
    label: "Admin Access",
  },
  {
    path: "/plans",
    icon: <MdNoteAdd size={28} />,
    label: "Plan Management",
  },
  {
    path: "/paymentdetails",
    icon: <MdPayments size={28} />,
    label: "Payment Details",
  },
  {
    path: "/resumetemplate",
    icon: <FaFileAlt size={28} />,
    label: "Resume Template",
  },
  { path: "/enquiry", icon: <BiSolidUserVoice size={28} />, label: "Enquiry" },
  {
    path: "/testimonial",
    icon: <GrBlockQuote size={28} />,
    label: "Testimonial",
  },
  { path: "/faq", icon: <FaQuestionCircle size={28} />, label: "Faq" },
  {
    path: "/settings",
    icon: <MdOutlineSettings size={28} />,
    label: "Settings",
  },
  {
    path: "/logout",
    icon: <IoLogOutOutline size={28} />,
    label: "Logout",
  },
];

const columns = [
  { key: "firstname", label: "First Name" },
  { key: "lastname", label: "Last Name" },
  { key: "phone", label: "Phone No" },
  { key: "email", label: "Email ID" },
  { key: "delete", label: "Delete" },
];

const Settings = () => {
  const { admin } = useAdmin();

  // Form states for update profile
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [profileImage, setProfileImage] = useState(null);
  const [profileImageUrl, setProfileImageUrl] = useState("");

  // Add New Admin form states
  const [newName, setNewName] = useState("");
  const [newLastName, setNewLastName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newConfirmPassword, setNewConfirmPassword] = useState("");
  const [newAdminAccess, setNewAdminAccess] = useState([]);

  // Admin list for table
  const [tableData, setTableData] = useState([]);

  // Load admin data into update fields when admin data changes
  useEffect(() => {
    if (admin) {
      setFirstName(admin.firstName || "");
      setLastName(admin.lastName || "");
      setPhone(admin.phoneNo || "");
      setEmail(admin.email || "");
      setProfileImageUrl(`${API_URL}${admin.profileImage}` || "");
    }
  }, [admin]);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin`);
      const data = await res.json();
      if (data.data) setTableData(data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData(); // run on mount
  }, []);

  // Handle profile image selection
  const handleProfileImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfileImage(e.target.files[0]);
      setProfileImageUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleUpdateProfile = async () => {
    if (password && password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const body = {};
    if (firstName) body.firstName = firstName;
    if (lastName) body.lastName = lastName;
    if (phone) body.phoneNo = phone;
    if (password) body.password = password;

    try {
      const response = await fetch(`${API_URL}/api/admin/${admin.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) throw new Error("Failed to update profile");

      alert("Profile updated successfully");
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleUpdateProfileImage = async () => {
    if (!profileImage) {
      alert("Please select an image first");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("image", profileImage);

      const response = await fetch(
        `${API_URL}/api/admin/${admin.id}/profileimage`,
        {
          method: "PATCH",
          body: formData,
        }
      );

      if (!response.ok) throw new Error("Failed to update profile image");
      alert("Profile image updated");
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  // Add new admin API request
  const handleAddNewAdmin = async () => {
    if (newPassword !== newConfirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!newName || !newEmail || !newPassword) {
      alert("Name, Email and Password are required");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/admin/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: newName,
          lastName: newLastName,
          phoneNo: newPhone,
          email: newEmail,
          password: newPassword,
          adminAccess: newAdminAccess,
          isSuperAdmin: false,
        }),
      });

      if (!response.ok) throw new Error("Failed to add new admin");

      alert("New admin added successfully");
      fetchData();

      // Clear form
      setNewName("");
      setNewLastName("");
      setNewPhone("");
      setNewEmail("");
      setNewPassword("");
      setNewConfirmPassword("");
      setNewAdminAccess([]);
    } catch (error) {
      alert(error.message);
    }
  };

  // Toggle admin access selection for new admin
  const toggleAdminAccess = (path) => {
    setNewAdminAccess((prevAccess) =>
      prevAccess.includes(path)
        ? prevAccess.filter((item) => item !== path)
        : [...prevAccess, path]
    );
  };

  const handleDeleteAdmin = async (id) => {
    if (admin.isSuperAdmin || admin.isSuperAdmin === 1) {
      alert("Superadmin cannot be deleted");
      return;
    }

    if (!confirm("Are you sure you want to delete this admin?")) return;

    try {
      const response = await fetch(`${API_URL}/api/admin/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete admin");
      alert("Admin deleted successfully");
      fetchData();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className={styles.settingContainer}>
      {/* Update Profile */}
      <div className={styles.formGroup}>
        <div>
          <label>
            <FiUser /> First Name
          </label>
          <div className={styles.inputGroup}>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label>
            <FiUser /> Last Name
          </label>
          <div className={styles.inputGroup}>
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <IoCallOutline /> Phone no
          </label>
          <div className={styles.inputGroup}>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        </div>
        <div>
          <label>
            <MdOutlineMailLock /> Email
          </label>
          <div className={styles.inputGroup}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <MdLockOutline /> Password
          </label>
          <div className={styles.inputGroup}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label>
            <MdLockOutline /> Confirm Password
          </label>
          <div className={styles.inputGroup}>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className={styles.buttonContainer}>
        <button onClick={handleUpdateProfile}>Submit</button>
        <button onClick={() => window.location.reload()}>Cancel</button>
      </div>

      <div className={styles.updateLogoContainer}>
        {/* <div>
          <LuImage />
        </div>
        <p>Upload New Profile</p> */}
        {profileImageUrl && (
          <img
            src={profileImageUrl}
            alt="Preview"
            style={{ width: "100px", marginTop: "10px", borderRadius: "8px" }}
          />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleProfileImageChange}
        />
      </div>

      <div className={styles.buttonContainer}>
        <button onClick={handleUpdateProfileImage} style={{ width: 200 }}>
          Update Image
        </button>
      </div>

      {/* Add New Admin Form */}
      <h2>Add New Admin</h2>
      <div className={styles.formGroup}>
        <div>
          <label>
            <FiUser />
            First Name
          </label>
          <div className={styles.inputGroup}>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label>
            <FiUser /> Last Name
          </label>
          <div className={styles.inputGroup}>
            <input
              value={newLastName}
              onChange={(e) => setNewLastName(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <IoCallOutline /> Phone no
          </label>
          <div className={styles.inputGroup}>
            <input
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label>
            <MdOutlineMailLock /> Email
          </label>
          <div className={styles.inputGroup}>
            <input
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <MdLockOutline /> Password
          </label>
          <div className={styles.inputGroup}>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label>
            <MdLockOutline /> Confirm Password
          </label>
          <div className={styles.inputGroup}>
            <input
              type="password"
              value={newConfirmPassword}
              onChange={(e) => setNewConfirmPassword(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Admin Access Selection */}
      <h3>Assign Admin Access</h3>
      <div className={styles.adminAccessContainer}>
        {menuItems.map(({ path, icon, label }) => (
          <div
            key={path}
            className={`${styles.adminAccessCard} ${
              newAdminAccess.includes(path) ? styles.active : ""
            }`}
            onClick={() => toggleAdminAccess(path)}
          >
            <div className={styles.adminAccessIcon}>{icon}</div>
            <div>{label}</div>
          </div>
        ))}
      </div>

      <div className={styles.buttonContainer}>
        <button onClick={handleAddNewAdmin}>Submit</button>
        <button
          onClick={() => {
            // Clear add new admin form and access selection on cancel
            setNewName("");
            setNewLastName("");
            setNewPhone("");
            setNewEmail("");
            setNewPassword("");
            setNewConfirmPassword("");
            setNewAdminAccess([]);
          }}
        >
          Cancel
        </button>
      </div>

      {/* Admin Profiles Table */}
      <h2>Admin Profiles</h2>
      <div className={styles.tableWrapper}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              {columns.map(({ key, label }) => (
                <th key={key}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.map(({ id, firstName, lastName, phoneNo, email }, i) => (
              <tr key={id || i}>
                <td>{firstName}</td>
                <td>{lastName}</td>
                <td>{phoneNo}</td>
                <td>{email}</td>

                <td
                  className={styles.editIconTd}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDeleteAdmin(id)}
                >
                  <MdOutlineDelete />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Settings;
