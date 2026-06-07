"use client";
import React, { useState, useEffect } from "react";
import styles from "./CollegeLogs.module.css";
import API_URL from "../config";

const CollegeLogs = () => {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const response = await fetch(`${API_URL}/api/college`);
      if (!response.ok) {
        throw new Error("Failed to fetch colleges");
      }
      const data = await response.json();

      setColleges(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateCollegeStatus = async (collegeId, newVerifiedStatus) => {
    setUpdatingId(collegeId);
    try {
      const response = await fetch(`${API_URL}/api/college/${collegeId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ verified: newVerifiedStatus }), // Sending boolean directly
      });

      if (!response.ok) {
        throw new Error("Failed to update college status");
      }

      // Update local state immediately for better UX
      setColleges((prevColleges) =>
        prevColleges.map((college) =>
          college.id === collegeId
            ? { ...college, verified: newVerifiedStatus }
            : college
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const columns = [
    { key: "collegeName", label: "College" },
    { key: "noOfStudents", label: "No Of Students" },
    { key: "completionRate", label: "Completion Rate" },
    { key: "address", label: "Address" },
    { key: "status", label: "Status" },
  ];

  const calculateCompletionRate = (college) => {
    const completionRate =
      (college.noOfStudentsAtsCount / college.noOfStudents) * 100 || 0;
    return `${completionRate.toFixed(1)}% / 100`;
  };

  if (loading) return <div className={styles.loading}>Loading colleges...</div>;
  if (error) return <div className={styles.error}>Error: {error}</div>;

  return (
    <div className={styles.collegeLogsContainer}>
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
            {colleges?.map((college) => (
              <tr key={college.id}>
                <td>
                  {college.id}. {college.collegeName}
                </td>
                <td>{college.noOfStudents}</td>
                <td>{calculateCompletionRate(college)}</td>
                <td>
                  {college.address || `${college.district}, ${college.state}`}
                </td>
                <td>
                  <select
                    value={!!college.verified}
                    onChange={(e) => {
                      const newStatus = e.target.value === "true";
                      updateCollegeStatus(college.id, newStatus);
                    }}
                    disabled={updatingId === college.id}
                    className={styles.statusDropdown}
                  >
                    <option value={true}>Active</option>
                    <option value={false}>Inactive</option>
                  </select>
                  {updatingId === college.id && (
                    <span className={styles.updatingIndicator}>
                      Updating...
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CollegeLogs;
