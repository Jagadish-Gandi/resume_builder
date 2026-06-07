"use client";
import React, { useState, useEffect } from "react";
import styles from "./ResumeReport.module.css";
import { LuEye } from "react-icons/lu";
import { FiDownload } from "react-icons/fi";
import API_URL from "../config";

const ResumeReport = () => {
  const [individuals, setIndividuals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchIndividuals();
  }, []);

  const fetchIndividuals = async () => {
    try {
      const response = await fetch(`${API_URL}/api/individual`);
      if (!response.ok) {
        throw new Error("Failed to fetch individuals");
      }
      const data = await response.json();
      setIndividuals(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone No" },
    { key: "email", label: "Email Id" },
    { key: "resumeScore", label: "Resume Score" },
    { key: "viewReport", label: "View Report" },
    { key: "downloadReport", label: "Download Report" },
  ];

  // Calculate resume score based on analysis scores
  const calculateResumeScore = (individual) => {
    if (individual.updatedOverallScore) {
      return `${individual.overallScore || 0}% → ${
        individual.updatedOverallScore
      }%`;
    }
    return individual.overallScore
      ? `${individual.overallScore}%`
      : "Not scored";
  };

  // Transform API data to table format
  const tableData = individuals.map((individual) => ({
    name: `${individual.firstName} ${individual.lastName || ""}`.trim(),
    phone: individual.phone || "N/A",
    email: individual.email,
    resumeScore: calculateResumeScore(individual),
    id: individual.id,
    analysisScores: individual.analysisScores,
    updatedAnalysisScores: individual.updatedAnalysisScores,
  }));

  const handleViewReport = (individual) => {
    if (!individual.overallScore) {
      alert("Resume not checked for ATS!");
    }
  };

  const handleDownloadReport = (individual) => {
    if (!individual.overallScore) {
      alert("Resume not checked for ATS!");
    }
  };

  if (loading) return <div className={styles.loading}>Loading reports...</div>;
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
                <td className={styles.viewResumeBtn}>
                  <button onClick={() => handleViewReport(row)}>
                    View <LuEye />
                  </button>
                </td>
                <td className={styles.downloadResumeBtn}>
                  <button onClick={() => handleDownloadReport(row)}>
                    Download <FiDownload />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResumeReport;
