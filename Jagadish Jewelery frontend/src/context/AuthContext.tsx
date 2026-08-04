import React, { createContext, useContext, useState, useEffect } from "react";
import { AdminUser, AdminRole } from "../types";
import { api } from "../lib/axios";

interface AuthContextType {
  user: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (roles: AdminRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("jj_access_token");
    const storedUser = localStorage.getItem("jj_user");

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("jj_access_token");
        localStorage.removeItem("jj_user");
      }
    }
    setIsLoading(false);

    const handleExpired = () => {
      setUser(null);
      setToken(null);
    };

    window.addEventListener("jj_auth_expired", handleExpired);
    return () => window.removeEventListener("jj_auth_expired", handleExpired);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const { user: userData, accessToken, refreshToken } = response.data;

      localStorage.setItem("jj_access_token", accessToken);
      localStorage.setItem("jj_refresh_token", refreshToken);
      localStorage.setItem("jj_user", JSON.stringify(userData));

      setToken(accessToken);
      setUser(userData);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("jj_access_token");
    localStorage.removeItem("jj_refresh_token");
    localStorage.removeItem("jj_user");
    setUser(null);
    setToken(null);
  };

  const hasRole = (roles: AdminRole[]) => {
    if (!user) return false;
    if (user.role === "SUPER_ADMIN") return true;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
