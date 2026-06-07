"use client";
import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAdmin } from "../../context/AdminContext";
import {
  MdMenu,
  MdClose,
  MdOutlineDashboard,
  MdOutlineSettings,
} from "react-icons/md";
import styles from "./Header.module.css";
import { RiUserSettingsFill } from "react-icons/ri";
import { FaUsers } from "react-icons/fa";
import { IoLogOutOutline } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa6";
import { MdNoteAdd } from "react-icons/md";
import { MdPayments } from "react-icons/md";
import { BiSolidUserVoice } from "react-icons/bi";
import { FaQuestionCircle, FaFileAlt } from "react-icons/fa";
import { GrBlockQuote } from "react-icons/gr";
import { PiStudentBold } from "react-icons/pi";

export default function Header({ sidebarOpen, toggleSidebar }) {
  const router = useRouter();
  const pathname = usePathname();
  const { admin } = useAdmin();

  const handleNavClick = (route) => {
    router.push(route);
  };

  const handleLogoClick = () => {
    router.push("/dashboard");
  };

  const menuItems = [
    {
      path: "/dashboard",
      icon: <MdOutlineDashboard size={28} />,
      label: "Dashboard",
    },
    {
      path: "/collegelogs",
      icon: <FaGraduationCap size={28} />,
      label: "College Logs",
    },
    {
      path: "/collegestudent",
      icon: <PiStudentBold size={28} />,
      label: "College Student",
    },
    {
      path: "/studentlogs",
      icon: <FaUsers size={28} />,
      label: "Student Logs",
    },
    {
      path: "/adminaccess",
      icon: <RiUserSettingsFill size={28} />,
      label: "Admin Access",
    },
    {
      path: "/plans",
      icon: <MdNoteAdd size={28} />,
      label: "Plan Management",
    },
    {
      path: "/paymentdetails",
      icon: <MdPayments size={28} />,
      label: "Payment Details",
    },
    {
      path: "/resumetemplate",
      icon: <FaFileAlt size={28} />,
      label: "Resume Template",
    },
    {
      path: "/enquiry",
      icon: <BiSolidUserVoice size={28} />,
      label: "Enquiry",
    },
    {
      path: "/testimonial",
      icon: <GrBlockQuote size={28} />,
      label: "Testimonial",
    },

    {
      path: "/faq",
      icon: <FaQuestionCircle size={28} />,
      label: "Faq",
    },
    {
      path: "/settings",
      icon: <MdOutlineSettings size={28} />,
      label: "Settings",
    },
    {
      path: "/logout",
      icon: <IoLogOutOutline size={28} />,
      label: "Logout",
    },
  ];

  useEffect(() => {
    if (!admin) return;

    if (admin.isSuperAdmin || admin.isSuperAdmin === 1) return;

    let accessPaths = [];
    if (typeof admin.adminAccess === "string") {
      if (admin.adminAccess === "ALL") return;
      try {
        accessPaths = JSON.parse(admin.adminAccess);
      } catch {
        accessPaths = [];
      }
    } else if (Array.isArray(admin.adminAccess)) {
      accessPaths = admin.adminAccess;
    }

    if (!accessPaths.includes(pathname) && pathname !== "/logout") {
      router.replace("/dashboard");
    }
  }, [admin, pathname, router]);

  const filteredMenuItems = React.useMemo(() => {
    if (!admin) return [];
    if (admin.isSuperAdmin || admin.isSuperAdmin === 1) return menuItems;

    if (typeof admin.adminAccess === "string") {
      if (admin.adminAccess === "ALL") return menuItems;
      try {
        const accessArray = JSON.parse(admin.adminAccess);
        return menuItems.filter((item) => accessArray.includes(item.path));
      } catch {
        return [];
      }
    }

    if (Array.isArray(admin.adminAccess)) {
      return menuItems.filter((item) => admin.adminAccess.includes(item.path));
    }

    return [];
  }, [admin, menuItems]);

  return (
    <div
      className={`${styles.sidebarContainer} ${
        sidebarOpen ? styles.open : styles.closed
      }`}
    >
      <div className={styles.sidebarHeader}>
        <div className={styles.headerContent}>
          {sidebarOpen && (
            <div className={styles.logo} onClick={handleLogoClick}>
              <img src="/logo.png" alt="logo" />
            </div>
          )}
          <button className={styles.toggleButton} onClick={toggleSidebar}>
            {sidebarOpen ? (
              <MdClose size={24} color="white" />
            ) : (
              <MdMenu size={24} color="white" />
            )}
          </button>
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <ul className={styles.navLinks}>
          {filteredMenuItems.map((item) => (
            <li
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              className={pathname === item.path ? styles.active : ""}
            >
              <span className={styles.menuIcon}>{item.icon}</span>
              {sidebarOpen && (
                <span className={styles.menuLabel}>{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
