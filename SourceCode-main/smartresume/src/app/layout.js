"use client";
import "./globals.css";
import { UserProvider } from "./context/UserContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
        <UserProvider>
          <Header />
          <main className="contentWrapper">{children}</main>
          <Footer />
        </UserProvider>
      </body>
    </html>
  );
}
