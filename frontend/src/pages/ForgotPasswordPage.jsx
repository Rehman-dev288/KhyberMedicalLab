import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Microscope,
  KeyRound,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import forgotBg from "../assets/home6.jpg";

// ─── Simulated registered emails (frontend only) ─────────────────────────────
const REGISTERED_EMAILS = [
  "user@example.com",
  "admin@khyberlab.com",
  "test@gmail.com",
  "patient@khybermedical.pk",
];

// ─── OTP Generator (4-digit) ─────────────────────────────────────────────────
const generateOTP = () => String(Math.floor(1000 + Math.random() * 9000));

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

// ─── Step indicator ──────────────────────────────────────────────────────────
const StepDot = ({ active, done, label }) => (
  <div className="flex flex-col items-center gap-1">
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm transition-all duration-300 ${
        done
          ? "bg-green-500 text-white"
          : active
            ? "bg-gradient-to-br from-[#063089] to-[#0070cd] text-white shadow-lg scale-110"
            : "bg-gray-200 text-gray-400"
      }`}
    >
      {done ? <CheckCircle2 size={16} /> : label}
    </div>
  </div>
);

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Which step: 1=email, 2=otp, 3=newPassword, 4=success
  const [step, setStep] = useState(1);

  // Step 1
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  // Step 2 - OTP
  const [otpCode, setOtpCode] = useState(""); // the real OTP (shown to user for demo)
  const [otpInputs, setOtpInputs] = useState(["", "", "", ""]);
  const otpRefs = [useRef(), useRef(), useRef(), useRef()];
  const [otpError, setOtpError] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  // Step 3 - New Password
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwdErrors, setPwdErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const pwdStrength = evaluatePassword(newPassword);

  // ─── Resend cooldown timer ────────────────────────────────────────────────
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  // ─── STEP 1: Verify email ─────────────────────────────────────────────────
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setEmailError("Email address is required");
      return;
    }
    if (!emailRegex.test(email)) {
      setEmailError("Enter a valid email address (e.g. user@domain.com)");
      return;
    }
    const isRegistered = REGISTERED_EMAILS.some(
      (r) => r.toLowerCase() === email.trim().toLowerCase(),
    );
    if (!isRegistered) {
      setEmailError(
        "This email is not registered. Please check or sign up first.",
      );
      return;
    }
    // Generate & "send" OTP
    const code = generateOTP();
    setOtpCode(code);
    setOtpInputs(["", "", "", ""]);
    setOtpError("");
    setResendCooldown(60);
    setStep(2);
  };

  // ─── STEP 2: Verify OTP ───────────────────────────────────────────────────
  const handleOtpInput = (idx, val) => {
    if (!/^\d?$/.test(val)) return; // only single digit
    const next = [...otpInputs];
    next[idx] = val;
    setOtpInputs(next);
    setOtpError("");
    if (val && idx < 3) otpRefs[idx + 1].current?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !otpInputs[idx] && idx > 0) {
      otpRefs[idx - 1].current?.focus();
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const entered = otpInputs.join("");
    if (entered.length < 4) {
      setOtpError("Please enter all 4 digits");
      return;
    }
    if (entered !== otpCode) {
      setOtpError("Incorrect code. Please try again.");
      setOtpInputs(["", "", "", ""]);
      otpRefs[0].current?.focus();
      return;
    }
    setStep(3);
  };

  const handleResendOtp = () => {
    const code = generateOTP();
    setOtpCode(code);
    setOtpInputs(["", "", "", ""]);
    setOtpError("");
    setResendCooldown(60);
    otpRefs[0].current?.focus();
  };

  // ─── STEP 3: New password ─────────────────────────────────────────────────
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    const e2 = {};
    if (!newPassword) {
      e2.newPassword = "Password is required";
    } else if (newPassword.length < 8) {
      e2.newPassword = "Password must be at least 8 characters";
    } else if (pwdStrength.score < 3) {
      e2.newPassword = "Password is too weak. Add uppercase, numbers & symbols";
    }
    if (!confirmPassword) {
      e2.confirmPassword = "Please confirm your password";
    } else if (confirmPassword !== newPassword) {
      e2.confirmPassword = "Passwords do not match";
    }
    setPwdErrors(e2);
    if (Object.keys(e2).length === 0) {
      setStep(4);
    }
  };

  // ─── Helpers ──────────────────────────────────────────────────────────────
  const inputCls = (hasError) =>
    `w-full pl-10 pr-4 py-3 rounded-xl border-2 text-sm font-medium outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm placeholder-gray-400 focus:bg-white ${
      hasError
        ? "border-red-500 bg-red-50/80 focus:border-red-500"
        : "border-gray-200 focus:border-[#0070cd] hover:border-[#0070cd]/50"
    }`;

  const ErrorMsg = ({ msg }) =>
    msg ? (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-1 text-red-500 text-[11px] font-semibold mt-1 italic"
      >
        <AlertCircle size={11} /> {msg}
      </motion.p>
    ) : null;

  return (
    <div className="min-h-screen w-full relative font-sans">
      {/* ── Background ── */}
      {/* ── Background Image ── */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${forgotBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#063089]/85 via-[#063089]/60 to-[#0070cd]/70 backdrop-blur-[2px]" />
      </div>

      {/* ── Navbar Strip ── */}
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
          to="/signin"
          className="text-white text-sm font-bold border border-white/30 px-5 py-2 rounded-full hover:bg-white hover:text-[#063089] transition-all duration-200"
        >
          Sign In
        </Link>
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-10 min-h-[calc(100vh-73px)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl">
            <KeyRound size={38} className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight drop-shadow-lg">
            Reset Password
          </h1>
          <p className="text-blue-100 mt-2 text-sm font-medium max-w-xs mx-auto leading-relaxed">
            Don't worry — we'll help you recover your account in a few easy
            steps.
          </p>
        </motion.div>

        {/* Step Indicators (only show for steps 1–3) */}
        {step < 4 && (
          <div className="flex items-center gap-2 mb-6">
            <StepDot active={step === 1} done={step > 1} label="1" />
            <div
              className={`h-0.5 w-12 rounded transition-all duration-500 ${step > 1 ? "bg-green-400" : "bg-white/20"}`}
            />
            <StepDot active={step === 2} done={step > 2} label="2" />
            <div
              className={`h-0.5 w-12 rounded transition-all duration-500 ${step > 2 ? "bg-green-400" : "bg-white/20"}`}
            />
            <StepDot active={step === 3} done={step > 3} label="3" />
          </div>
        )}

        {/* ── Card ── */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
        >
          {/* ══ STEP 1: Email ══════════════════════════════════════════════════ */}
          {step === 1 && (
            <form
              onSubmit={handleEmailSubmit}
              noValidate
              className="p-8 space-y-5"
            >
              <div className="text-center space-y-1 mb-2">
                <h2 className="text-xl font-black text-[#063089]">
                  Verify Your Email
                </h2>
                <p className="text-gray-500 text-sm">
                  Enter your registered email address and we'll send a
                  verification code.
                </p>
              </div>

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
                    className={inputCls(!!emailError)}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError("");
                    }}
                  />
                  {email && emailRegex.test(email) && !emailError && (
                    <CheckCircle2
                      size={16}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
                    />
                  )}
                </div>
                <ErrorMsg msg={emailError} />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#063089] to-[#0070cd] text-white font-black text-base tracking-widest uppercase flex items-center justify-center gap-3 shadow-xl hover:shadow-[#0070cd]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                Send Code <ArrowRight size={20} />
              </button>

              <p className="text-center text-sm text-gray-500">
                Remember your password?{" "}
                <Link
                  to="/signin"
                  className="text-[#0070cd] font-bold hover:text-[#063089] hover:underline transition-colors"
                >
                  Sign In
                </Link>
              </p>
            </form>
          )}

          {/* ══ STEP 2: OTP Verification ════════════════════════════════════════ */}
          {step === 2 && (
            <form
              onSubmit={handleOtpSubmit}
              noValidate
              className="p-8 space-y-6"
            >
              <div className="text-center space-y-1">
                <h2 className="text-xl font-black text-[#063089]">
                  Enter Verification Code
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  A 4-digit code has been sent to{" "}
                  <span className="font-bold text-[#063089]">{email}</span>
                </p>
              </div>

              {/* Demo hint */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 flex items-start gap-3">
                <ShieldCheck
                  size={18}
                  className="text-[#0070cd] flex-shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-[11px] font-bold text-[#063089] uppercase tracking-wide">
                    Demo Mode
                  </p>
                  <p className="text-sm text-[#063089] font-black mt-1 tracking-widest">
                    Your code: {otpCode}
                  </p>
                </div>
              </div>

              {/* 4 OTP Boxes */}
              <div className="flex justify-center gap-3">
                {otpInputs.map((val, idx) => (
                  <input
                    key={idx}
                    ref={otpRefs[idx]}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className={`w-14 h-16 text-center text-2xl font-black rounded-2xl border-2 outline-none transition-all duration-200 bg-white shadow-sm ${
                      otpError
                        ? "border-red-500 bg-red-50"
                        : val
                          ? "border-[#0070cd] bg-blue-50 text-[#063089]"
                          : "border-gray-200 focus:border-[#0070cd] focus:bg-blue-50"
                    }`}
                    value={val}
                    onChange={(e) => handleOtpInput(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  />
                ))}
              </div>

              {otpError && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-1 text-red-500 text-[12px] font-semibold italic"
                >
                  <AlertCircle size={12} /> {otpError}
                </motion.p>
              )}

              {/* Resend */}
              <div className="text-center">
                {resendCooldown > 0 ? (
                  <p className="text-sm text-gray-400 font-medium">
                    Resend code in{" "}
                    <span className="text-[#0070cd] font-bold">
                      {resendCooldown}s
                    </span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-sm text-[#0070cd] font-bold flex items-center justify-center gap-1 mx-auto hover:text-[#063089] transition-colors hover:underline"
                  >
                    <RefreshCw size={13} /> Resend Code
                  </button>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm flex items-center justify-center gap-2 hover:border-[#0070cd] hover:text-[#063089] transition-all"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-[#063089] to-[#0070cd] text-white font-black text-sm tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Verify <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* ══ STEP 3: New Password ════════════════════════════════════════════ */}
          {step === 3 && (
            <form
              onSubmit={handlePasswordSubmit}
              noValidate
              className="p-8 space-y-5"
            >
              <div className="text-center space-y-1 mb-2">
                <h2 className="text-xl font-black text-[#063089]">
                  Create New Password
                </h2>
                <p className="text-gray-500 text-sm">
                  Choose a strong password you haven't used before.
                </p>
              </div>

              {/* New Password */}
              <div>
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                  New Password <span className="text-[#0070cd]">*</span>
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showNew ? "text" : "password"}
                    placeholder="At least 8 chars, uppercase, number & symbol"
                    className={inputCls(!!pwdErrors.newPassword)}
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      setPwdErrors((p) => {
                        const n = { ...p };
                        delete n.newPassword;
                        return n;
                      });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0070cd] transition-colors"
                  >
                    {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Strength bar */}
                {newPassword && (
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
                        uppercase, lowercase, numbers & symbols
                      </p>
                    </div>
                  </div>
                )}
                <ErrorMsg msg={pwdErrors.newPassword} />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                  Confirm New Password <span className="text-[#0070cd]">*</span>
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter new password"
                    className={inputCls(!!pwdErrors.confirmPassword)}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setPwdErrors((p) => {
                        const n = { ...p };
                        delete n.confirmPassword;
                        return n;
                      });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0070cd] transition-colors"
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  {confirmPassword && confirmPassword === newPassword && (
                    <CheckCircle2
                      size={16}
                      className="absolute right-8 top-1/2 -translate-y-1/2 text-green-500"
                    />
                  )}
                </div>
                <ErrorMsg msg={pwdErrors.confirmPassword} />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm flex items-center justify-center gap-2 hover:border-[#0070cd] hover:text-[#063089] transition-all"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-[#063089] to-[#0070cd] text-white font-black text-sm tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Reset <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* ══ STEP 4: Success ════════════════════════════════════════════════ */}
          {step === 4 && (
            <div className="p-8 flex flex-col items-center text-center gap-5">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center"
              >
                <CheckCircle2 size={52} className="text-green-500" />
              </motion.div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black text-[#063089]">
                  Password Reset Successful!
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Your password has been updated successfully.
                  <br />
                  You can now sign in with your new password.
                </p>
              </div>

              <div className="w-full bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
                <ShieldCheck
                  size={20}
                  className="text-green-500 flex-shrink-0"
                />
                <p className="text-sm text-green-700 font-semibold text-left">
                  Your account is now secured with your new password.
                </p>
              </div>

              <Link
                to="/signin"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#063089] to-[#0070cd] text-white font-black text-base tracking-widest uppercase flex items-center justify-center gap-3 shadow-xl hover:shadow-[#0070cd]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                Sign In Now <ArrowRight size={20} />
              </Link>
            </div>
          )}
        </motion.div>

        {/* Footer */}
        <p className="relative z-10 text-white/60 text-xs mt-8 pb-4">
          © {new Date().getFullYear()} Khyber Medical Lab & Research Centre ·
          All rights reserved
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
