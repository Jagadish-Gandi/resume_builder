import { createContext, useState, useEffect } from "react";
import API_URL from "../config";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("srpuser");
    if (storedUser) {
      try {
        fetchUserData(storedUser);
      } catch (error) {
        localStorage.removeItem("srpuser");
      }
    }
    setLoading(false);
  }, []);

  const fetchUserData = async (userId) => {
    try {
      const response = await fetch(`${API_URL}/api/individual/${userId}`);
      if (response.ok) {
        const userData = await response.json();
        setUser(userData.data);
        localStorage.setItem("srpuser", userData?.data?.id);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("srpuser", userData?.id);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("srpuser");
    window.location.href = "/";
  };

  return (
    <UserContext.Provider
      value={{ user, loading, login, logout, fetchUserData }}
    >
      {children}
    </UserContext.Provider>
  );
};
