import React, { useState, useEffect } from "react";
import styles from "./Header.module.css";
import { FiUser } from "react-icons/fi";
import { MdLockOutline, MdEmail, MdPhone, MdCheckBox } from "react-icons/md";
import { FaGoogle } from "react-icons/fa";
import API_URL from "../../config";

const SignupModal = ({ isOpen, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
      setAgreeTerms(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreeTerms) {
      alert("You must agree to the terms and privacy policies");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`${API_URL}/api/individual`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      alert("Registration successful!");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
      setAgreeTerms(false);
    } catch (err) {
      alert("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen && !isVisible) return null;

  return (
    <>
      <div
        className={`${styles.backdrop} ${
          isVisible ? styles.backdropVisible : ""
        }`}
        onClick={handleClose}
      />

      <div className={`${styles.modal} ${isVisible ? styles.modalOpen : ""}`}>
        <div className={styles.signupmodalContent}>
          <div className={styles.modalHeader}>
            <h2>SIGN UP</h2>
            <p>Get professional help with our resume service.</p>
          </div>

          <form className={styles.signupForm} onSubmit={handleSubmit}>
            <div className={styles.nameFields}>
              <div className={styles.formGroup}>
                <FiUser className={styles.inputIcon} />
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <FiUser className={styles.inputIcon} />
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className={styles.nameFields}>
              <div className={styles.formGroup}>
                <MdEmail className={styles.inputIcon} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email ID"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <MdPhone className={styles.inputIcon} />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Phone no"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className={styles.nameFields}>
              <div className={styles.formGroup}>
                <MdLockOutline className={styles.inputIcon} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <MdLockOutline className={styles.inputIcon} />
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className={styles.termsContainer}>
              <label className={styles.termsCheckbox}>
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={() => setAgreeTerms(!agreeTerms)}
                  required
                />
                I agree to all the Terms and Privacy Policies
              </label>
            </div>

            <div className={styles.buttonContainer}>
              <button
                type="submit"
                className={styles.signupButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </button>
            </div>
          </form>

          <div className={styles.loginPrompt}>
            Already have an account? <span>Login</span>
          </div>

          <div className={styles.socialSignup}>
            <p>Or Sign up with</p>
            <button className={styles.googleButton}>
              <FaGoogle /> Login with google
            </button>
          </div>
        </div>

        <button className={styles.closeButton} onClick={handleClose}>
          &times;
        </button>
      </div>
    </>
  );
};

export default SignupModal;
