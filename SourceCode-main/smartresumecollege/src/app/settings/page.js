"use client";
import React, { useState, useEffect } from "react";
import styles from "./Settings.module.css";
import { FiUser } from "react-icons/fi";
import { MdOutlineMailLock } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa6";
import { PiBuildingApartment } from "react-icons/pi";
import { FaUsersGear } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { MdLockOutline } from "react-icons/md";
import { LuImage } from "react-icons/lu";
import { useAdmin } from "../context/AdminContext";
import API_URL from "../config";

const Settings = () => {
  const { admin, setAdmin, fetchCollegeById } = useAdmin();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    collegeName: "",
    universityName: "",
    state: "",
    district: "",
    noOfStudents: 0,
    address: "",
    password: "",
    confirmPassword: "",
    profileImageFile: null,
    profileImage: "",
  });

  useEffect(() => {
    if (admin) {
      setFormData({
        name: admin.name || "",
        email: admin.email || "",
        phone: admin.phone || "",
        collegeName: admin.collegeName || "",
        universityName: admin.universityName || "",
        state: admin.state || "",
        district: admin.district || "",
        noOfStudents: admin.noOfStudents || 0,
        address: admin.address || "",
        password: "",
        confirmPassword: "",
        profileImageFile: null,
        profileImage: admin.profileImage || "",
      });
    }
  }, [admin]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImageFile") {
      setFormData((prev) => ({ ...prev, profileImageFile: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("collegeName", formData.collegeName);
    data.append("universityName", formData.universityName);
    data.append("state", formData.state);
    data.append("district", formData.district);
    data.append("noOfStudents", formData.noOfStudents);
    data.append("address", formData.address);
    if (formData.password) data.append("password", formData.password);
    if (formData.profileImageFile)
      data.append("profileImage", formData.profileImageFile);

    try {
      const res = await fetch(`${API_URL}/api/college/profile/${admin?.id}`, {
        method: "PATCH",
        body: data,
      });

      if (res.status == 200) {
        const updatedAdmin = await res.json();
        alert("Profile updated successfully");
        fetchCollegeById(updatedAdmin?.id);
      } else {
        alert("Failed to update profile");
      }
    } catch (err) {
      alert("Error updating profile");
    }
  };

  return (
    <form className={styles.settingContainer} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <div>
          <label>
            <FiUser /> Name
          </label>
          <div className={styles.inputGroup}>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div>
          <label>
            <MdOutlineMailLock /> Email
          </label>
          <div className={styles.inputGroup}>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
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
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div>
          <label>
            <FaGraduationCap /> College Name
          </label>
          <div className={styles.inputGroup}>
            <input
              name="collegeName"
              value={formData.collegeName}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <FaGraduationCap /> University Name
          </label>
          <div className={styles.inputGroup}>
            <input
              name="universityName"
              value={formData.universityName}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div>
          <label>
            <PiBuildingApartment /> State
          </label>
          <div className={styles.inputGroup}>
            <input
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <PiBuildingApartment /> District name
          </label>
          <div className={styles.inputGroup}>
            <input
              name="district"
              value={formData.district}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div>
          <label>
            <FaUsersGear /> No of Students
          </label>
          <div className={styles.inputGroup}>
            <input
              type="number"
              name="noOfStudents"
              value={formData.noOfStudents}
              onChange={handleChange}
              min={0}
              required
            />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <IoLocationOutline /> Full address
          </label>
          <div className={styles.inputGroupAddress}>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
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
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Leave blank to keep current"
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
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
            />
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <div>
          <label>
            <LuImage /> Profile Image
          </label>
          <input
            type="file"
            name="profileImageFile"
            accept="image/*"
            onChange={handleChange}
          />
          {formData.profileImage && !formData.profileImageFile && (
            <img
              src={`${API_URL}${formData.profileImage}`}
              alt="Profile preview"
              style={{ width: 100, marginTop: 8, borderRadius: 8 }}
            />
          )}
          {formData.profileImageFile && (
            <img
              src={URL.createObjectURL(formData.profileImageFile)}
              alt="Profile preview"
              style={{ width: 100, marginTop: 8, borderRadius: 8 }}
            />
          )}
        </div>
      </div>

      <div className={styles.buttonContainer}>
        <button type="submit">Submit</button>
        <button type="button" onClick={() => setFormData(admin)}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default Settings;
