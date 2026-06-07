"use client";
import React from "react";
import styles from "../privacypolicy/PrivacyPolicy.module.css";

const RefundPolicy = () => {
  return (
    <div className={styles.page}>
      <h2>Refund and Return Policy</h2>
      <p>Effective Date: September 4, 2025</p>
      <h3>1. Digital Product Notice</h3>
      <p>
        Our services and products are digital and are delivered instantly upon
        purchase. Returns of digital goods are not supported, unless explicitly
        stated otherwise.
      </p>
      <h3>2. Refund Eligibility</h3>
      <ul>
        <li>
          Refunds can be requested within 24 hours of purchase if you are
          unsatisfied and have not downloaded the final resume or extensively
          used paid features.
        </li>
        <li>
          Refunds will not be granted for user error, misuse, or violation of
          terms.
        </li>
        <li>
          Once a completed resume is downloaded or services are fully rendered,
          refund eligibility may lapse.
        </li>
      </ul>
      <h3>3. Refund Process</h3>
      <ol>
        <li>
          Submit your refund request at Expertreviewsmartresume@gmail.com or
          call +91 88617 81818 with account details and your reason.
        </li>
        <li>
          If eligible, refunds will be processed to the original payment method
          within 4–5 business days.
        </li>
        <li>
          If unable to refund to the original method, we will work with you to
          find an alternative.
        </li>
      </ol>
      <h3>4. Customer Support</h3>
      <p>
        Our team is dedicated to your satisfaction and aims to resolve any
        issues promptly. Contact us for refund, return, and service issues at
        any time.
      </p>
    </div>
  );
};

export default RefundPolicy;
