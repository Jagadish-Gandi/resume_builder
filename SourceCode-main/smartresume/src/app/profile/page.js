"use client";
import React, { useContext, useState } from "react";
import styles from "./Profile.module.css";
import { UserContext } from "../context/UserContext";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiFileText,
  FiStar,
  FiCheckCircle,
  FiDownload,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";
import { FaRegEdit } from "react-icons/fa";
import API_URL from "../config";

const Profile = () => {
  const { user, logout } = useContext(UserContext);
  const [expandedResume, setExpandedResume] = useState(false);

  if (!user) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
      </div>
    );
  }

  console.log("user::", user);

  const toggleResumeExpand = () => {
    setExpandedResume(!expandedResume);
  };

  return (
    <div className={styles.profileContainer}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          <FiUser size={48} />
        </div>
        <h1>{`${user.firstName} ${user.lastName || ""}`}</h1>
        <p className={styles.memberSince}>
          Member since: {new Date(user.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Personal Info Section */}
        <section className={styles.section}>
          <h2>
            <FiUser /> Personal Information
            <button className={styles.editBtn}>
              <FaRegEdit /> Edit
            </button>
          </h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>
                <FiUser /> Full Name
              </span>
              <span className={styles.infoValue}>
                {user?.firstName} {user?.lastName}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>
                <FiMail /> Email
              </span>
              <span className={styles.infoValue}>{user.email}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>
                <FiPhone /> Phone
              </span>
              <span className={styles.infoValue}>
                {user.phone || "Not provided"}
              </span>
            </div>
          </div>
        </section>

        {/* Resume Scores Section */}
        {user.overallScore && (
          <section className={styles.section}>
            <h2>
              <FiStar /> Resume Analysis
            </h2>
            <div className={styles.scoreOverview}>
              <div className={styles.overallScore}>
                <div className={styles.scoreCircle}>
                  <span>{user.overallScore}</span>
                </div>
                <p>Overall ATS Score</p>
              </div>

              {user.updatedOverallScore && (
                <div className={styles.overallScore}>
                  <div className={styles.scoreCircle}>
                    <span>{user.updatedOverallScore}</span>
                  </div>
                  <p>Updated Score</p>
                </div>
              )}
            </div>

            {/* Detailed Analysis */}
            <div className={styles.detailedAnalysis}>
              <h3>Detailed Breakdown</h3>
              {user.analysisScores?.map((category, index) => (
                <div key={index} className={styles.categoryScore}>
                  <div className={styles.categoryHeader}>
                    <span>{category.category}</span>
                    <span className={styles.categoryScoreValue}>
                      {category.score}/100
                    </span>
                  </div>
                  <div className={styles.scoreBar}>
                    <div
                      className={styles.scoreProgress}
                      style={{ width: `${category.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Resume Documents Section */}
        <section className={styles.section}>
          <h2>
            <FiFileText /> Resume Documents
          </h2>
          <div className={styles.resumeDocuments}>
            {user.resumeLink && (
              <div className={styles.documentCard}>
                <h3>Original Resume</h3>
                <p>
                  Uploaded on: {new Date(user.createdAt).toLocaleDateString()}
                </p>
                <p>Score: {user.overallScore || "Not scored yet"}</p>
                <a
                  href={`${API_URL}${user.resumeLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.downloadBtn}
                >
                  <FiDownload /> Download
                </a>
              </div>
            )}

            {user.updatedResumeLink && (
              <div className={styles.documentCard}>
                <h3>Updated Resume</h3>
                <p>
                  Uploaded on: {new Date(user.updatedAt).toLocaleDateString()}
                </p>
                <p>Score: {user.updatedOverallScore || "Not scored yet"}</p>
                <a
                  href={`${API_URL}${user.updatedResumeLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.downloadBtn}
                >
                  <FiDownload /> Download
                </a>
              </div>
            )}

            {user.resumeDescription && (
              <div className={styles.documentCard}>
                <h3>Text Resume</h3>
                <div
                  className={`${styles.resumeTextPreview} ${
                    expandedResume ? styles.expanded : ""
                  }`}
                >
                  {user.resumeDescription}
                </div>
                <button
                  className={styles.viewFullBtn}
                  onClick={toggleResumeExpand}
                >
                  {expandedResume ? (
                    <>
                      <FiChevronUp /> Show Less
                    </>
                  ) : (
                    <>
                      <FiChevronDown /> Show Full Text
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Payment History Section */}
        {user.payment?.length > 0 && (
          <section className={styles.section}>
            <h2>Payment History</h2>
            <div className={styles.paymentHistory}>
              {user.payment.map((payment, index) => (
                <div key={index} className={styles.paymentItem}>
                  <div className={styles.paymentHeader}>
                    <span>Plan: {payment.planName}</span>
                    <span>Amount: ₹{payment.amount}</span>
                  </div>
                  <div className={styles.paymentDetails}>
                    <span>
                      Date: {new Date(payment.date).toLocaleDateString()}
                    </span>
                    <span>Status: {payment.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Actions Section */}
        <section className={styles.actions}>
          <button className={styles.secondaryBtn} onClick={logout}>
            Logout
          </button>
        </section>
      </div>
    </div>
  );
};

export default Profile;
