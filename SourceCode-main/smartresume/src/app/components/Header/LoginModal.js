import React, { useState, useEffect, useContext } from "react";
import styles from "./Header.module.css";
import { FiUser } from "react-icons/fi";
import { MdLockOutline } from "react-icons/md";
import { FaGoogle } from "react-icons/fa";
import API_URL from "../../config";
import { UserContext } from "../../context/UserContext";

const LoginModal = ({ isOpen, onClose }) => {
  const { login } = useContext(UserContext);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setFormData({
        identifier: "",
        password: "",
      });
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

    if (!formData.identifier || !formData.password) {
      alert("Please enter both email/phone and password");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`${API_URL}/api/individual/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier: formData.identifier,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      alert("Login successful!");

      login(data.data);

      setTimeout(handleClose, 100);
    } catch (err) {
      alert("Login failed. Please try again.");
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
        <div className={styles.modalContent}>
          <div className={styles.modalHeader}>
            <h2>LOGIN</h2>
            <p>Get professional help with our resume service.</p>
          </div>

          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <FiUser />
              <input
                type="text"
                id="identifier"
                name="identifier"
                placeholder="Email or Phone"
                value={formData.identifier}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <MdLockOutline />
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

            <div className={styles.buttonContainer}>
              <button
                type="submit"
                className={styles.loginButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Logging in..." : "Login Now"}
              </button>
            </div>
          </form>

          <div className={styles.socialLogin}>
            <p>Login with Others</p>
            <button className={styles.googleButton}>
              <FaGoogle /> Login with google
            </button>
          </div>

          <div className={styles.signupPrompt}>
            Don't have an account? <span>Sign up</span>
          </div>
        </div>

        <button className={styles.closeButton} onClick={handleClose}>
          &times;
        </button>
      </div>
    </>
  );
};

export default LoginModal;
