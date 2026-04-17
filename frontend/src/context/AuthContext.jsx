import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const hydrateAuth = async () => {
      const token = localStorage.getItem("mbs_token");
      if (!token) {
        setAuthLoading(false);
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        setUser({
          id: data.user._id,
          name: data.user.name,
          email: data.user.email
        });
      } catch (error) {
        localStorage.removeItem("mbs_token");
        localStorage.removeItem("mbs_user");
      } finally {
        setAuthLoading(false);
      }
    };

    hydrateAuth();
  }, []);

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("mbs_token", data.token);
    localStorage.setItem("mbs_user", JSON.stringify(data.user));
    setUser({
      id: data.user.id,
      name: data.user.name,
      email: data.user.email
    });
    return data;
  };

  const login = async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    localStorage.setItem("mbs_token", data.token);
    localStorage.setItem("mbs_user", JSON.stringify(data.user));
    setUser({
      id: data.user.id,
      name: data.user.name,
      email: data.user.email
    });
    return data;
  };

  const logout = () => {
    localStorage.removeItem("mbs_token");
    localStorage.removeItem("mbs_user");
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      authLoading,
      register,
      login,
      logout,
      token: localStorage.getItem("mbs_token")
    }),
    [user, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

