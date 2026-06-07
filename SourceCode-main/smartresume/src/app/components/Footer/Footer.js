"use client";
import React from "react";
import styles from "./Footer.module.css";
import { FaInstagram } from "react-icons/fa6";
import { useRouter } from "next/navigation";

const Footer = () => {
  const router = useRouter();

  return (
    <div className={styles.footerContainer}>
      <div className={styles.footerContent}>
        <div className={styles.footerDivLeft}>
          <img src="logo.png" alt="logo" />
          <p>
            Our AI evaluates your resume using real-world ATS algorithms used by
            top companies.
          </p>
        </div>
        <div className={styles.footerDivMiddle}>
          <h3>Quick Links</h3>
          <ul>
            <li onClick={() => router.push("/aboutus")}>About us</li>
            <li onClick={() => router.push("/contactus")}>Contact us</li>
            <li onClick={() => router.push("/howto")}>How to</li>
            <li onClick={() => window.open("https://medium.com/@expertreviewsmartresume", "_blank")}>
  Blogs
</li>
          </ul>
        </div>
        <div className={styles.footerDivMiddle}>
          <h3>Follow Us</h3>
          <ul>
            <li>
              <a
                href="https://www.instagram.com/smartresume.pro?igsh=MW01a3dnd29yeXB2eg=="
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.footerDivRight}>
          <h3>
            Subscribe to stay tuned for new web design and latest updates. Let's
            do it!
          </h3>
          <div>
            <input type="text" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
          <h3>Need Help? Email us</h3>
          <p>Expertreviewsmartresume@gmail.com</p>
          <h3>Call us</h3>
          <p>+91 88617 81818</p>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>© 2025 SmartResume.Pro</p>
        <div className={styles.footerLinks}>
          <p onClick={() => router.push("/privacypolicy")}>Privacy Policy</p>
          <p onClick={() => router.push("/refundpolicy")}>Refund & Return</p>
          <p onClick={() => router.push("/termsconditions")}>
            Terms & Conditions
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
