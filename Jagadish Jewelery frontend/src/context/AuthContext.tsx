import React, { createContext, useContext, useState, useEffect } from "react";
import { AdminUser, AdminRole } from "../types";
import { api } from "../lib/axios";

const normalizeRole = (value: unknown): AdminRole => {
  const normalized = String(value ?? "").toUpperCase();

  if (normalized.includes("SUPER") || normalized.includes("ROLE_SUPER")) return "SUPER_ADMIN";
  if (normalized.includes("CATALOGUE") || normalized.includes("MANAGER")) return "CATALOGUE_MANAGER";
  if (normalized.includes("VIEW")) return "VIEWER";

  return "VIEWER";
};

const normalizeToken = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.replace(/^bearer\s+/i, "");
};

const normalizeUser = (payload: any): AdminUser | null => {
  const source = payload?.user ?? payload?.admin ?? payload?.adminUser ?? payload?.profile ?? payload?.data?.user ?? payload?.data?.admin ?? payload;

  if (!source || typeof source !== "object") {
    return null;
  }

  const email = source.email ?? source.username ?? payload?.email ?? payload?.username ?? "";
  const name = source.name ?? source.fullName ?? source.username ?? email;
  const role = normalizeRole(source.role ?? source.authority ?? source.authorities?.[0] ?? payload?.role ?? payload?.roles?.[0]);

  return {
    id: source.id ?? source.userId ?? source._id ?? email,
    name,
    email,
    role,
    status: (source.status ?? "ACTIVE") as AdminUser["status"],
    avatarUrl: source.avatarUrl ?? source.avatar ?? null,
  };
};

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
      const payload = response.data?.data ?? response.data;
      const userData = normalizeUser(payload);
      const accessToken = normalizeToken(payload?.accessToken ?? payload?.token ?? payload?.jwt ?? payload?.access_token);
      const refreshToken = normalizeToken(payload?.refreshToken ?? payload?.refreshTokenValue ?? payload?.refresh_token);

      if (!accessToken || !userData) {
        throw new Error("The server did not return a valid authentication payload.");
      }

      localStorage.setItem("jj_access_token", accessToken);
      localStorage.setItem("jj_refresh_token", refreshToken ?? "");
      localStorage.setItem("jj_user", JSON.stringify(userData));

      setToken(accessToken);
      setUser(userData);
    } catch (error) {
      localStorage.removeItem("jj_access_token");
      localStorage.removeItem("jj_refresh_token");
      localStorage.removeItem("jj_user");
      throw error;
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
