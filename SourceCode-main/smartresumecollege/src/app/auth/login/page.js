"use client";
import React, { useState } from "react";
import styles from "./Login.module.css";
import { FiUser } from "react-icons/fi";
import { MdOutlineLock } from "react-icons/md";
import { useRouter } from "next/navigation";
import { useAdmin } from "../../context/AdminContext";
import API_URL from "../../config";

const Login = () => {
  const router = useRouter();
  const { login } = useAdmin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!agreeTerms) {
      alert("You must agree to the Terms and Privacy Policies");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/college/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (
          data.message &&
          data.message.toLowerCase().includes("not verified")
        ) {
          alert(data.message);
        } else {
          alert(data.message);
        }
        setLoading(false);
        return;
      }

      login(data.college);

      router.push("/dashboard");
    } catch (err) {
      console.error("Server error. Please try again later.");
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginMain}>
        <h1>LOGIN</h1>
        <p>Get professional help with our resume service.</p>

        <form onSubmit={handleLogin} className={styles.formMain}>
          <div className={styles.formInputDiv}>
            <FiUser />
            <input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.formInputDiv}>
            <MdOutlineLock />
            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className={styles.checkboxDiv}>
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={() => setAgreeTerms(!agreeTerms)}
              id="termsCheck"
            />
            <label htmlFor="termsCheck">
              I agree to all the Terms and Privacy Policies
            </label>
          </div>

          <div className={styles.loginBtn}>
            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "LOGIN"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
