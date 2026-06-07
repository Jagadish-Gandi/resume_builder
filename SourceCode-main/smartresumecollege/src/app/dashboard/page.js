"use client";
import React, { useState, useEffect } from "react";
import styles from "./Dashboard.module.css";
import DownloadResume from "../downloadresume/page";
import { useAdmin } from "../context/AdminContext";
import API_URL from "../config";

const Dashboard = () => {
  const { admin } = useAdmin();
  const [stats, setStats] = useState({
    todayResumes: 0,
    weekResumes: 0,
    avgScore: 0,
    updatedResumeCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch(
          `${API_URL}/api/college/stats/${admin?.id}`
        );
        const data = await response.json();
        setStats({
          todayResumes: data.todayResumes ?? 0,
          weekResumes: data.weekResumes ?? 0,
          avgScore: data.avgScore ?? 0,
          updatedResumeCount: data.updatedResumeCount ?? 0,
        });
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboardMain}>
        <h2>Performance Snapshot :</h2>
        <div className={styles.performanceContainer}>
          <div className={styles.blue}>
            <h3>Resumes Uploaded Today</h3>
            <h1>{loading ? "..." : stats.todayResumes}</h1>
          </div>
          <div className={styles.orange}>
            <h3>Resumes Uploaded This Week</h3>
            <h1>{loading ? "..." : stats.weekResumes}</h1>
          </div>
          <div className={styles.violet}>
            <h3>Average Resume Score</h3>
            <h1>{loading ? "..." : `${stats.avgScore.toFixed(2)}%`}</h1>
          </div>
          <div className={styles.green}>
            <h3>Updated Resumes Count</h3>
            <h1>{loading ? "..." : stats.updatedResumeCount}</h1>
          </div>
        </div>
      </div>

      <div className={styles.dashboardSummary}>
        <h2>Download Resume</h2>
        <DownloadResume />
      </div>
    </div>
  );
};

export default Dashboard;
