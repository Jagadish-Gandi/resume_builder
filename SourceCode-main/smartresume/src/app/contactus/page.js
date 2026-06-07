"use client";
import React, { useRef, useEffect, useState } from "react";
import styles from "./Contactus.module.css";
import Faq from "../components/Faq/Faq";
import { FaChevronRight } from "react-icons/fa";
import API_URL from "../config";
import { useRouter } from "next/navigation";

const Contactus = () => {
  const router = useRouter();
  const resumeRef = useRef(null);
  const robotRef = useRef(null);

  const handleResumeButtonClick = () => {
    router.push("/plans");
  };

  const [robotVisible, setRobotVisible] = useState(false);
  const [animate, setAnimate] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (robotRef.current) {
        const robotTop = robotRef.current.getBoundingClientRect().top;
        if (robotTop < window.innerHeight - 100 && !robotVisible) {
          setRobotVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (resumeRef.current) {
      observer.observe(resumeRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/support`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userType: "Individual",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          description: formData.description,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit");

      alert("Your request has been submitted successfully!");
      setFormData({ name: "", email: "", phone: "", description: "" });
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.contactUsContainer}>
      <div ref={resumeRef} className={styles.whyChooseUsContainer}>
        <h1 className={animate ? styles.animatedTitle : ""}>Get In Touch</h1>
        <h2 className={animate ? styles.animatedSubtitle : ""}>
          Does your resume need to be improved? Contact us to Get professional
          help with our resume service.
        </h2>
      </div>

      <div className={styles.contactFormContainer}>
        <div
          ref={robotRef}
          className={`${styles.contactFormContainerLeft} ${
            robotVisible ? styles.slideInLefts : ""
          }`}
        >
          <img src="/robot2.png" alt="robot" />
        </div>
        <div
          ref={robotRef}
          className={`${styles.contactFormContainerRight} ${
            robotVisible ? styles.slideInRights : ""
          }`}
        >
          <h2>
            Ready to elevate and Optimize your resume to get more interviews
          </h2>
          <p>
            Our team is here to provide tailored, hands-on support. Get in touch
            today and discover how we can help transform your strategy with
            smarter data and optimize your resume for any job, highlighting the
            key experience and skills recruiters need to see.
          </p>
          <form className={styles.formContainer} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <textarea
              name="description"
              placeholder="Message"
              value={formData.description}
              onChange={handleChange}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send"}
            </button>
          </form>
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

export default Contactus;
