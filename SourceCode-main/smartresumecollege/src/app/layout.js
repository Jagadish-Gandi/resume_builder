"use client";
import { AdminProvider } from "./context/AdminContext";
import { usePathname } from "next/navigation";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import "./globals.css";
import { useState } from "react";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const hideHeaderFooterPaths = ["/auth/login"];
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const shouldHideHeaderFooter = hideHeaderFooterPaths.includes(pathname);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <html lang="en">
      <body>
        <AdminProvider>
          {!shouldHideHeaderFooter && (
            <Header sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
          )}
          {!shouldHideHeaderFooter && <Navbar isSidebarOpen={sidebarOpen} />}
          <main
            className="contentWrapper"
            style={{
              marginLeft: !shouldHideHeaderFooter
                ? sidebarOpen
                  ? "300px"
                  : "80px"
                : "0",
              transition: "margin-left 0.3s ease",
            }}
          >
            {children}
          </main>
        </AdminProvider>
      </body>
    </html>
  );
}
