import React from "react";
import styles from "./Navbar.module.css";
import { TbSearch } from "react-icons/tb";
import { IoNotifications } from "react-icons/io5";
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
        return `WELCOME BACK, ${admin?.name}`;
      case "/uploadresume":
        return "Upload Resume";
      case "/downloadresume":
        return "Download Resume";
      case "/contactus":
        return "Support";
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
        <div onClick={() => router.push("/settings")}>
          <FaUserCircle />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
