"use client";
import React, { useState, useEffect } from "react";
import styles from "./Plans.module.css";
import API_URL from "../config";

const Plans = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [formData, setFormData] = useState({
    planName: "",
    planType: "individual",
    amount: "",
    noOfResumes: "",
    features: "",
  });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const res = await fetch(`${API_URL}/api/subscription`);
      if (!res.ok) throw new Error("Failed to fetch subscriptions");
      const data = await res.json();
      setSubscriptions(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const featuresArray = formData.features
      .split(",")
      .map((f) => f.trim())
      .filter((f) => f);

    const payload = {
      planName: formData.planName,
      planType: formData.planType,
      amount: parseFloat(formData.amount),
      noOfResumes: parseInt(formData.noOfResumes, 10),
      features: featuresArray,
    };

    try {
      let url = `${API_URL}/api/subscription`;
      let method = "POST";

      if (editingId) {
        url += `/${editingId}`;
        method = "PATCH";
      }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to save subscription");
      }

      setFormData({
        planName: "",
        planType: "individual",
        amount: "",
        noOfResumes: "",
        features: "",
      });
      alert(`Plan ${editingId ? "updated" : "added"} successfully!`);
      setShowForm(false);
      setEditingId(null);
      fetchSubscriptions();
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (sub) => {
    setEditingId(sub.id);
    setFormData({
      planName: sub.planName,
      planType: sub.planType,
      amount: sub.amount.toString(),
      noOfResumes: sub.noOfResumes.toString(),
      features: sub.features.join(", "),
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this plan?")) {
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/subscription/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete subscription");
      }

      alert("Plan deleted successfully!");
      fetchSubscriptions();
    } catch (err) {
      console.error(err.message);
      alert("Failed to delete plan");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      planName: "",
      planType: "individual",
      amount: "",
      noOfResumes: "",
      features: "",
    });
    setShowForm(false);
  };

  return (
    <div className={styles.container}>
      <button
        className={styles.toggleFormButton}
        onClick={() => {
          if (showForm) cancelEdit();
          else setShowForm(true);
        }}
      >
        {showForm ? "Cancel" : "Add New Plan"}
      </button>

      {showForm && (
        <div className={styles.formContainer}>
          <h2>
            {editingId ? "Edit Subscription Plan" : "Add New Subscription Plan"}
          </h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="planName">Plan Name</label>
              <input
                type="text"
                id="planName"
                name="planName"
                placeholder="e.g., Premium Plan"
                value={formData.planName}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="planType">Plan Type</label>
              <select
                id="planType"
                name="planType"
                value={formData.planType}
                onChange={handleChange}
                required
              >
                <option value="individual">Individual</option>
                <option value="college">College</option>
              </select>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="amount">Amount (₹)</label>
                <input
                  type="number"
                  id="amount"
                  step="0.01"
                  name="amount"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  min="0"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="noOfResumes">Number of Resumes</label>
                <input
                  type="number"
                  id="noOfResumes"
                  name="noOfResumes"
                  placeholder="e.g., 5"
                  value={formData.noOfResumes}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="features">Features (comma separated)</label>
              <input
                type="text"
                id="features"
                name="features"
                placeholder="e.g., AI Analysis, PDF Export, Custom Templates"
                value={formData.features}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={styles.submitButton}
            >
              {loading
                ? editingId
                  ? "Updating Plan..."
                  : "Adding Plan..."
                : editingId
                ? "Update Plan"
                : "Add Plan"}
            </button>
          </form>
        </div>
      )}

      <div className={styles.plansContainer}>
        <h2>Available Plans</h2>
        {subscriptions.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>No subscription plans found</h3>
            <p>Click "Add New Plan" to create your first subscription plan.</p>
          </div>
        ) : (
          <div className={styles.cards}>
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className={`${styles.card} ${styles[sub.planType]}`}
              >
                <div className={styles.cardHeader}>
                  <h3>{sub.planName}</h3>
                  <span className={styles.planTypeBadge}>{sub.planType}</span>
                </div>
                <div className={styles.price}>
                  ₹{sub.amount}
                  <span className={styles.priceTerm}>/month</span>
                </div>
                <div className={styles.resumeLimit}>
                  <strong>{sub.noOfResumes}</strong> resumes included
                </div>
                <div className={styles.features}>
                  <h4>Features</h4>
                  <ul>
                    {sub.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>

                {/* Edit and Delete Buttons */}
                <div className={styles.actionButtons}>
                  <button
                    className={styles.editButton}
                    onClick={() => handleEdit(sub)}
                  >
                    Edit
                  </button>
                  <button
                    className={styles.deleteButton}
                    onClick={() => handleDelete(sub.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Plans;
