"use client";
import React, { useState, useEffect } from "react";
import styles from "./CollegeStudent.module.css";
import API_URL from "../config";

const CollegeStudent = () => {
  const [collegeStudents, setCollegeStudents] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [selectedCollegeId, setSelectedCollegeId] = useState("");
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedStudent, setExpandedStudent] = useState(null);
  const [updateResumeModal, setUpdateResumeModal] = useState({
    isOpen: false,
    student: null,
    file: null,
    uploading: false,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchColleges();
    fetchCollegeStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [selectedCollegeId, collegeStudents]);

  const fetchColleges = async () => {
    try {
      const response = await fetch(`${API_URL}/api/college`);
      if (!response.ok) throw new Error("Failed to fetch colleges");
      const data = await response.json();
      setColleges(data.data);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchCollegeStudents = async () => {
    try {
      const response = await fetch(`${API_URL}/api/collegestudent`);
      if (!response.ok) throw new Error("Failed to fetch college students");
      const data = await response.json();
      setCollegeStudents(data.data);
      setFilteredStudents(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    if (!selectedCollegeId) {
      setFilteredStudents(collegeStudents);
    } else {
      const filtered = collegeStudents.filter(
        (student) =>
          student.college && student.college.id === parseInt(selectedCollegeId)
      );
      setFilteredStudents(filtered);
    }
  };

  const toggleExpandStudent = (studentId) => {
    if (expandedStudent === studentId) {
      setExpandedStudent(null);
    } else {
      setExpandedStudent(studentId);
    }
  };

  const openUpdateResumeModal = (student) => {
    setUpdateResumeModal({
      isOpen: true,
      student,
      file: null,
      uploading: false,
    });
  };

  const closeUpdateResumeModal = () => {
    setUpdateResumeModal({
      isOpen: false,
      student: null,
      file: null,
      uploading: false,
    });
  };

  const handleFileChange = (e) => {
    setUpdateResumeModal((prev) => ({
      ...prev,
      file: e.target.files[0],
    }));
  };

  const handleUpdateResume = async () => {
    if (!updateResumeModal.file) {
      alert("Please select a file first");
      return;
    }

    setUpdateResumeModal((prev) => ({ ...prev, uploading: true }));

    const formData = new FormData();
    formData.append("updatedResumeLink", updateResumeModal.file);

    try {
      const response = await fetch(
        `${API_URL}/api/collegestudent/updateresume/${updateResumeModal.student.id}`,
        {
          method: "PATCH",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update resume");
      }

      const result = await response.json();
      alert("Resume updated successfully!");

      // Refresh the student list
      fetchCollegeStudents();
      closeUpdateResumeModal();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdateResumeModal((prev) => ({ ...prev, uploading: false }));
    }
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.container}>
      <div className={styles.filterContainer}>
        <label htmlFor="collegeFilter" className={styles.filterLabel}>
          Filter by College:{" "}
        </label>
        <select
          id="collegeFilter"
          className={styles.collegeFilter}
          value={selectedCollegeId}
          onChange={(e) => setSelectedCollegeId(e.target.value)}
        >
          <option value="">All Colleges</option>
          {colleges.map((college) => (
            <option key={college.id} value={college.id}>
              {college.collegeName}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.studentsTable}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>College</th>
              <th>University</th>
              <th>Score</th>
              <th>Resume</th>
              <th>Updated Resume</th>
              <th>Update Resume</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="9" className={styles.noData}>
                  No students found for the selected college.
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <React.Fragment key={student.id}>
                  <tr>
                    <td>
                      {student.firstName} {student.lastName}
                    </td>
                    <td>{student.email}</td>
                    <td>{student.phone || "N/A"}</td>
                    <td>{student.college?.collegeName || "N/A"}</td>
                    <td>{student.college?.universityName || "N/A"}</td>
                    <td>
                      <span
                        className={`${styles.score} ${
                          student.overallScore >= 80
                            ? styles.highScore
                            : student.overallScore >= 60
                            ? styles.mediumScore
                            : styles.lowScore
                        }`}
                      >
                        {student.overallScore}
                      </span>
                    </td>
                    <td>
                      {student.resumeLink && (
                        <a
                          href={`${API_URL}${student.resumeLink}`}
                          target="_blank"
                          rel="noreferrer"
                          className={styles.resumeLink}
                        >
                          View
                        </a>
                      )}
                    </td>
                    <td>
                      {student.updatedResumeLink && (
                        <a
                          href={`${API_URL}${student.updatedResumeLink}`}
                          target="_blank"
                          rel="noreferrer"
                          className={styles.resumeLink}
                        >
                          View
                        </a>
                      )}
                    </td>
                    <td>
                      <button
                        className={styles.updateResumeButton}
                        onClick={() => openUpdateResumeModal(student)}
                      >
                        Update
                      </button>
                    </td>
                    <td>
                      <button
                        className={styles.detailsButton}
                        onClick={() => toggleExpandStudent(student.id)}
                      >
                        {expandedStudent === student.id ? "Hide" : "Show"}
                      </button>
                    </td>
                  </tr>
                  {expandedStudent === student.id && (
                    <tr className={styles.expandedRow}>
                      <td colSpan="9">
                        <div className={styles.detailsPanel}>
                          <h3>Analysis Scores</h3>
                          {student.analysisScores &&
                          student.analysisScores.length > 0 ? (
                            <div className={styles.analysisContainer}>
                              {student.analysisScores.map((analysis) => (
                                <div
                                  key={analysis.id}
                                  className={styles.analysisItem}
                                >
                                  <h4 className={styles.analysisCategory}>
                                    {analysis.category}
                                  </h4>
                                  <div className={styles.analysisScore}>
                                    Score: {analysis.score}
                                  </div>
                                  <div className={styles.analysisFeedback}>
                                    {analysis.feedback}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p>No analysis scores available.</p>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Update Resume Modal */}
      {updateResumeModal.isOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>
              Update Resume for {updateResumeModal.student.firstName}{" "}
              {updateResumeModal.student.lastName}
            </h2>

            <div className={styles.modalContent}>
              <div className={styles.fileInputContainer}>
                <label className={styles.fileInputLabel}>
                  Select Resume File (PDF/DOC/DOCX)
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className={styles.fileInput}
                  />
                </label>
                {updateResumeModal.file && (
                  <p className={styles.fileName}>
                    {updateResumeModal.file.name}
                  </p>
                )}
              </div>

              <div className={styles.modalActions}>
                <button
                  onClick={closeUpdateResumeModal}
                  className={styles.cancelButton}
                  disabled={updateResumeModal.uploading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateResume}
                  className={styles.uploadButton}
                  disabled={
                    updateResumeModal.uploading || !updateResumeModal.file
                  }
                >
                  {updateResumeModal.uploading
                    ? "Uploading..."
                    : "Upload Resume"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollegeStudent;
