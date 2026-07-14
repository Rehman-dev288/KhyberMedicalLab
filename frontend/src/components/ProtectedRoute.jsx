import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="w-10 h-10 border-4 border-blue-100 border-t-[#0070cd] rounded-full animate-spin" />
  </div>
);

export const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, checkAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      let current = user;
      if (!current && checkAuth) current = await checkAuth();
      if (!active) return;

      if (!current) {
        navigate("/signin", {
          replace: true,
          state: { from: location.pathname },
        });
      } else if (
        adminOnly &&
        !["admin", "super_admin"].includes(current.role)
      ) {
        navigate("/", { replace: true });
      }
      setChecking(false);
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, navigate, location.pathname, adminOnly]);

  if (checking) return <Loader />;
  if (!user) return null;
  if (adminOnly && !["admin", "super_admin"].includes(user.role)) return null;

  return children;
};
