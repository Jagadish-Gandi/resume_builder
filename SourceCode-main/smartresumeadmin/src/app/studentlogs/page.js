"use client";
import React, { useEffect, useState, useRef } from "react";
import styles from "./StudentLogs.module.css";
import { LuEye } from "react-icons/lu";
import { FiDownload } from "react-icons/fi";
import { BsCloudUpload } from "react-icons/bs";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import API_URL from "../config";

const StudentLogs = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploadingId, setUploadingId] = useState(null);
  const fileInputRef = useRef(null);

  const [reportUserData, setReportUserData] = useState(null);
  const reportRef = useRef();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch(`${API_URL}/api/individual`);
      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }
      const data = await response.json();
      setStudents(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/individual/${id}`);
      const data = await response.json();

      setReportUserData(data.data);

      setTimeout(() => {
        generatePDF();
      }, 500);
    } catch (error) {
      console.error("Failed to fetch user data for report:", error);
    }
  };

  const generatePDF = async () => {
    if (!reportRef.current) return;

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Capture canvas of the entire container
    const canvas = await html2canvas(reportRef.current, { scale: 2 });

    const imgData = canvas.toDataURL("image/png");

    const imgProps = pdf.getImageProperties(imgData);
    const pdfImageWidth = pdfWidth;
    const pdfImageHeight = (imgProps.height * pdfImageWidth) / imgProps.width;

    let heightLeft = pdfImageHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, "PNG", 0, position, pdfImageWidth, pdfImageHeight);
    heightLeft -= pdfHeight;

    // Add extra pages if needed
    while (heightLeft > 0) {
      position = heightLeft - pdfImageHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, pdfImageWidth, pdfImageHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save("resume-analysis-report.pdf");
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone No" },
    { key: "email", label: "Email Id" },
    { key: "resumeScore", label: "Resume Score" },
    { key: "uploadDate", label: "Upload Date" },
    { key: "viewResume", label: "View Resume" },
    { key: "downloadResume", label: "Download Resume" },
    { key: "updatedResume", label: "Updated Resume" },
    { key: "resumeStatus", label: "Resume Status" },
    { key: "paymentStatus", label: "Payment Status" },
    { key: "downloadReport", label: "Download Report" },
  ];

  // Format date to "DD MMM YYYY" format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Calculate resume score based on analysis scores
  const calculateResumeScore = (student) => {
    if (student.updatedOverallScore) {
      return `${student.overallScore || 0}% → ${student.updatedOverallScore}%`;
    }
    return student.overallScore ? `${student.overallScore}%` : "Not scored";
  };
  const handleUploadClick = (studentId) => {
    setUploadingId(studentId);
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!uploadingId) {
      alert("No student selected for upload.");
      return;
    }

    const formData = new FormData();
    formData.append("updatedResumeLink", file);

    try {
      const response = await fetch(`${API_URL}/api/individual/${uploadingId}`, {
        method: "PATCH",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Upload failed");
      }

      alert("Updated resume uploaded successfully!");
      fetchStudents();
    } catch (error) {
      alert("Upload failed: " + error.message);
    }
  };

  const getResumeStatus = (student) => {
    if (student.updatedResumeLink) return "Completed";
    if (student.resumeLink) return "Pending";
    return "Not uploaded";
  };

  // Transform API data to table format
  const tableData = students.map((student) => ({
    name: `${student.firstName} ${student.lastName || ""}`.trim(),
    phone: student.phone || "N/A",
    email: student.email,
    resumeScore: calculateResumeScore(student),
    uploadDate: formatDate(student.createdAt),
    resumeStatus: getResumeStatus(student),
    resumeLink: student.resumeLink,
    updatedResumeLink: student.updatedResumeLink,
    id: student.id,
    paymentStatus: student.paymentStatus,
  }));

  // Handle resume actions
  const handleViewResume = (resumeLink) => {
    if (!resumeLink) return;
    window.open(`${API_URL}${resumeLink}`, "_blank");
  };

  const handleViewUpdatedResume = (resumeLink) => {
    if (!resumeLink) return;
    window.open(`${API_URL}${resumeLink}`, "_blank");
  };

  const handleDownloadResume = (resumeLink) => {
    if (!resumeLink) return;
    const link = document.createElement("a");
    link.href = `${API_URL}${resumeLink}`;
    link.download = resumeLink.split("/").pop();
    link.click();
  };

  const getPaymentStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return `${styles.paymentStatus} ${styles.paymentCompleted}`;
      case "failed":
        return `${styles.paymentStatus} ${styles.paymentFailed}`;
      case "pending":
        return `${styles.paymentStatus} ${styles.paymentPending}`;
      default:
        return styles.paymentStatus;
    }
  };

  if (loading) return <div className={styles.loading}>Loading students...</div>;
  if (error) return <div className={styles.error}>Error: {error}</div>;

  return (
    <div className={styles.studentLogsContainer}>
      <div className={styles.tableWrapper}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData?.map((row, index) => (
              <tr key={index}>
                <td>{row.name}</td>
                <td>{row.phone}</td>
                <td>{row.email}</td>
                <td>{row.resumeScore}</td>
                <td>{row.uploadDate}</td>
                <td className={styles.viewResumeBtn}>
                  <button
                    onClick={() => handleViewResume(row?.resumeLink)}
                    disabled={!row?.resumeLink}
                  >
                    View <LuEye />
                  </button>
                </td>
                <td className={styles.downloadResumeBtn}>
                  <button
                    onClick={() => handleDownloadResume(row?.resumeLink)}
                    disabled={!row?.resumeLink}
                  >
                    Download <FiDownload />
                  </button>
                </td>
                <td className={styles.viewResumeBtn}>
                  <button onClick={() => handleUploadClick(row.id)}>
                    Upload <BsCloudUpload />
                  </button>
                  <button
                    style={{ marginLeft: 7 }}
                    onClick={() =>
                      handleViewUpdatedResume(row?.updatedResumeLink)
                    }
                  >
                    View <LuEye />
                  </button>
                </td>

                <td>{row?.resumeStatus}</td>
                <td className={getPaymentStatusClass(row.paymentStatus)}>
                  <p>{row.paymentStatus || "Pending"}</p>
                </td>

                <td className={styles.downloadResumeBtn}>
                  <button onClick={() => handleDownloadReport(row.id)}>
                    Download <FiDownload />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          style={{ display: "none" }}
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      </div>
      {reportUserData && (
        <div ref={reportRef} className={styles.pdfReportContainer}>
          <h1 className={styles.reportTitle}>
            Resume Analysis Report for {reportUserData.firstName}{" "}
            {reportUserData.lastName}
          </h1>
          <p>Email: {reportUserData.email}</p>
          <p>Phone: {reportUserData.phone || "N/A"}</p>
          <p>
            Uploaded on:{" "}
            {new Date(reportUserData.createdAt).toLocaleDateString()}
          </p>

          <h2 className={styles.sectionTitle}>Overall Score</h2>
          <p>Original Score: {reportUserData.overallScore || "N/A"}%</p>
          {reportUserData.updatedOverallScore && (
            <p>Updated Score: {reportUserData.updatedOverallScore}%</p>
          )}

          <h2 className={styles.sectionTitle}>Detailed Breakdown</h2>
          {reportUserData.analysisScores?.map((cat, i) => (
            <div key={i} className={styles.categoryScore}>
              <h3>{cat.category}</h3>
              <p>
                <strong>Score:</strong> {cat.score}/100
              </p>
              <p>
                <strong>Feedback:</strong>
              </p>
              <p className={styles.feedbackText}>{cat.feedback}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentLogs;
