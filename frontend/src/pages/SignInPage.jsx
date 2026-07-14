import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Shield,
  RefreshCw,
  ArrowRight,
  Microscope,
  LogIn,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import signinBg from "../assets/home21.jpg";

// CHANGE THIS to your real backend URL when you go live
const LOGIN_API_URL = "http://localhost/khyber-lab/auth/login.php";

const generateCaptcha = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  return Array.from(
    { length: 4 },
    () => chars[Math.floor(Math.random() * chars.length)],
  ).join("");
};

const SignInPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    captchaInput: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const update = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    if (loginError) setLoginError("");
  };

  const validate = () => {
    const e = {};

    if (!formData.email.trim()) {
      e.email = "Email address is required";
    } else if (!emailRegex.test(formData.email)) {
      e.email = "Enter a valid email address (e.g. user@domain.com)";
    }

    if (!formData.password) {
      e.password = "Password is required";
    } else if (formData.password.length < 8) {
      e.password = "Password must be at least 8 characters";
    }

    if (!formData.captchaInput.trim()) {
      e.captchaInput = "Please enter the CAPTCHA code";
    } else if (formData.captchaInput !== captchaCode) {
      e.captchaInput = "CAPTCHA is incorrect. Please try again";
      setCaptchaCode(generateCaptcha());
      setFormData((prev) => ({ ...prev, captchaInput: "" }));
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(LOGIN_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setLoginError(data.error || "Invalid email or password");
        setLoading(false);
        return;
      }

      const user = data.user;

      // Save user for the Navbar "Welcome" dropdown (all roles)
      localStorage.setItem("khyber_user", JSON.stringify(user));
      window.dispatchEvent(new Event("khyberAuthChanged"));

      if (user.role === "admin" || user.role === "super_admin") {
        // Admin-specific access control stays on AuthContext
        login({ email: user.email, role: user.role });
        navigate("/admin-dashboard");
      } else {
        // Send the patient back to whichever page asked them to sign in
        // (e.g. Book Appointment, Home Sampling) — default to Home.
        const redirectTo = location.state?.from || "/";
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      setLoginError(
        "Could not connect to the server. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const hasErr = (key) => !!errors[key];
  const inputCls = (key) =>
    `w-full pl-10 pr-4 py-3 rounded-xl border-2 text-sm font-medium outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm placeholder-gray-400 focus:bg-white ${
      hasErr(key)
        ? "border-red-500 bg-red-50/80 focus:border-red-500"
        : "border-gray-200 focus:border-[#0070cd] hover:border-[#0070cd]/50"
    }`;

  const ErrorMsg = ({ field }) =>
    errors[field] ? (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-1 text-red-500 text-[11px] font-semibold mt-1 italic"
      >
        <AlertCircle size={11} /> {errors[field]}
      </motion.p>
    ) : null;

  return (
    <div className="min-h-screen w-full relative font-sans">
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${signinBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#063089]/85 via-[#063089]/60 to-[#0070cd]/70 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-20 w-full bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 group cursor-pointer"
        >
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex flex-col w-[48px] border-2 border-white rounded-sm overflow-hidden bg-white shadow-sm">
              <div className="h-9 flex items-center justify-center">
                <Microscope className="text-[#2b4299]" size={24} />
              </div>
              <div className="h-4 bg-[#2b4299] relative flex items-center justify-center">
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 60 20"
                >
                  <path
                    d="M0 10 L12 10 L15 4 L19 16 L22 10 L35 10 L38 6 L42 14 L45 10 L60 10"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-white tracking-tighter leading-none">
                KHYBER
              </span>
              <span className="text-[11px] font-bold text-blue-200 tracking-[0.15em] mt-1 uppercase">
                Medical Lab
              </span>
            </div>
          </div>
        </Link>

        <Link
          to="/"
          className="text-white text-sm font-bold border border-white/30 px-5 py-2 rounded-full hover:bg-white hover:text-[#063089] transition-all duration-200"
        >
          Home
        </Link>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-10 min-h-[calc(100vh-73px)]">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl">
            <Microscope size={40} className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight drop-shadow-lg">
            Welcome Back
          </h1>
          <p className="text-blue-100 mt-2 text-sm font-medium max-w-xs mx-auto leading-relaxed">
            Sign in to access your health reports and manage your appointments
            at Khyber Medical Lab.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
        >
          <form onSubmit={handleSubmit} noValidate className="p-8 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#063089] to-[#0070cd]" />
              <span className="text-xs font-bold text-[#063089] uppercase tracking-widest whitespace-nowrap flex items-center gap-1">
                <LogIn size={12} /> Sign In
              </span>
              <div className="h-1 flex-1 rounded-full bg-gradient-to-l from-[#063089] to-[#0070cd]" />
            </div>

            {loginError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
              >
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                <p className="text-red-600 text-sm font-semibold">
                  {loginError}
                </p>
              </motion.div>
            )}

            <div>
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                Email Address <span className="text-[#0070cd]">*</span>
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  id="signin-email"
                  autoComplete="email"
                  placeholder="yourname@example.com"
                  className={inputCls("email")}
                  value={formData.email}
                  onChange={(e) => update("email", e.target.value)}
                />
                {formData.email && emailRegex.test(formData.email) && (
                  <CheckCircle2
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
                  />
                )}
              </div>
              <ErrorMsg field="email" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                  Password <span className="text-[#0070cd]">*</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] text-[#0070cd] font-bold hover:text-[#063089] hover:underline transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  id="signin-password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className={inputCls("password")}
                  value={formData.password}
                  onChange={(e) => update("password", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0070cd] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <ErrorMsg field="password" />
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                Security Code (CAPTCHA){" "}
                <span className="text-[#0070cd]">*</span>
              </label>
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 flex items-center justify-center h-12 px-5 rounded-xl bg-gradient-to-br from-[#063089] to-[#0070cd] shadow-lg select-none">
                  <span
                    className="text-xl font-black text-white"
                    style={{
                      fontFamily: "monospace",
                      textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
                      letterSpacing: "0.35em",
                    }}
                  >
                    {captchaCode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCaptchaCode(generateCaptcha());
                    setFormData((p) => ({ ...p, captchaInput: "" }));
                    setErrors((p) => {
                      const n = { ...p };
                      delete n.captchaInput;
                      return n;
                    });
                  }}
                  className="flex-shrink-0 h-12 w-12 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0070cd] hover:text-[#0070cd] transition-all"
                  title="Refresh CAPTCHA"
                >
                  <RefreshCw size={18} />
                </button>
                <div className="flex-1 relative">
                  <Shield
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    id="signin-captcha"
                    maxLength={4}
                    placeholder="Enter 4-char code"
                    className={inputCls("captchaInput")}
                    value={formData.captchaInput}
                    onChange={(e) => update("captchaInput", e.target.value)}
                  />
                </div>
              </div>
              <ErrorMsg field="captchaInput" />
            </div>

            <button
              type="submit"
              id="signin-submit"
              disabled={loading}
              className="w-full py-4 mt-2 rounded-2xl bg-gradient-to-r from-[#063089] to-[#0070cd] text-white font-black text-base tracking-widest uppercase flex items-center justify-center gap-3 shadow-xl hover:shadow-[#0070cd]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? "Signing In..." : "Sign In"}{" "}
              {!loading && <ArrowRight size={20} />}
            </button>

            <div className="flex items-center gap-4 my-1">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400 font-semibold">
                OR CONTINUE WITH
              </span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <button
              type="button"
              id="google-signin"
              className="w-full py-3 rounded-2xl border-2 border-gray-200 bg-white flex items-center justify-center gap-3 font-bold text-gray-700 text-sm hover:border-[#0070cd] hover:bg-blue-50 hover:text-[#063089] hover:shadow-md active:scale-[0.98] transition-all duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in with Google
            </button>

            <p className="text-center text-sm text-gray-500 pt-2">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-[#0070cd] font-bold hover:text-[#063089] hover:underline transition-colors"
              >
                Sign Up
              </Link>
            </p>
          </form>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {[
            { icon: "🔒", text: "Secure Login" },
            { icon: "🏥", text: "ISO Certified Lab" },
            { icon: "📋", text: "Online Reports" },
            { icon: "⏰", text: "24/7 Access" },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2"
            >
              <span className="text-base">{item.icon}</span>
              <span className="text-white/90 text-xs font-semibold">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <p className="relative z-10 text-white/60 text-xs mt-6 pb-4">
          © {new Date().getFullYear()} Khyber Medical Lab & Research Centre ·
          All rights reserved
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
