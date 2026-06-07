"use client";
import React, { useState } from "react";
import styles from "./ContactUs.module.css";
import { TfiEmail } from "react-icons/tfi";
import { MdSupportAgent } from "react-icons/md";
import { LiaUserAstronautSolid } from "react-icons/lia";
import { useAdmin } from "../context/AdminContext";
import API_URL from "../config";

const ContactUs = () => {
  const { admin } = useAdmin();

  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const userType = admin?.collegeName ? "College" : "Individual";

  const handleSubmit = async () => {
    if (!description.trim()) {
      alert("Please enter your query.");
      return;
    }

    setLoading(true);

    const postData = {
      userType,
      name: admin?.collegeName || "",
      email: admin?.email || "",
      phone: admin?.phone || "",
      description,
    };

    try {
      const response = await fetch(`${API_URL}/api/support`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit query");
      }

      alert("Query submitted successfully!");
      setDescription("");
    } catch (error) {
      alert("❌ Failed to submit query. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.contactUsContainer}>
      <h2>Have questions, feedback, or need support? We're here to help.</h2>
      <p>
        Whether you're looking to integrate your services, resolve an issue, or
        explore collaboration opportunities, our team is just a message away.
      </p>

      <div className={styles.emailSupportHouseContainer}>
        <div>
          <div>
            <TfiEmail /> Email
          </div>
          <p>
            Vendor Support - <span>Expertreviewsmartresume@gmail.com</span>
          </p>
          <p>
            Partnerships - <span>Expertreviewsmartresume@gmail.com</span>
          </p>
          <p>
            Technical Help - <span>Expertreviewsmartresume@gmail.com</span>
          </p>
        </div>
        <div>
          <div>
            <MdSupportAgent /> Support Hours
          </div>
          <p>
            Monday to Friday - <span>9:00 AM to 6:00 PM (IST)</span>
          </p>
          <p>
            Response Time: <span>Within 24 business hours</span>
          </p>
        </div>
      </div>

      <div className={styles.haveAQueryContainer}>
        <div>
          <LiaUserAstronautSolid /> Have any query..?
        </div>
        <textarea
          placeholder="Enter here"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className={styles.buttonContainer}>
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
        <button
          onClick={() => {
            setDescription("");
          }}
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ContactUs;
