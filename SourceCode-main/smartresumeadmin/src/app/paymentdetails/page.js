"use client";
import React, { useState, useEffect } from "react";
import styles from "../resumereport/ResumeReport.module.css";
import { FiDownload } from "react-icons/fi";
import API_URL from "../config";
import { jsPDF } from "jspdf";

const PaymentDetails = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await fetch(`${API_URL}/api/payment`);
      if (!response.ok) {
        throw new Error("Failed to fetch payments");
      }
      const data = await response.json();
      setPayments(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone No" },
    { key: "email", label: "Email Id" },
    { key: "transactionId", label: "Transaction Id" },
    { key: "paymentStatus", label: "Status" },
    { key: "paymentDate", label: "Date" },
    { key: "downloadInvoice", label: "Invoice" },
  ];

  const statusStyles = {
    completed: {
      backgroundColor: "#00FF1E",
      color: "white",
      padding: "6px",
      borderRadius: "50%",
    },
    pending: {
      backgroundColor: "#FF0000",
      color: "white",
      padding: "6px",
      borderRadius: "50%",
    },
    failed: {
      backgroundColor: "#FFA500",
      color: "white",
      padding: "6px",
      borderRadius: "50%",
    },
  };

  // Format date to "DD MMM YYYY" format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const tableData = payments.map((payment) => {
    const customer = payment.customer || payment.college;

    return {
      name: customer?.name || "N/A",
      phone: customer?.phone || "N/A",
      email: customer?.email || "N/A",
      paymentDate: formatDate(payment.createdAt),
      paymentStatus: payment.paymentStatus,
      id: payment._id || payment.id,
      transactionId: payment.transactionId,
    };
  });

  const handleDownloadInvoice = (paymentId) => {
    const payment = payments.find((p) => (p._id || p.id) === paymentId);
    if (!payment) {
      alert("Payment data not found for invoice.");
      return;
    }

    generateInvoice(payment);
  };

  const generateInvoice = (payment) => {
    const doc = new jsPDF();

    // Header - Company Info
    doc.setFontSize(18);
    doc.text("SMARTRESUME.PRO", 14, 20);

    doc.setFontSize(11);
    doc.text("No. 22, 2nd Floor, Palm Heights,", 14, 28);
    doc.text("6th Cross Rd, Banaswadi,", 14, 33);
    doc.text("Bengaluru, Karnataka 560043", 14, 38);
    doc.text("Email: Expertreviewsmartresume@gmail.com", 14, 43);
    doc.text("Contact: +91 88617 81818", 14, 48);

    // Separator line
    doc.setLineWidth(0.5);
    doc.line(14, 52, 196, 52);

    // Invoice title
    doc.setFontSize(16);
    doc.text(`Invoice`, 14, 60);

    // Customer details
    doc.setFontSize(12);
    const customer = payment.customer || payment.college || {};
    doc.text("Customer Details:", 14, 70);
    doc.setFontSize(11);
    if (customer.name) doc.text(`Name: ${customer.name}`, 14, 78);
    if (customer.email) doc.text(`Email: ${customer.email}`, 14, 84);
    if (customer.phone) doc.text(`Phone: ${customer.phone}`, 14, 90);

    // Payment details
    doc.setFontSize(12);
    let y = 100;
    doc.text(`Transaction ID: ${payment.transactionId}`, 14, y);
    y += 8;
    doc.text(`Plan: ${payment.plan}`, 14, y);
    y += 8;
    doc.text(`Amount: ${payment.amount}`, 14, y);
    y += 8;
    doc.text(
      `Payment Date: ${new Date(payment.createdAt).toLocaleDateString(
        "en-GB"
      )}`,
      14,
      y
    );
    y += 8;
    doc.text(`Payment Status: ${capitalize(payment.paymentStatus)}`, 14, y);

    // Footer note
    doc.setFontSize(10);
    doc.text(
      "Thank you for choosing SMARTRESUME.PRO. For support, contact us at +91 88617 81818",
      14,
      140
    );

    // Save the PDF with Transaction ID as file name
    doc.save(`Invoice_${payment.transactionId}.pdf`);
  };

  const capitalize = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  if (loading) return <div className={styles.loading}>Loading payments...</div>;
  if (error) return <div className={styles.error}>Error: {error}</div>;

  return (
    <div className={styles.studentLogsContainer}>
      <div className={styles.tableWrapper}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData?.map((row, index) => (
              <tr key={index}>
                <td>{row.name}</td>
                <td>{row.phone}</td>
                <td>{row.email}</td>
                <td>{row.transactionId}</td>

                <td className={styles.statusRedGreenDiv}>
                  <div
                    style={
                      statusStyles[row.paymentStatus.toLowerCase()] ||
                      statusStyles.pending
                    }
                  ></div>
                  {row.paymentStatus.charAt(0).toUpperCase() +
                    row.paymentStatus.slice(1)}
                </td>
                <td>{row.paymentDate}</td>
                <td className={styles.downloadResumeBtn}>
                  <button onClick={() => handleDownloadInvoice(row.id)}>
                    Download <FiDownload />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentDetails;
