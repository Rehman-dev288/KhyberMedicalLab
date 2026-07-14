import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Calendar,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Shield,
  ChevronDown,
  RefreshCw,
  ArrowRight,
  Microscope,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import signupBg from "../assets/home2.jpg";

// CHANGE THIS to your real backend URL when you go live
const SIGNUP_API_URL = "http://localhost/khyber-lab/auth/signup.php";

// ─── CAPTCHA Generator ────────────────────────────────────────────────────────
const generateCaptcha = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  return Array.from(
    { length: 4 },
    () => chars[Math.floor(Math.random() * chars.length)],
  ).join("");
};

// ─── Password Strength Evaluator ─────────────────────────────────────────────
const evaluatePassword = (pwd) => {
  if (!pwd) return { score: 0, label: "", color: "" };
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) score++;
  const levels = [
    { label: "Very Weak", color: "#ef4444" },
    { label: "Weak", color: "#f97316" },
    { label: "Fair", color: "#eab308" },
    { label: "Strong", color: "#22c55e" },
    { label: "Very Strong", color: "#16a34a" },
  ];
  return { score, ...levels[Math.min(score - 1, 4)] };
};

// ─── Age Validator (18+) ──────────────────────────────────────────────────────
const isEighteenPlus = (dobStr) => {
  if (!dobStr) return false;
  const today = new Date();
  const dob = new Date(dobStr);
  const age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate()))
    return age - 1 >= 18;
  return age >= 18;
};

// ─── Max DOB (today) for calendar ────────────────────────────────────────────
const getTodayStr = () => new Date().toISOString().split("T")[0];

const SignUpPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Form data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    phone: "",
    isPhoneWhatsApp: null, // true = yes, false = no (separate WA field)
    whatsapp: "",
    email: "",
    password: "",
    confirmPassword: "",
    captchaInput: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const pwdStrength = evaluatePassword(formData.password);

  // ─── Helpers ──────────────────────────────────────────────────────────────
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const update = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    // As soon as user types → clear that field's error
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const onlyDigits = (val, maxLen) => val.replace(/\D/g, "").slice(0, maxLen);

  // ─── Validate ─────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!formData.firstName.trim()) e.firstName = "First name is required";
    if (!formData.lastName.trim()) e.lastName = "Last name is required";

    if (!formData.dob) {
      e.dob = "Date of birth is required";
    } else if (!isEighteenPlus(formData.dob)) {
      e.dob = "You must be 18 years or older to register";
    }

    if (!formData.gender) e.gender = "Please select your gender";

    if (!formData.phone) {
      e.phone = "Phone number is required";
    } else if (formData.phone.length !== 11) {
      e.phone = "Phone number must be exactly 11 digits";
    }

    if (formData.isPhoneWhatsApp === null) {
      e.isPhoneWhatsApp = "Please indicate if this is your WhatsApp number";
    }

    if (formData.isPhoneWhatsApp === false) {
      if (!formData.whatsapp) {
        e.whatsapp = "WhatsApp number is required";
      } else if (formData.whatsapp.length !== 11) {
        e.whatsapp = "WhatsApp number must be exactly 11 digits";
      }
    }

    if (!formData.email.trim()) {
      e.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      e.email = "Enter a valid email address (e.g. user@domain.com)";
    }

    if (!formData.password) {
      e.password = "Password is required";
    } else if (formData.password.length < 8) {
      e.password = "Password must be at least 8 characters";
    } else if (pwdStrength.score < 3) {
      e.password = "Password is too weak. Add uppercase, numbers & symbols";
    }

    if (!formData.confirmPassword) {
      e.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      e.confirmPassword = "Passwords do not match";
    }

    if (!formData.captchaInput.trim()) {
      e.captchaInput = "Please enter the CAPTCHA code";
    } else if (formData.captchaInput !== captchaCode) {
      e.captchaInput = "CAPTCHA is incorrect. Please try again";
      setCaptchaCode(generateCaptcha());
      update("captchaInput", "");
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(SIGNUP_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        // Backend sends field-specific errors (e.g. duplicate email)
        if (data.errors) {
          setErrors((prev) => ({ ...prev, ...data.errors }));
        } else {
          setServerError(data.error || "Registration failed. Please try again.");
        }
        setLoading(false);
        return;
      }

      // Success — show the "Registration Successful" screen.
      // User will click "Go to Sign In" to log in manually (no auto-login).
      setSubmitted(true);
    } catch (err) {
      setServerError(
        "Could not connect to the server. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // ─── Field helper ─────────────────────────────────────────────────────────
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

  // ─── Max DOB for input ────────────────────────────────────────────────────
  const maxDob = (() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 18);
    return d.toISOString().split("T")[0];
  })();

  return (
    <div className="min-h-screen w-full relative font-sans">
      {/* ── Background Image ── */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${signupBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#063089]/80 via-[#0070cd]/60 to-[#063089]/80 backdrop-blur-[2px]" />
      </div>

      {/* ── Navbar Strip ── */}
      <div className="relative z-20 w-full bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4 flex items-center justify-between">
        <a
          href="/"
          className="flex items-center gap-2 shrink-0 group cursor-pointer"
          onClick={() => setActivePage("Home")}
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
        </a>
        <Link
          to="/"
          className="text-white text-sm font-bold border border-white/30 px-5 py-2 rounded-full hover:bg-white hover:text-[#063089] transition-all duration-200"
        >
          Home
        </Link>
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-10 min-h-[calc(100vh-73px)]">
        {/* Logo + Heading */}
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
            Create Your Account
          </h1>
          <p className="text-blue-100 mt-2 text-sm font-medium max-w-sm mx-auto leading-relaxed">
            Join Khyber Medical Lab — Pakistan's trusted diagnostic centre.
            Register to access your health reports online.
          </p>
        </motion.div>

        {/* ── Form Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-20 px-10 text-center gap-4">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 size={48} className="text-green-500" />
              </div>
              <h2 className="text-2xl font-black text-[#063089]">
                Registration Successful!
              </h2>
              <p className="text-gray-500">
                Your account has been created. Please sign in to continue.
              </p>
              <Link
                to="/signin"
                className="mt-4 bg-gradient-to-r from-[#063089] to-[#0070cd] text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all"
              >
                Go to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-8 space-y-5">
              {/* Section Label */}
              <div className="flex items-center gap-3 mb-2">
                <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#063089] to-[#0070cd]" />
                <span className="text-xs font-bold text-[#063089] uppercase tracking-widest whitespace-nowrap">
                  Personal Information
                </span>
                <div className="h-1 flex-1 rounded-full bg-gradient-to-l from-[#063089] to-[#0070cd]" />
              </div>

              {/* Server-level error banner */}
              {serverError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm font-semibold rounded-xl px-4 py-3">
                  <AlertCircle size={16} className="shrink-0" /> {serverError}
                </div>
              )}

              {/* First & Last Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                    First Name <span className="text-[#0070cd]">*</span>
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Enter your first name"
                      className={inputCls("firstName")}
                      value={formData.firstName}
                      onChange={(e) => update("firstName", e.target.value)}
                    />
                  </div>
                  <ErrorMsg field="firstName" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                    Last Name <span className="text-[#0070cd]">*</span>
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Enter your last name"
                      className={inputCls("lastName")}
                      value={formData.lastName}
                      onChange={(e) => update("lastName", e.target.value)}
                    />
                  </div>
                  <ErrorMsg field="lastName" />
                </div>
              </div>

              {/* DOB & Gender */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Date of Birth */}
                <div>
                  <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                    Date of Birth <span className="text-[#0070cd]">*</span>
                  </label>
                  <div className="relative">
                    <Calendar
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    />
                    <input
                      type="date"
                      max={maxDob}
                      className={`${inputCls("dob")} cursor-pointer`}
                      value={formData.dob}
                      onChange={(e) => update("dob", e.target.value)}
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Must be 18 years or older to register
                  </p>
                  <ErrorMsg field="dob" />
                </div>

                {/* Gender */}
                <div>
                  <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                    Gender <span className="text-[#0070cd]">*</span>
                  </label>
                  <div className="relative">
                    <ChevronDown
                      size={16}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    />
                    <select
                      className={`${inputCls("gender")} pl-4 appearance-none cursor-pointer`}
                      value={formData.gender}
                      onChange={(e) => update("gender", e.target.value)}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="prefer_not">Prefer not to say</option>
                    </select>
                  </div>
                  <ErrorMsg field="gender" />
                </div>
              </div>

              {/* Section Label */}
              <div className="flex items-center gap-3 pt-2">
                <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#063089] to-[#0070cd]" />
                <span className="text-xs font-bold text-[#063089] uppercase tracking-widest whitespace-nowrap">
                  Contact Details
                </span>
                <div className="h-1 flex-1 rounded-full bg-gradient-to-l from-[#063089] to-[#0070cd]" />
              </div>

              {/* Phone Number */}
              <div>
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                  Phone Number <span className="text-[#0070cd]">*</span>
                </label>
                <div className="relative">
                  <Phone
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="03XX XXXXXXX (11 digits)"
                    maxLength={11}
                    className={inputCls("phone")}
                    value={formData.phone}
                    onChange={(e) =>
                      update("phone", onlyDigits(e.target.value, 11))
                    }
                  />
                  <span
                    className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold ${formData.phone.length === 11 ? "text-green-500" : "text-gray-400"}`}
                  >
                    {formData.phone.length}/11
                  </span>
                </div>
                <ErrorMsg field="phone" />

                {/* Is this WhatsApp? */}
                <div className="mt-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <p className="text-[12px] font-bold text-gray-700 mb-2">
                    Is this your WhatsApp number?
                  </p>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="isPhoneWhatsApp"
                        className="w-4 h-4 accent-[#0070cd]"
                        checked={formData.isPhoneWhatsApp === true}
                        onChange={() => {
                          update("isPhoneWhatsApp", true);
                          update("whatsapp", "");
                        }}
                      />
                      <span className="text-sm font-semibold text-gray-700 group-hover:text-[#0070cd] transition-colors">
                        Yes, it is
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="isPhoneWhatsApp"
                        className="w-4 h-4 accent-[#0070cd]"
                        checked={formData.isPhoneWhatsApp === false}
                        onChange={() => update("isPhoneWhatsApp", false)}
                      />
                      <span className="text-sm font-semibold text-gray-700 group-hover:text-[#0070cd] transition-colors">
                        No, different
                      </span>
                    </label>
                  </div>
                  <ErrorMsg field="isPhoneWhatsApp" />
                </div>
              </div>

              {/* WhatsApp (conditional) */}
              <AnimatePresence>
                {formData.isPhoneWhatsApp === false && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                      WhatsApp Number <span className="text-[#0070cd]">*</span>
                    </label>
                    <div className="relative">
                      <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 fill-[#25D366]"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      <input
                        type="tel"
                        inputMode="numeric"
                        placeholder="WhatsApp: 03XX XXXXXXX (11 digits)"
                        maxLength={11}
                        className={inputCls("whatsapp")}
                        value={formData.whatsapp}
                        onChange={(e) =>
                          update("whatsapp", onlyDigits(e.target.value, 11))
                        }
                      />
                      <span
                        className={`absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold ${formData.whatsapp.length === 11 ? "text-green-500" : "text-gray-400"}`}
                      >
                        {formData.whatsapp.length}/11
                      </span>
                    </div>
                    <ErrorMsg field="whatsapp" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email */}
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

              {/* Section Label */}
              <div className="flex items-center gap-3 pt-2">
                <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#063089] to-[#0070cd]" />
                <span className="text-xs font-bold text-[#063089] uppercase tracking-widest whitespace-nowrap">
                  Security
                </span>
                <div className="h-1 flex-1 rounded-full bg-gradient-to-l from-[#063089] to-[#0070cd]" />
              </div>

              {/* Password */}
              <div>
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                  Password <span className="text-[#0070cd]">*</span>
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 chars, uppercase, number & symbol"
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

                {/* Password Strength Bar */}
                {formData.password && (
                  <div className="mt-2 space-y-1">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className="h-1.5 flex-1 rounded-full transition-all duration-300"
                          style={{
                            backgroundColor:
                              i <= pwdStrength.score
                                ? pwdStrength.color
                                : "#e5e7eb",
                          }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <p
                        className="text-[11px] font-bold"
                        style={{ color: pwdStrength.color }}
                      >
                        {pwdStrength.label}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        Use uppercase, lowercase, numbers & symbols
                      </p>
                    </div>
                  </div>
                )}
                <ErrorMsg field="password" />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                  Confirm Password <span className="text-[#0070cd]">*</span>
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter your password"
                    className={inputCls("confirmPassword")}
                    value={formData.confirmPassword}
                    onChange={(e) => update("confirmPassword", e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0070cd] transition-colors"
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  {formData.confirmPassword &&
                    formData.confirmPassword === formData.password && (
                      <CheckCircle2
                        size={16}
                        className="absolute right-8 top-1/2 -translate-y-1/2 text-green-500"
                      />
                    )}
                </div>
                <ErrorMsg field="confirmPassword" />
              </div>

              {/* CAPTCHA */}
              <div>
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                  Security Code (CAPTCHA){" "}
                  <span className="text-[#0070cd]">*</span>
                </label>
                <div className="flex gap-3 items-start">
                  {/* CAPTCHA Display */}
                  <div className="flex-shrink-0 flex items-center justify-center h-12 px-5 rounded-xl bg-gradient-to-br from-[#063089] to-[#0070cd] shadow-lg select-none">
                    <span
                      className="text-xl font-black tracking-[0.3em] text-white"
                      style={{
                        fontFamily: "monospace",
                        textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
                        letterSpacing: "0.35em",
                      }}
                    >
                      {captchaCode}
                    </span>
                  </div>

                  {/* Refresh */}
                  <button
                    type="button"
                    onClick={() => {
                      setCaptchaCode(generateCaptcha());
                      update("captchaInput", "");
                    }}
                    className="flex-shrink-0 h-12 w-12 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0070cd] hover:text-[#0070cd] transition-all"
                    title="Refresh CAPTCHA"
                  >
                    <RefreshCw size={18} />
                  </button>

                  {/* Input */}
                  <div className="flex-1 relative">
                    <Shield
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      maxLength={4}
                      placeholder="Enter 4-digit code"
                      className={inputCls("captchaInput")}
                      value={formData.captchaInput}
                      onChange={(e) => update("captchaInput", e.target.value)}
                    />
                  </div>
                </div>
                <ErrorMsg field="captchaInput" />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 mt-2 rounded-2xl bg-gradient-to-r from-[#063089] to-[#0070cd] text-white font-black text-base tracking-widest uppercase flex items-center justify-center gap-3 shadow-xl hover:shadow-[#0070cd]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {loading ? "Creating Account..." : "Create Account"}{" "}
                {!loading && <ArrowRight size={20} />}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 my-1">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400 font-semibold">
                  OR CONTINUE WITH
                </span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              {/* Google Sign Up */}
              <button
                type="button"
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
                Sign up with Google
              </button>

              {/* Sign In Link */}
              <p className="text-center text-sm text-gray-500 pt-2">
                Already have an account?{" "}
                <Link
                  to="/signin"
                  className="text-[#0070cd] font-bold hover:text-[#063089] hover:underline transition-colors"
                >
                  Sign In
                </Link>
              </p>
            </form>
          )}
        </motion.div>

        {/* Footer Strip */}
        <p className="relative z-10 text-white/60 text-xs mt-8 pb-4">
          © {new Date().getFullYear()} Khyber Medical Lab & Research Centre ·
          All rights reserved
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
