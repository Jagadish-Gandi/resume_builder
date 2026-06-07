"use client";
import { useState, useEffect } from "react";
import API_URL from "../config";
import styles from "./Testimonial.module.css";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    contentTitle: "",
    content: "",
    before: "",
    after: "",
    skills: "",
    image: null,
  });
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Fetch testimonials on component mount
  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/testimonial`);
      const data = await response.json();

      if (data.success) {
        setTestimonials(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to fetch testimonials");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("title", formData.title);
      formDataToSend.append("contentTitle", formData.contentTitle);
      formDataToSend.append("content", formData.content);
      formDataToSend.append("before", formData.before);
      formDataToSend.append("after", formData.after);
      formDataToSend.append("skills", formData.skills);

      if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      const response = await fetch(`${API_URL}/api/testimonial`, {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        setFormData({
          name: "",
          title: "",
          contentTitle: "",
          content: "",
          before: "",
          after: "",
          skills: "",
          image: null,
        });
        setShowForm(false);
        fetchTestimonials(); // Refresh the list
        alert("Testimonial added successfully!");
      } else {
        alert(`Error: ${result.message}`);
      }
    } catch (err) {
      alert("Failed to add testimonial");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;

    try {
      const response = await fetch(`${API_URL}/api/testimonial/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        fetchTestimonials(); // Refresh the list
        alert("Testimonial deleted successfully!");
      } else {
        alert(`Error: ${result.message}`);
      }
    } catch (err) {
      alert("Failed to delete testimonial");
    }
  };

  if (loading)
    return <div className={styles.container}>Loading testimonials...</div>;
  if (error) return <div className={styles.container}>Error: {error}</div>;

  return (
    <div className={styles.container}>
      <h1>Testimonials</h1>

      <button
        className={styles.toggleFormButton}
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? "Cancel" : "Add New Testimonial"}
      </button>

      {showForm && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Add New Testimonial</h2>

          <div className={styles.formGroup}>
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="contentTitle">Content Title *</label>
            <input
              type="text"
              id="contentTitle"
              name="contentTitle"
              value={formData.contentTitle}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              required
              rows="4"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="before">Before Check</label>
            <input
              type="text"
              id="before"
              name="before"
              value={formData.before}
              onChange={handleInputChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="after">After Check</label>
            <input
              type="text"
              id="after"
              name="after"
              value={formData.after}
              onChange={handleInputChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="skills">Skills</label>
            <input
              type="text"
              id="skills"
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              placeholder="Comma separated skills"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="image">Image</label>
            <input
              type="file"
              id="image"
              name="image"
              onChange={handleFileChange}
              accept="image/*"
            />
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Add Testimonial"}
          </button>
        </form>
      )}

      <div className={styles.testimonialsGrid}>
        {testimonials.length === 0 ? (
          <p>No testimonials found.</p>
        ) : (
          testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.testimonialCard}>
              {testimonial.image && (
                <div className={styles.imageContainer}>
                  <img
                    src={`${API_URL}${testimonial.image}`}
                    alt={testimonial.name}
                    className={styles.image}
                  />
                </div>
              )}

              <div className={styles.content}>
                <h3>{testimonial.name}</h3>
                <p className={styles.title}>{testimonial.title}</p>

                <h4>{testimonial.contentTitle}</h4>
                <p className={styles.testimonialContent}>
                  {testimonial.content}
                </p>

                {(testimonial.beforeCheck || testimonial.afterCheck) && (
                  <div className={styles.checklist}>
                    {testimonial.beforeCheck && (
                      <p className={styles.beforeCheck}>
                        Before: {testimonial.beforeCheck}
                      </p>
                    )}
                    {testimonial.afterCheck && (
                      <p className={styles.afterCheck}>
                        After: {testimonial.afterCheck}
                      </p>
                    )}
                  </div>
                )}

                {testimonial.skills && (
                  <div className={styles.skills}>
                    <strong>Skills:</strong> {testimonial.skills}
                  </div>
                )}

                <button
                  className={styles.deleteButton}
                  onClick={() => handleDelete(testimonial.id)}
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
}
