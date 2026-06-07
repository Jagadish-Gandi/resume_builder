"use client";
import React, { useState, useEffect } from "react";
import styles from "../resumereport/ResumeReport.module.css";
import { LuEye, LuTrash2 } from "react-icons/lu";
import { FiEdit } from "react-icons/fi";
import API_URL from "../config";

const Enquiry = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    fetchEnquiries();
  }, []);

  const columns = [
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone No" },
    { key: "email", label: "Email Id" },
    { key: "enquiryDate", label: "Enquiry Date" },
    { key: "enquiryStatus", label: "Enquiry Status" },
    { key: "actions", label: "Actions" },
  ];

  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [userTypeFilter, setUserTypeFilter] = useState("all");
  const [editStatusId, setEditStatusId] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  const fetchEnquiries = async () => {
    try {
      const res = await fetch(`${API_URL}/api/support`);
      if (!res.ok) throw new Error("Failed to fetch enquiries");
      const data = await res.json();
      setTableData(data.data);
      setFilteredData(data.data);
    } catch (err) {
      console.error("Error fetching enquiries:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewEnquiry = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setShowModal(true);
  };

  const handleFilterChange = (type) => {
    setUserTypeFilter(type);
    if (type === "all") {
      setFilteredData(tableData);
    } else {
      const filtered = tableData.filter((item) => item.userType === type);
      setFilteredData(filtered);
    }
  };

  const handleStatusUpdate = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/support/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      fetchEnquiries(); // Refresh the data
      setEditStatusId(null);
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this enquiry?")) return;

    try {
      const res = await fetch(`${API_URL}/api/support/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete enquiry");

      fetchEnquiries(); // Refresh the data
    } catch (err) {
      console.error("Error deleting enquiry:", err);
    }
  };

  const statusStyles = {
    Solved: {
      backgroundColor: "#00FF1E",
      color: "white",
      padding: "6px",
      borderRadius: "50%",
    },
    Pending: {
      backgroundColor: "#FF0000",
      color: "white",
      padding: "6px",
      borderRadius: "50%",
    },
  };

  return (
    <div className={styles.studentLogsContainer}>
      {/* Filter Toggle */}
      <div className={styles.filterToggle}>
        <button
          className={`${styles.toggleButton} ${
            userTypeFilter === "all" ? styles.active : ""
          }`}
          onClick={() => handleFilterChange("all")}
        >
          All
        </button>
        <button
          className={`${styles.toggleButton} ${
            userTypeFilter === "Individual" ? styles.active : ""
          }`}
          onClick={() => handleFilterChange("Individual")}
        >
          Individual
        </button>
        <button
          className={`${styles.toggleButton} ${
            userTypeFilter === "College" ? styles.active : ""
          }`}
          onClick={() => handleFilterChange("College")}
        >
          College
        </button>
      </div>

      <div className={styles.tableWrapper}>
        {loading ? (
          <p>Loading enquiries...</p>
        ) : (
          <table className={styles.dataTable}>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.key}>{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredData?.map((row, index) => (
                <tr key={index}>
                  <td>{row.name}</td>
                  <td>{row.phone}</td>
                  <td>{row.email}</td>
                  <td>{new Date(row.createdAt).toLocaleDateString()}</td>
                  <td className={styles.statusCell}>
                    {editStatusId === row.id ? (
                      <div className={styles.statusEditContainer}>
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value)}
                          className={styles.statusDropdown}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Solved">Solved</option>
                        </select>
                        <button
                          onClick={() => handleStatusUpdate(row.id)}
                          className={styles.statusSaveButton}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditStatusId(null)}
                          className={styles.statusCancelButton}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className={styles.statusDisplayContainer}>
                        <div
                          style={statusStyles[row.status]}
                          className={styles.statusIndicator}
                        ></div>
                        <span>{row.status}</span>
                        <button
                          onClick={() => {
                            setEditStatusId(row.id);
                            setNewStatus(row.status);
                          }}
                          className={styles.statusEditButton}
                        >
                          <FiEdit />
                        </button>
                      </div>
                    )}
                  </td>
                  <td className={styles.actionsCell}>
                    <button
                      onClick={() => handleViewEnquiry(row)}
                      className={styles.viewButton}
                    >
                      <LuEye />
                    </button>
                    <button
                      onClick={() => handleDelete(row.id)}
                      className={styles.deleteButton}
                    >
                      <LuTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && selectedEnquiry && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <button
              className={styles.closeButton}
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <h2>Enquiry</h2>
            <div className={styles.modalBody}>
              <p className={styles.descriptionText}>
                {selectedEnquiry.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Enquiry;
