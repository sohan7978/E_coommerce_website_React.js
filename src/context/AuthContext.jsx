import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const VALID_ID = "abcd";
const VALID_PASSWORD = "1234";

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem("isAuthenticated") === "true"
  );
  const [error, setError] = useState("");

  function login(id, password) {
    if (id === VALID_ID && password === VALID_PASSWORD) {
      sessionStorage.setItem("isAuthenticated", "true");
      setIsAuthenticated(true);
      setError("");
      return true;
    }
    setError("Invalid ID or password. Try id: abcd / password: 1234");
    return false;
  }

  function logout() {
    sessionStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
