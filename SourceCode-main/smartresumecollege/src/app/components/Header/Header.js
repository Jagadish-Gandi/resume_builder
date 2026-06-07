"use client";
import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAdmin } from "../../context/AdminContext";
import {
  MdMenu,
  MdClose,
  MdOutlineDashboard,
  MdOutlineSettings,
} from "react-icons/md";
import styles from "./Header.module.css";
import { BiSupport } from "react-icons/bi";
import { FiDownload } from "react-icons/fi";
import { TbCloudUpload } from "react-icons/tb";
import { IoLogOutOutline } from "react-icons/io5";
import API_URL from "@/app/config";
import { FaSchool } from "react-icons/fa6";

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
      path: "/uploadresume",
      icon: <TbCloudUpload size={28} />,
      label: "Upload Resume",
    },
    {
      path: "/downloadresume",
      icon: <FiDownload size={28} />,
      label: "Download",
    },
    {
      path: "/contactus",
      icon: <BiSupport size={28} />,
      label: "Support",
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
              {admin?.profileImage ? (
                <img src={`${API_URL}${admin.profileImage}`} alt="logo" />
              ) : (
                <div className={styles.placeholder}>
                  <FaSchool size={100} color="#888" />
                  <button
                    className={styles.addImageButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push("/settings");
                    }}
                  >
                    Add College Image
                  </button>
                </div>
              )}
            </div>
          )}
          <button className={styles.toggleButton} onClick={toggleSidebar}>
            {sidebarOpen ? (
              <MdClose size={24} color="black" />
            ) : (
              <MdMenu size={24} color="black" />
            )}
          </button>
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <ul className={styles.navLinks}>
          {menuItems.map((item) => (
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
