"use client";
import React, { useState, useEffect } from "react";
import styles from "../uploadresume/UploadResume.module.css";
import { LuEye } from "react-icons/lu";
import { FiDownload } from "react-icons/fi";
import API_URL from "../config";
import { useAdmin } from "../context/AdminContext";

const DownloadResume = () => {
  const { admin } = useAdmin();
  const columns = [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone Number" },
    { key: "email", label: "Email Id" },
    { key: "view", label: "View Resume" },
    { key: "download", label: "Download Resume" },
  ];

  const [students, setStudents] = useState([]);

  // Ideally fetch real student data here - replace with your API fetch
  useEffect(() => {
    async function fetchStudents() {
      try {
        const res = await fetch(`${API_URL}/api/collegestudent/${admin?.id}`);
        if (!res.ok) throw new Error("Failed to fetch students");
        const data = await res.json();
        setStudents(data.data || []);
      } catch (error) {
        console.error(error);
      }
    }
    fetchStudents();
  }, []);

  // Handle view resume click
  const handleViewResume = (student) => {
    if (!student.updatedResumeLink) {
      alert("Resume not updated yet");
      return;
    }

    window.open(`${API_URL}${student.updatedResumeLink}`, "_blank");
  };

  // Handle download resume click
  const handleDownloadResume = (student) => {
    if (!student.updatedResumeLink) {
      alert("Resume not updated yet");
      return;
    }
    // Create temporary link to download updated resume
    const link = document.createElement("a");
    link.href = `${API_URL}${student.updatedResumeLink}`;
    link.download = ""; // will download with original filename if server sets headers
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.uploadResumeContainer}>
      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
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
              students.map((student) => (
                <tr key={student.id}>
                  <td>
                    {student.firstName} {student.lastName}
                  </td>
                  <td>{student.phone || "-"}</td>
                  <td>{student.email}</td>
                  <td className={styles.viewResumeBtn}>
                    <button onClick={() => handleViewResume(student)}>
                      View <LuEye />
                    </button>
                  </td>
                  <td className={styles.downloadResumeBtn}>
                    <button onClick={() => handleDownloadResume(student)}>
                      Download <FiDownload />
                    </button>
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

export default DownloadResume;
