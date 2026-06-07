"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./UploadResume.module.css";
import { TbCloudUpload } from "react-icons/tb";
import { BiEditAlt } from "react-icons/bi";
import { MdDeleteOutline } from "react-icons/md";
import { LuEye } from "react-icons/lu";
import API_URL from "../config";
import { useAdmin } from "../context/AdminContext";

const UploadResume = () => {
  const { admin } = useAdmin();
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    resumeFile: null,
  });
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const columns = [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone Number" },
    { key: "email", label: "Email Id" },
    { key: "resume", label: "Resume" },
    { key: "edit", label: "Edit" },
  ];

  // Fetch students data from API
  useEffect(() => {
    if (!admin?.id) return;

    async function fetchStudents() {
      try {
        const res = await fetch(`${API_URL}/api/collegestudent/${admin?.id}`);
        if (!res.ok) throw new Error("Failed to fetch students");
        const data = await res.json();

        setStudents(data.data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchStudents();
  }, [admin]);

  // Handle form input change
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  // Handle file input change
  function handleFileChange(e) {
    setForm((f) => ({ ...f, resumeFile: e.target.files[0] }));
  }

  // Submit register form
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) {
      alert("Please fill in required fields");
      return;
    }

    const formData = new FormData();
    formData.append("collegeId", admin.id);
    formData.append("firstName", form.firstName);
    formData.append("lastName", form.lastName);
    formData.append("email", form.email);
    formData.append("phone", form.phone || "");
    if (form.resumeFile) {
      formData.append("resumeLink", form.resumeFile);
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/collegestudent/register`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to register");

      // Refresh student list
      setIsModalOpen(false);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        resumeFile: null,
      });
      if (fileInputRef.current) fileInputRef.current.value = null;
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(student) {
    setForm({
      firstName: student.firstName || "",
      lastName: student.lastName || "",
      email: student.email || "",
      phone: student.phone || "",
      resumeFile: null,
    });
    setEditingStudentId(student.id);
    setIsModalOpen(true);
  }

  return (
    <div className={styles.uploadResumeContainer}>
      <button onClick={() => setIsModalOpen(true)} className={styles.uploadBtn}>
        Upload Resume <TbCloudUpload />
      </button>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>Register College Student</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroupDiv}>
                <label>
                  First Name<span>*</span>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Enter first name"
                  />
                </label>
                <label>
                  Last Name<span>*</span>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Enter last name"
                  />
                </label>
              </div>
              <div className={styles.formGroupDiv}>
                <label>
                  Email<span>*</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                  />
                </label>
                <label>
                  Phone
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />
                </label>
              </div>
              <label className={styles.fileInputLabel}>
                Resume File
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  ref={fileInputRef}
                />
              </label>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={styles.cancelBtn}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={styles.submitBtn}
                >
                  {loading ? "Uploading..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: "center" }}>
                  No students found
                </td>
              </tr>
            ) : (
              students?.map((student) => (
                <tr key={student.id}>
                  <td>
                    {student.firstName} {student.lastName}
                  </td>
                  <td>{student.phone || "-"}</td>
                  <td>{student.email}</td>
                  <td className={styles.viewResumeBtn}>
                    {student.resumeLink ? (
                      <a
                        href={`${API_URL}${student.resumeLink}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.viewResumeLink}
                      >
                        View <LuEye />
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>

                  <td>
                    <BiEditAlt
                      style={{ cursor: "pointer" }}
                      onClick={() => handleEdit(student)}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UploadResume;
