"use client";
import React, { useState, useEffect } from "react";
import styles from "./Faq.module.css";
import API_URL from "../config";

const Faq = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: "",
  });

  const fetchFaqs = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/faq`);
      const data = await response.json();
      if (data.success) {
        setFaqs(data.data);
      }
    } catch (error) {
      alert("Failed to fetch FAQs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewFaq((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newFaq.question || !newFaq.answer) {
      alert("Both question and answer are required");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/faq`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newFaq),
      });

      const data = await response.json();

      if (data.success) {
        alert("FAQ added successfully");
        setNewFaq({ question: "", answer: "" });
        fetchFaqs();
      } else {
        alert(data.message || "Operation failed");
      }
    } catch (error) {
      alert("Error processing request");
    } finally {
      setLoading(false);
    }
  };

  // Delete FAQ
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/faq/${id}`, {
          method: "DELETE",
        });

        const data = await response.json();

        if (data.success) {
          alert("FAQ deleted successfully");
          fetchFaqs();
        } else {
          alert(data.message || "Delete failed");
        }
      } catch (error) {
        alert("Error deleting FAQ");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <h2>Add New FAQ</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="question">Question</label>
            <input
              type="text"
              id="question"
              name="question"
              value={newFaq.question}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="answer">Answer</label>
            <textarea
              id="answer"
              name="answer"
              value={newFaq.answer}
              onChange={handleInputChange}
              required
              rows={4}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            Add FAQ
          </button>
        </form>
      </div>

      <div className={styles.faqList}>
        {loading && !faqs.length ? (
          <p>Loading FAQs...</p>
        ) : faqs.length === 0 ? (
          <p>No FAQs available</p>
        ) : (
          faqs.map((faq) => (
            <div key={faq.id} className={styles.faqItem}>
              <div className={styles.faqContent}>
                <h3 className={styles.question}>{faq.question}</h3>
                <p className={styles.answer}>{faq.answer}</p>
              </div>
              <div className={styles.faqActions}>
                <button
                  onClick={() => handleDelete(faq.id)}
                  className={styles.deleteButton}
                  disabled={loading}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Faq;
