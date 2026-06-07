"use client";
import { createContext, useContext, useState, useEffect } from "react";
import API_URL from "../config";

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);

  const login = (adminData) => {
    setAdmin(adminData);
    if (adminData && adminData.id) {
      localStorage.setItem("srpcollegeid", adminData.id);
    }
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem("srpcollegeid");
    window.location.href = "/auth/login";
  };

  const fetchCollegeById = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/college/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch college data");
      }
      const data = await response.json();
      setAdmin(data);
    } catch (error) {
      console.error("Error fetching college by ID:", error);
    }
  };

  useEffect(() => {
    const storedId = localStorage.getItem("srpcollegeid");
    if (storedId) {
      fetchCollegeById(storedId);
    }
  }, []);

  return (
    <AdminContext.Provider value={{ admin, login, logout, fetchCollegeById }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};
