"use client";
import React, { useEffect } from "react";
import styles from "./Logout.module.css";
import { useAdmin } from "../context/AdminContext";

const Logout = () => {
  const { logout } = useAdmin();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className={styles.logoutContainer}>
      <div className={styles.logoutPopup}>
        <h1>Logout</h1>
        <p>Are you sure you want to logout?</p>
        <div>
          <button>Cancel</button>
          <button onClick={() => logout()}>Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Logout;
