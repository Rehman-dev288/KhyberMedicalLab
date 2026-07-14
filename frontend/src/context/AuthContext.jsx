import { createContext, useContext, useState, useEffect } from "react";
import { api, apiError } from "../services/api";

const AuthContext = createContext(null);
const STORAGE_KEY = "khyber_user";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on first load
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  // SignInPage (and admin logout) write to localStorage directly and then
  // dispatch this event. Without this listener, this context's `user`
  // state would go stale and pages would think nobody is logged in even
  // though localStorage already has a valid session.
  useEffect(() => {
    const syncFromStorage = () => {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        try {
          setUser(JSON.parse(raw));
          return;
        } catch {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
      setUser(null);
    };
    window.addEventListener("khyberAuthChanged", syncFromStorage);
    return () =>
      window.removeEventListener("khyberAuthChanged", syncFromStorage);
  }, []);

  const persist = (userObj) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userObj));
    setUser(userObj);
  };

  const login = async (email, password) => {
    try {
      const { data } = await api.post("/auth/login.php", { email, password });
      persist(data.user);
      return data.user;
    } catch (err) {
      throw new Error(apiError(err.response?.data?.error) || "Login failed");
    }
  };

  const signup = async (payload) => {
    try {
      const { data } = await api.post("/auth/signup.php", payload);
      persist(data.user);
      return data.user;
    } catch (err) {
      // signup.php returns { errors: { field: message } } on validation failure
      const errs = err.response?.data?.errors;
      if (errs) {
        const e = new Error(Object.values(errs).join(", "));
        e.fieldErrors = errs;
        throw e;
      }
      throw new Error(apiError(err.response?.data?.error) || "Registration failed");
    }
  };

  const logout = async () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
