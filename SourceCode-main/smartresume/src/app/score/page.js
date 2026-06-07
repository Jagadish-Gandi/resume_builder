"use client";
import React, { useContext, useState, useEffect } from "react";
import { FaChevronRight } from "react-icons/fa";
import { UserContext } from "../context/UserContext";
import Faq from "../components/Faq/Faq";
import styles from "./Score.module.css";
import { useRouter } from "next/navigation";
import API_URL from "../config";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Score = () => {
  const router = useRouter();
  const { user } = useContext(UserContext);
  const [expandedResume, setExpandedResume] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  useEffect(() => {
    const reloaded = sessionStorage.getItem("scorePageReloaded");

    if (!reloaded) {
      sessionStorage.setItem("scorePageReloaded", "true");

      window.location.reload();
    }

    return () => {
      sessionStorage.removeItem("scorePageReloaded");
    };
  }, []);

  const handleResumeButtonClick = () => {
    router.push("/plans");
  };

  if (!user) {
    return <p>Loading user data...</p>;
  }

  // Circle progress for overall score
  const score = user.overallScore || 0;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const toggleResumeExpand = () => {
    setExpandedResume(!expandedResume);
  };

  const getFillerClass = (category) => {
    switch (category) {
      case "Formatting & Layout":
        return styles.filler;
      case "Grammar & Style":
        return styles.greenfiller;
      case "ATS Compatibility":
        return styles.purplefiller;
      case "Keyword Match":
        return styles.redfiller;
      default:
        return styles.filler;
    }
  };

  const getFirstSentence = (feedback) => {
    if (!feedback) return "No feedback available.";

    const firstPeriodIndex = feedback.indexOf(".");

    if (firstPeriodIndex === -1) return feedback;

    return feedback.substring(0, firstPeriodIndex + 1);
  };

  const handleSendEmail = async () => {
    if (!user.email) {
      alert("No email found for this user");
      return;
    }

    setSendingEmail(true);

    try {
      // Generate HTML content for the email
      const emailContent = generateEmailContent(user);

      const response = await fetch(`${API_URL}/api/otp/sendreport`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: user.email,
          subject: "Your Resume Score Report",
          html: emailContent,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Email sent successfully!");
      } else {
        alert(`Failed to send email`);
      }
    } catch (error) {
      alert("Failed to send email");
    } finally {
      setSendingEmail(false);
    }
  };

  const generateEmailContent = (userData) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .score-circle { 
            width: 120px; 
            height: 120px; 
            border-radius: 50%; 
            background: #f0f0f0; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            margin: 20px auto; 
            border: 8px solid #0cff52; 
            box-sizing: border-box;
          }
          .score-value { font-size: 2rem; font-weight: bold; }
          .category { margin-bottom: 15px; }
          .progress-bar { 
            height: 20px; 
            background: #e0e0e0; 
            border-radius: 10px; 
            overflow: hidden; 
            margin: 5px 0;
          }
          .progress-fill { 
            height: 100%; 
            display: flex; 
            align-items: center; 
            justify-content: flex-end; 
            padding-right: 10px; 
            color: white; 
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <h1>Your Resume Score Report</h1>
        <div class="score-circle">
          <span class="score-value">${userData.overallScore || 0}%</span>
        </div>
        <p>Your Resume Score: ${userData.overallScore || 0}/100</p>
        <p>Here's how your resume performs—and where you can improve.</p>
        
        <h2>Breakdown Section:</h2>
        ${userData.analysisScores
          ?.map(
            (category) => `
          <div class="category">
            <h3>${category.category}</h3>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${
                category.score
              }%; background-color: ${getCategoryColor(category.category)};">
                ${category.score}%
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </body>
      </html>
    `;
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Formatting & Layout":
        return "#ff6b3c";
      case "Grammar & Style":
        return "#43a048";
      case "ATS Compatibility":
        return "#6200ee";
      case "Keyword Match":
        return "#d91a60";
      default:
        return "#ff6b3c";
    }
  };

  const generatePDF = async (userData) => {
    // Create a temporary container for the PDF content
    const pdfContainer = document.createElement("div");
    pdfContainer.style.position = "absolute";
    pdfContainer.style.left = "-9999px";
    pdfContainer.style.width = "800px";
    pdfContainer.style.padding = "20px";
    pdfContainer.style.backgroundColor = "white";
    pdfContainer.style.color = "black";
    pdfContainer.style.fontFamily = "Arial, sans-serif";

    // Build the PDF content
    pdfContainer.innerHTML = `
    <h1 style="text-align: center; margin-bottom: 30px;">Your Resume Score Report</h1>
    
    <div style="display: flex; justify-content: center; margin-bottom: 20px;">
      <div style="width: 150px; height: 150px; border-radius: 50%; border: 10px solid #0cff52; 
                  display: flex; align-items: center; justify-content: center;">
        <span style="font-size: 2.5rem; font-weight: bold;">${
          userData.overallScore || 0
        }%</span>
      </div>
    </div>
    
    <p style="text-align: center; font-size: 1.2rem; margin-bottom: 30px;">
      Your Resume Score: ${userData.overallScore || 0}/100
    </p>
    
    <p style="text-align: center; margin-bottom: 30px;">
      Here's how your resume performs—and where you can improve.
    </p>
    
    <h2 style="border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px;">
      Breakdown Section:
    </h2>
    
    ${userData.analysisScores
      ?.map(
        (category) => `
      <div style="margin-bottom: 25px;">
        <h3 style="margin-bottom: 5px; color: #333;">${category.category}</h3>
        <div style="height: 25px; background: #f0f0f0; border-radius: 12px; overflow: hidden; position: relative;">
          <div style="height: 100%; width: ${category.score}%; 
                      background-color: ${getCategoryColor(category.category)};
                      border-radius: 12px; display: flex; align-items: center; justify-content: flex-end;
                      padding-right: 10px; color: white; font-weight: bold;">
            ${category.score}%
          </div>
        </div>
      </div>
    `
      )
      .join("")}
  `;

    // Add the container to the document
    document.body.appendChild(pdfContainer);

    try {
      // Convert the container to canvas
      const canvas = await html2canvas(pdfContainer, {
        scale: 2, // Higher quality
        useCORS: true,
      });

      // Create PDF
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add more pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Download the PDF
      pdf.save("resume-score-report.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      // Remove the temporary container
      document.body.removeChild(pdfContainer);
    }
  };

  const handleDownloadPDF = () => {
    generatePDF(user);
  };

  return (
    <div className={styles.scoreContainer}>
      <div className={styles.scoreDetailContainer}>
        <h1>Your Resume Score</h1>
      </div>

      {/* Circle Score */}
      <div className={styles.container}>
        <div className={styles.progressRing}>
          <svg className={styles.circleSvg} viewBox="0 0 100 100">
            <circle
              className={styles.circleBackground}
              cx="50"
              cy="50"
              r={radius}
              strokeWidth="8"
            />
            <circle
              className={styles.circleProgress}
              cx="50"
              cy="50"
              r={radius}
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <span className={styles.scoreValue}>{score}%</span>
        </div>
        <div className={styles.scoreText}>Your Resume Score: {score}/100</div>
      </div>

      <p className={styles.headingP}>
        Here's how your resume performs—and where you can improve.
      </p>

      <h2 className={styles.breakdownHeading}>Breakdown Section:</h2>
      <div className={styles.breakdownSectionContainer}>
        {user.analysisScores?.map((category, index) => (
          <div key={index}>
            <h2>{category.category}</h2>
            <div className={styles.progresscontainer}>
              <div
                className={getFillerClass(category.category)}
                style={{ width: `${category.score}%` }}
              ></div>
              <span className={styles.label}>{category.score}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Extra Features */}
      <div className={styles.extraFeaturesContainer}>
        <div onClick={handleResumeButtonClick}>
          Improve My Resume with Our Experts
        </div>
        <div onClick={handleSendEmail} style={{ cursor: "pointer" }}>
          {sendingEmail ? "Sending..." : "Send Report to My Email"}
        </div>
        <div onClick={handleDownloadPDF} style={{ cursor: "pointer" }}>
          Download PDF Report
        </div>
      </div>

      <div className={styles.resumeCheckerCta}>
        <button
          className={styles.resumeCheckerButton}
          onClick={handleResumeButtonClick}
        >
          Build your High Salary Resume <FaChevronRight />
        </button>
      </div>

      <Faq />
    </div>
  );
};

export default Score;
