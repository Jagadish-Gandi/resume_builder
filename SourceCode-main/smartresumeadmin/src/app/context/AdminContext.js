"use client";
import { createContext, useContext, useState, useEffect } from "react";
import API_URL from "../config";

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);

  const fetchAdminById = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/admin/${id}`);
      if (!response.ok) throw new Error("Failed to fetch admin data");

      const result = await response.json();
      setAdmin(result.data);
    } catch (error) {
      setAdmin(null);
      localStorage.removeItem("srpadminid");
    }
  };

  const login = (adminData) => {
    setAdmin(adminData);
    if (adminData && adminData.id) {
      localStorage.setItem("srpadminid", adminData.id);
    }
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem("srpadminid");
    window.location.href = "/auth/login";
  };

  useEffect(() => {
    const storedId = localStorage.getItem("srpadminid");
    if (storedId) {
      fetchAdminById(storedId);
    }
  }, []);

  return (
    <AdminContext.Provider value={{ admin, login, logout }}>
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
