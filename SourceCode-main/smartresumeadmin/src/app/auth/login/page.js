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
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        // Show backend error message if available
        if (result.message) {
          alert(result.message);
        } else {
          alert("Login failed");
        }
        setLoading(false);
        return;
      }

      login(result.data);
      router.push("/dashboard");
    } catch (err) {
      alert("Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginMain}>
        <img src="/logo.png" alt="logo" />
        <h1>LOGIN</h1>
        <p>Get professional help with our resume service.</p>
        <div className={styles.formInputDiv}>
          <FiUser />
          <input
            placeholder="Email"
            type="text"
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
          <input type="checkbox" /> I agree to all the Terms and Privacy
          Policies
        </div>
        <div className={styles.loginBtn}>
          <button onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "LOGIN"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
