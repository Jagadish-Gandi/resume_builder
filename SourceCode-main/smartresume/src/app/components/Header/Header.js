"use client";
import React, { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";
import { useRouter } from "next/navigation";
import { UserContext } from "../../context/UserContext";
import { FiUser } from "react-icons/fi";

const Header = () => {
  const { user, logout } = useContext(UserContext);
  const router = useRouter();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {pathname === "/" && (
        <div className={styles.circleContainer}>
          <div>
            <div></div>
          </div>
        </div>
      )}
      <header className={styles.header}>
        <div className={styles.header__logo}>
          <Link href="/" onClick={closeMobileMenu}>
            <img src="/logo.png" alt="logo" />
          </Link>
        </div>

        <nav className={styles.header__nav}>
          <Link href="/" className={styles.header__link}>
            Home
          </Link>
          <Link href="/aboutus" className={styles.header__link}>
            About Us
          </Link>
          <Link href="/contactus" className={styles.header__link}>
            Contact Us
          </Link>
          <Link href="/howto" className={styles.header__link}>
            How To
          </Link>
          <Link
  href="https://medium.com/@expertreviewsmartresume"
  target="_blank"
  rel="noopener noreferrer"
  className={styles.header__link}
>
  Blogs
</Link>
        </nav>

        <div className={styles.header__auth}>
          {user ? (
            <div className={styles.userProfile}>
              <button
                className={styles.header__btn}
                onClick={() => router.push("/profile")}
              >
                <FiUser size={20} /> {user.firstName}
              </button>

              <button className={styles.header__btn} onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <button
                className={styles.header__btn}
                onClick={() => setIsLoginOpen(true)}
              >
                Login
              </button>
              <button
                className={styles.header__btn}
                onClick={() => setIsSignupOpen(true)}
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        <div
          className={`${styles.hamburger} ${
            isMobileMenuOpen ? styles.active : ""
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className={styles.hamburger__line}></span>
          <span className={styles.hamburger__line}></span>
          <span className={styles.hamburger__line}></span>
        </div>

        <div
          className={`${styles.mobileOverlay} ${
            isMobileMenuOpen ? styles.active : ""
          }`}
          onClick={closeMobileMenu}
        />

        <div
          className={`${styles.mobileSidebar} ${
            isMobileMenuOpen ? styles.active : ""
          }`}
        >
          <nav className={styles.mobileNav}>
            <Link
              href="/"
              className={styles.header__link}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
            <Link
              href="/aboutus"
              className={styles.header__link}
              onClick={closeMobileMenu}
            >
              About Us
            </Link>
            <Link
              href="/contactus"
              className={styles.header__link}
              onClick={closeMobileMenu}
            >
              Contact Us
            </Link>
            <Link
              href="/howto"
              className={styles.header__link}
              onClick={closeMobileMenu}
            >
              How To
            </Link>
            <Link
  href="https://medium.com/@expertreviewsmartresume"
  target="_blank"
  rel="noopener noreferrer"
  className={styles.header__link}
  onClick={closeMobileMenu}
>
  Blogs
</Link>
          </nav>

          <div className={styles.mobileAuth}>
            {user ? (
              <div className={styles.mobileUserProfile}>
                <button
                  className={styles.header__btn}
                  onClick={() => {
                    router.push("/profile");
                    closeMobileMenu();
                  }}
                >
                  <FiUser /> {user.firstName}
                </button>
                <button
                  className={styles.header__btn}
                  onClick={() => {
                    logout();
                    closeMobileMenu();
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  className={styles.header__btn}
                  onClick={() => {
                    setIsLoginOpen(true);
                    closeMobileMenu();
                  }}
                >
                  Login
                </button>
                <button
                  className={styles.header__btn}
                  onClick={() => {
                    setIsSignupOpen(true);
                    closeMobileMenu();
                  }}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <SignupModal
        isOpen={isSignupOpen}
        onClose={() => setIsSignupOpen(false)}
      />
    </>
  );
};

export default Header;
