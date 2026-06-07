// "use client";
// import { redirect } from "next/navigation";
// import { useEffect } from "react";

// export default function Home() {
//   const storedId = localStorage.getItem("srpcollegeid");

//   useEffect(() => {
//     if (!storedId) {
//       redirect("/auth/login");
//     } else {
//       redirect("/dashboard");
//     }
//   }, [storedId]);

//   return null;
// }

"use client";

import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const [storedId, setStoredId] = useState(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // This code only runs on the client side
    const id = localStorage.getItem("srpcollegeid");
    setStoredId(id);
    setIsChecking(false);
  }, []);

  useEffect(() => {
    if (!isChecking) {
      if (storedId) {
        redirect("/dashboard");
      } else {
        redirect("/auth/login");
      }
    }
  }, [storedId, isChecking]);

  // Show a loading state while checking authentication
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "2rem",
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "4px solid #e0e0e0",
            borderTop: "4px solid #0070f3",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 1rem",
          }}
        ></div>
        <p style={{ margin: 0, color: "#666" }}>
          Checking authentication status...
        </p>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
