"use client";
import React, { useState, useEffect } from "react";
import styles from "../../home/Home.module.css";
import { IoIosArrowDown } from "react-icons/io";
import API_URL from "../../config";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await fetch(`${API_URL}/api/faq`);
        const data = await response.json();

        if (data.success) {
          setFaqData(data.data);
        } else {
          console.err(data.message || "Failed to fetch FAQs");
        }
      } catch (err) {
        console.err(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (loading) {
    return (
      <div className={styles.faqContainer}>
        <h1>FAQ</h1>
        <h2>"Frequently Asked Questions"</h2>
        <p>Loading FAQs...</p>
      </div>
    );
  }

  return (
    <div className={styles.faqContainer}>
      <h1>FAQ</h1>
      <h2>"Frequently Asked Questions"</h2>
      <div className={styles.faqContainerOptions}>
        {faqData.length > 0 ? (
          faqData.map((faq, index) => (
            <div className={styles.faqs} key={faq._id || index}>
              <div
                className={styles.faqsTitle}
                onClick={() => toggleFAQ(index)}
              >
                <p>{faq.question}</p>
                <IoIosArrowDown
                  className={`${styles.arrow} ${
                    activeIndex === index ? styles.rotated : ""
                  }`}
                />
              </div>
              <div
                className={`${styles.faqContent} ${
                  activeIndex === index ? styles.active : ""
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))
        ) : (
          <p>No FAQs available</p>
        )}
      </div>
    </div>
  );
};

export default Faq;
