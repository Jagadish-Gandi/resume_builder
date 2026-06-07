import React from "react";
import styles from "./Navbar.module.css";
import { MdSettings } from "react-icons/md";
import { IoLogOut } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
import { useAdmin } from "../../context/AdminContext";

const Navbar = ({ isSidebarOpen }) => {
  const { admin, logout } = useAdmin();
  const pathname = usePathname();
  const router = useRouter();

  const getHeadingText = () => {
    switch (pathname) {
      case "/dashboard":
        return `WELCOME BACK, ${admin?.firstName}`;
      case "/collegelogs":
        return "College Logs";
      case "/collegestudent":
        return "College Students";
      case "/studentlogs":
        return "Student Logs";
      case "/adminaccess":
        return "Admin Acess";
      case "/plans":
        return "Plan Management";
      case "/paymentdetails":
        return "Payment Details";
      case "/enquiry":
        return "Enquiry";
      case "/faq":
        return "FAQ";
      case "/testimonial":
        return "Testimonial";
      case "/resumetemplate":
        return "Resume Template";
      case "/settings":
        return "Settings";
      case "/logout":
        return "Logout";
    }
  };

  return (
    <div
      style={{ paddingLeft: isSidebarOpen ? "325px" : "100px" }}
      className={styles.navbarContainer}
    >
      <div>
        <h1>{getHeadingText()}</h1>
      </div>
      <div className={styles.navbarRight}>
        <div onClick={() => router.push("/settings")}>
          <MdSettings />
        </div>
        <div onClick={() => logout()}>
          <IoLogOut />
        </div>
        <div
          className={styles.profileDiv}
          onClick={() => router.push("/settings")}
        >
          {admin?.firstName} <FaUserCircle />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
