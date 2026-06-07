"use client";
import React, { useState, useEffect, useMemo } from "react";
import styles from "./AdminAccess.module.css";
import API_URL from "../config";

const AdminAccess = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [admins, setAdmins] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const [searchTerm, setSearchTerm] = useState("");

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editAdmin, setEditAdmin] = useState(null);
  const [newAssignedCollege, setNewAssignedCollege] = useState("");
  const [newStatus, setNewStatus] = useState("");

  // Fetch admins
  const fetchAdmins = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/admin`);
      if (!res.ok) throw new Error("Failed to fetch admins");
      const data = await res.json();
      setAdmins(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch colleges
  const fetchColleges = async () => {
    try {
      const res = await fetch(`${API_URL}/api/college`);
      const data = await res.json();
      setColleges(data.data || []);
    } catch (err) {
      console.error("Failed to fetch colleges:", err);
    }
  };

  useEffect(() => {
    fetchAdmins();
    fetchColleges();
  }, []);

  // Merge assignedCollege ID to full college object
  const adminsWithCollegeDetails = useMemo(() => {
    if (!admins || !colleges) return [];
    return admins.map((admin) => {
      const assignedCollegeObj = colleges.find(
        (college) => college.id === admin.assignedCollege
      );
      return {
        ...admin,
        assignedCollege: assignedCollegeObj || null,
      };
    });
  }, [admins, colleges]);

  // Date formatter
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Filter admins by search
  const filteredAdmins = useMemo(() => {
    if (!searchTerm.trim()) return adminsWithCollegeDetails;
    return adminsWithCollegeDetails.filter((adm) => {
      const fullName = `${adm.firstName} ${adm.lastName}`.toLowerCase();
      return (
        fullName.includes(searchTerm.toLowerCase()) ||
        (adm.email &&
          adm.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (adm.assignedCollege &&
          String(adm.assignedCollege.collegeName)
            .toLowerCase()
            .includes(searchTerm.toLowerCase()))
      );
    });
  }, [adminsWithCollegeDetails, searchTerm]);

  // Pagination slice
  const totalPages = Math.ceil(filteredAdmins.length / pageSize);
  const currentAdmins = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAdmins.slice(start, start + pageSize);
  }, [filteredAdmins, currentPage]);

  // Open modal & prefill fields
  const openEditModal = (admin) => {
    setEditAdmin(admin);
    setNewAssignedCollege(admin.assignedCollege?.id?.toString() || "");
    setNewStatus(admin.status || "active");
    setEditModalOpen(true);
  };

  // Close modal and reset fields
  const closeEditModal = () => {
    setEditModalOpen(false);
    setEditAdmin(null);
    setNewAssignedCollege("");
    setNewStatus("");
  };

  // API calls for patch updates
  const updateAssignedCollege = async (adminId, assignedCollegeId) => {
    const res = await fetch(`${API_URL}/api/admin/${adminId}/assignedcollege`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assignedCollege: assignedCollegeId || null }),
    });
    if (!res.ok) throw new Error("Failed to update assigned college");
    return await res.json();
  };

  const updateStatus = async (adminId, status) => {
    const res = await fetch(`${API_URL}/api/admin/${adminId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error("Failed to update status");
    return await res.json();
  };

  // Handle save edits
  const handleUpdateAdmin = async () => {
    if (!editAdmin) return;
    try {
      const assignedCollegeId =
        newAssignedCollege === "" ? null : Number(newAssignedCollege);
      await updateAssignedCollege(editAdmin.id, assignedCollegeId);
      await updateStatus(editAdmin.id, newStatus);
      alert("Admin updated successfully");
      fetchAdmins();
      closeEditModal();
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete admin handler
  const handleDeleteAdmin = async (id, isSuperAdmin) => {
    if (isSuperAdmin) {
      alert("Superadmin cannot be deleted.");
      return;
    }
    if (!confirm("Are you sure you want to delete this admin?")) return;
    try {
      const res = await fetch(`${API_URL}/api/admin/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete admin");
      alert("Admin deleted successfully");
      fetchAdmins();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Admin Access Management</h1>

      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search by name, email or college..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className={styles.searchInput}
          aria-label="Search admins"
        />
      </div>

      {error && <p className={styles.errorText}>Error: {error}</p>}
      {loading && <p className={styles.loadingText}>Loading admins...</p>}

      {!loading && !error && (
        <>
          <div className={styles.cardGrid}>
            {currentAdmins.length === 0 ? (
              <p className={styles.noDataText}>No Admins Found</p>
            ) : (
              currentAdmins.map((admin) => (
                <div key={admin.id} className={styles.adminCard}>
                  <header className={styles.cardHeader}>
                    <h2>
                      {admin.firstName} {admin.lastName}
                    </h2>
                    <span
                      className={`${styles.statusBadge} ${
                        admin.status
                          ? styles[admin.status.toLowerCase()]
                          : styles.active
                      }`}
                    >
                      {admin.status
                        ? admin.status.charAt(0).toUpperCase() +
                          admin.status.slice(1)
                        : "Active"}
                    </span>
                  </header>
                  <div className={styles.cardBody}>
                    <p>
                      <strong>Email:</strong> {admin.email || "N/A"}
                    </p>
                    {admin.assignedCollege ? (
                      <div className={styles.collegeInfo}>
                        {admin.assignedCollege.profileImage && (
                          <img
                            src={`${API_URL}${admin.assignedCollege.profileImage}`}
                            alt={`${admin.assignedCollege.collegeName} logo`}
                            className={styles.collegeLogo}
                          />
                        )}
                        <div className={styles.collegeDetails}>
                          <p>
                            <strong>College Name:</strong>{" "}
                            {admin.assignedCollege.collegeName}
                          </p>
                          <p>
                            <strong>University:</strong>{" "}
                            {admin.assignedCollege.universityName}
                          </p>
                          <p>
                            <strong>Email:</strong>{" "}
                            {admin.assignedCollege.email}
                          </p>
                          <p>
                            <strong>Phone:</strong>{" "}
                            {admin.assignedCollege.phone}
                          </p>
                          <p>
                            <strong>Address:</strong>{" "}
                            {admin.assignedCollege.address},{" "}
                            {admin.assignedCollege.district},{" "}
                            {admin.assignedCollege.state}
                          </p>
                          <p>
                            <strong>Students Count:</strong>{" "}
                            {admin.assignedCollege.noOfStudents}
                          </p>
                          <p>
                            <strong>ATS Count:</strong>{" "}
                            {admin.assignedCollege.noOfStudentsAtsCount}
                          </p>
                          <p>
                            <strong>Verified:</strong>{" "}
                            {admin.assignedCollege.verified ? (
                              <span className={styles.verified}>Yes</span>
                            ) : (
                              <span className={styles.notVerified}>No</span>
                            )}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p>
                        <strong>Assigned College:</strong> Not assigned
                      </p>
                    )}

                    <p>
                      <strong>Access Areas:</strong>
                    </p>
                    <ul className={styles.accessList}>
                      {admin.isSuperAdmin || admin.adminAccess === "ALL" ? (
                        <li>
                          <em>Full Access</em>
                        </li>
                      ) : (
                        (Array.isArray(admin.adminAccess)
                          ? admin.adminAccess
                          : []
                        ).map((area, i) => <li key={i}>{area}</li>)
                      )}
                    </ul>
                  </div>
                  {!admin.isSuperAdmin && (
                    <footer className={styles.cardFooter}>
                      <button
                        className={styles.editBtn}
                        onClick={() => openEditModal(admin)}
                      >
                        Edit
                      </button>

                      <button
                        className={styles.deleteBtn}
                        onClick={() =>
                          handleDeleteAdmin(admin.id, admin.isSuperAdmin)
                        }
                      >
                        Delete
                      </button>
                    </footer>
                  )}
                </div>
              ))
            )}
          </div>

          {totalPages > 1 && (
            <div className={styles.paginationContainer}>
              <button
                className={styles.pageBtn}
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                &lt; Prev
              </button>
              {[...Array(totalPages)].map((_, idx) => (
                <button
                  key={idx}
                  className={`${styles.pageNumber} ${
                    currentPage === idx + 1 ? styles.activePage : ""
                  }`}
                  onClick={() => setCurrentPage(idx + 1)}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                className={styles.pageBtn}
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
              >
                Next &gt;
              </button>
            </div>
          )}
        </>
      )}

      {editModalOpen && (
        <div className={styles.modalOverlay} role="dialog" aria-modal="true">
          <div className={styles.modalContent}>
            <h2>
              Edit Admin: {editAdmin.firstName} {editAdmin.lastName}
            </h2>

            <label>
              Assigned College:
              <select
                value={newAssignedCollege}
                onChange={(e) => setNewAssignedCollege(e.target.value)}
                className={styles.modalSelect}
              >
                <option value="">-- Select College --</option>
                {colleges.map((college) => (
                  <option key={college.id} value={college.id}>
                    {college.collegeName} ({college.universityName})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Status:
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className={styles.modalSelect}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
              </select>
            </label>

            <div className={styles.modalActions}>
              <button className={styles.saveBtn} onClick={handleUpdateAdmin}>
                Save
              </button>
              <button className={styles.cancelBtn} onClick={closeEditModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAccess;
