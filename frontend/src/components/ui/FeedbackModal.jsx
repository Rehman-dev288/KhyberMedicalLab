import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle, Heart, Frown } from "lucide-react";
import confetti from "canvas-confetti";
import { api, apiError } from "../../services/api"; // adjust the relative path if needed

const FeedbackModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    satisfied: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    if (!isOpen) {
      setFormData({ fullName: "", email: "", satisfied: "", message: "" });
      setErrors({});
      setIsSubmitted(false);
      setServerError("");
    }
  }, [isOpen]);

  useEffect(() => {
    const newErrors = { ...errors };
    if (formData.fullName.trim()) delete newErrors.fullName;
    if (formData.email.trim() && validateEmail(formData.email))
      delete newErrors.email;
    if (formData.satisfied) delete newErrors.satisfied;
    if (formData.message.trim()) delete newErrors.message;
    setErrors(newErrors);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Enter a valid email format";
    }
    if (!formData.satisfied) newErrors.satisfied = "Selection required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setServerError("");
    try {
      await api.post("/feedback", {
        full_name: formData.fullName,
        email: formData.email,
        satisfied: formData.satisfied,
        message: formData.message,
      });

      setIsSubmitted(true);

      if (formData.satisfied === "Yes") {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#0070cd", "#ffffff", "#ff0000"],
        });
      }
    } catch (err) {
      setServerError(
        apiError(err.response?.data?.detail) ||
          "Could not submit feedback. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            className="relative bg-white w-full max-w-md rounded-[24px] shadow-2xl overflow-hidden z-[101]"
          >
            {/* Header */}
            <div className="bg-[#0070cd] p-5 text-white flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold leading-tight">
                  Give Us Your Feedback
                </h2>
                <p className="text-[10px] font-medium opacity-80 uppercase tracking-wider">
                  Khyber Medical Lab
                </p>
              </div>
              <button
                onClick={onClose}
                className="hover:bg-white/20 p-1.5 rounded-full transition-all text-white"
              >
                <X size={18} />
              </button>
            </div>

            {!isSubmitted ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 space-y-4"
              >
                {serverError && (
                  <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-xs font-semibold rounded-xl px-3 py-2">
                    <AlertCircle size={14} className="shrink-0" /> {serverError}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600 uppercase">
                      Full Name <span className="text-[#0070cd]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${
                        errors.fullName
                          ? "border-red-500 bg-red-50"
                          : "border-gray-100 focus:border-[#0070cd] bg-white text-gray-800"
                      }`}
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                    />
                    {errors.fullName && (
                      <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 animate-pulse italic">
                        <AlertCircle size={10} /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600 uppercase">
                      Email Address <span className="text-[#0070cd]">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${
                        errors.email
                          ? "border-red-500 bg-red-50"
                          : "border-gray-100 focus:border-[#0070cd] bg-white text-gray-800"
                      }`}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                    {errors.email && (
                      <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                        <AlertCircle size={10} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-600 uppercase">
                    Are you satisfied with our services?{" "}
                    <span className="text-[#0070cd]">*</span>
                  </label>
                  <div className="flex gap-4">
                    {["Yes", "No", "Not Really"].map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <div className="relative flex items-center justify-center">
                          <input
                            type="radio"
                            name="satisfied"
                            className="peer sr-only"
                            checked={formData.satisfied === option}
                            onChange={() =>
                              setFormData({ ...formData, satisfied: option })
                            }
                          />
                          <div className="w-4 h-4 border-2 border-gray-300 rounded-full peer-checked:border-[#0070cd] transition-all" />
                          <div className="absolute w-2 h-2 rounded-full bg-[#0070cd] scale-0 peer-checked:scale-100 transition-transform" />
                        </div>
                        <span
                          className={`text-xs font-bold transition-colors ${formData.satisfied === option ? "text-[#0070cd]" : "text-gray-700"}`}
                        >
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.satisfied && (
                    <p className="text-red-500 text-[9px] font-bold animate-pulse italic flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.satisfied}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600 uppercase">
                    Message <span className="text-[#0070cd]">*</span>
                  </label>
                  <textarea
                    rows="3"
                    maxLength="500"
                    placeholder="Your message here..."
                    className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${
                      errors.message
                        ? "border-red-500 bg-red-50"
                        : "border-gray-100 focus:border-[#0070cd] bg-white text-gray-800"
                    }`}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                  <div className="flex justify-between mt-1 px-1">
                    <div className="min-h-[12px]">
                      {errors.message && (
                        <p className="text-red-500 text-[9px] font-bold animate-pulse italic flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.message}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-black ${formData.message.length >= 500 ? "text-red-500" : formData.message.length > 0 ? "text-[#0070cd]" : "text-gray-400"}`}
                    >
                      Max Words: {formData.message.length}/500
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0070cd] text-white py-3 rounded-full font-bold hover:shadow-lg active:scale-95 transition-all border-2 border-[#0070cd] hover:bg-white hover:text-[#0070cd] disabled:opacity-60"
                >
                  {loading ? "Submitting..." : "SUBMIT FEEDBACK"}
                </button>
              </form>
            ) : (
              /* SUCCESS VIEW */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 text-center space-y-6 py-8"
              >
                <div className="flex flex-col items-center justify-center">
                  {formData.satisfied === "Yes" ? (
                    <>
                      <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="bg-blue-50 p-6 rounded-full text-[#0070cd] z-10"
                      >
                        <Heart size={50} fill="currentColor" />
                      </motion.div>
                      <motion.div
                        animate={{
                          scaleX: [1, 1.3, 1],
                          scaleY: [1, 1.1, 1],
                          opacity: [0.6, 0.2, 0.6],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="w-14 h-2 bg-blue-300/60 rounded-[100%] blur-md -mt-1.5 z-0"
                      />
                    </>
                  ) : (
                    <>
                      <div className="bg-gray-50 p-6 rounded-full text-gray-400 z-10">
                        <Frown size={50} />
                      </div>
                      <div className="w-12 h-2 bg-gray-100 rounded-full blur-sm -mt-1" />
                    </>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-gray-800">
                    {formData.satisfied === "Yes"
                      ? "Thank You! 😍"
                      : "We're Sorry! 😔"}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 px-4 leading-relaxed">
                    {formData.satisfied === "Yes"
                      ? `Thank you ${formData.fullName.split(" ")[0]} for your positive feedback! It means a lot to Khyber Medical Lab.`
                      : `We're sorry to hear that, ${formData.fullName.split(" ")[0]}. We will work hard to improve our services for you.`}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default FeedbackModal;
