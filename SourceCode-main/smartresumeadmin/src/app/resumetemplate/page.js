"use client";
import React, { useState, useEffect } from "react";
import styles from "./ResumeTemplate.module.css";
import API_URL from "../config";

const ResumeTemplate = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch all resumes
  const fetchResumes = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/api/resume`);
      const data = await response.json();
      if (data.success) {
        setResumes(data.data);
      }
    } catch (error) {
      alert("Failed to fetch resumes");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  // Handle file selection
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // Upload resume
  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a PDF file first");
      return;
    }

    const formData = new FormData();
    formData.append("pdfLink", selectedFile);

    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/api/resume`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        alert("Resume uploaded successfully");
        setSelectedFile(null);
        document.getElementById("fileInput").value = "";
        fetchResumes();
      } else {
        alert(data.message || "Upload failed");
      }
    } catch (error) {
      alert("Error uploading file");
    } finally {
      setIsLoading(false);
    }
  };

  // Delete resume
  const handleDelete = async (id) => {
    if (
      window.confirm("Are you sure you want to delete this resume template?")
    ) {
      try {
        setIsLoading(true);
        const response = await fetch(`${API_URL}/api/resume/${id}`, {
          method: "DELETE",
        });

        const data = await response.json();

        console.log("Data:", data);

        if (data.success) {
          alert("Resume deleted successfully");
          fetchResumes();
        } else {
          alert(data.message || "Delete failed");
        }
      } catch (error) {
        alert("Error deleting resume");
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className={styles.container}>
      {/* Upload Section */}
      <div className={styles.uploadSection}>
        <h2>Upload New Template</h2>
        <div className={styles.uploadControls}>
          <input
            id="fileInput"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className={styles.fileInput}
          />
          <button
            onClick={handleUpload}
            disabled={!selectedFile || isLoading}
            className={styles.uploadButton}
          >
            {isLoading ? "Uploading..." : "Upload PDF"}
          </button>
        </div>
        {selectedFile && (
          <p className={styles.fileInfo}>Selected file: {selectedFile.name}</p>
        )}
      </div>

      {/* Templates List */}
      <div className={styles.templatesSection}>
        <h2>Available Templates</h2>
        {isLoading && !resumes.length ? (
          <p>Loading templates...</p>
        ) : resumes.length === 0 ? (
          <p>No templates available</p>
        ) : (
          <div className={styles.templatesGrid}>
            {resumes.map((resume) => (
              <div key={resume.id} className={styles.templateCard}>
                <div className={styles.templateInfo}>
                  <iframe
                    src={`${API_URL}${resume.pdfLink}`}
                    title="Resume Preview"
                    className={styles.pdfViewer}
                    width="100%"
                    height="200px"
                  />
                  <span className={styles.templateName}>
                    {resume.pdfLink.split("/").pop()}
                  </span>
                </div>
                <div className={styles.templateActions}>
                  <button
                    onClick={() => handleDelete(resume.id)}
                    className={styles.deleteButton}
                    disabled={isLoading}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeTemplate;
