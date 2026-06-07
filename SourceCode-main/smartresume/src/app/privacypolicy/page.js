"use client";
import React from "react";
import styles from "./PrivacyPolicy.module.css";

const PrivacyPolicy = () => {
  return (
    <div className={styles.page}>
      <h2>Privacy Policy</h2>
      <p>Effective Date: September 4, 2025</p>
      <h3>1. Introduction</h3>
      <p>
        This Privacy Policy explains how smartresume.pro (“we”, “our”, “us”)
        collects, uses, and safeguards your personal information while using our
        website and AI resume services.
      </p>
      <h3>2. Information We Collect</h3>
      <ul>
        <li>Name, email address, and contact number</li>
        <li>Resume data and job-related information submitted for analysis</li>
        <li>Payment information processed securely via Razorpay</li>
        <li>
          Cookies and technical data (IP address, device/browser type, visit
          statistics)
        </li>
      </ul>
      <h3>3. Use of Information</h3>
      <ul>
        <li>Processing orders and delivering resume services</li>
        <li>Improving user experience, communication, and support</li>
        <li>Securing transactions and complying with applicable laws</li>
      </ul>
      <h3>4. Data Sharing</h3>
      <p>
        We do not share personal data with third parties except as required for
        service delivery or regulatory compliance.
      </p>
      <h3>5. Security</h3>
      <p>
        Your data is protected through encryption, secure servers, and access
        control. We continually review our security measures to prevent
        unauthorized access.
      </p>
      <h3>6. Children's Privacy</h3>
      <p>
        Our services are not intended for users under 18 years. We do not
        knowingly collect data from minors.
      </p>
      <h3>7. Your Rights</h3>
      <ul>
        <li>Request access, correction, or deletion of your data</li>
        <li>
          Contact Expertreviewsmartresume@gmail.com or call +91 88617 81818 for
          any privacy concerns
        </li>
      </ul>
      <h3>8. Policy Updates</h3>
      <p>
        This policy may be updated from time to time. Updates will be posted on
        this page, with effective dates clearly marked.
      </p>
      <h3>9. Contact Information</h3>
      <p>
        For any privacy inquiries, reach us at Expertreviewsmartresume@gmail.com
        or +91 88617 81818.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
