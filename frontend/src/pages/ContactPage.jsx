import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  AlertCircle,
  Home,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import contactBg from "../assets/home13.jpg";
import { api, apiError } from "../services/api";
import { useAuth } from "../context/AuthContext";
const ContactPage = () => {
  // --- Form State ---
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    whatsapp: "",
    email: "",
    testType: "",
    message: "",
  });

  const { user } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        email: user.email || "",
        phone: user.phone || prev.phone,
        whatsapp: user.isPhoneWhatsApp ? user.phone || "" : user.whatsapp || "",
      }));
    }
  }, [user]);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  // --- Validation Logic ---
  const validateForm = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d+$/; // Sirf digits check karne ke liye

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    // Phone Validation Logic
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.length < 10) {
      newErrors.phone = "Enter a valid 10-11 digit phone number";
    }

    // WhatsApp Validation (Required Logic)
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = "WhatsApp number is required";
    } else if (!phoneRegex.test(formData.whatsapp)) {
      newErrors.whatsapp = "Only numbers are allowed";
    } else if (formData.whatsapp.length < 10) {
      newErrors.whatsapp = "Enter a valid 10-11 digit number";
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.testType) newErrors.testType = "Please select a test";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validateForm()) return;

    setLoading(true);
    try {
      await api.post("/contact", {
        full_name: formData.fullName,
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        email: formData.email,
        test_type: formData.testType,
        message: formData.message,
      });
      setSubmitted(true);
    } catch (err) {
      setServerError(
        apiError(err.response?.data?.detail) ||
          "Could not send your message. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      fullName: "",
      phone: "",
      whatsapp: "",
      email: "",
      testType: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden pt-[70px] md:pt-[80px]">
      <div className="relative h-[340px] md:h-[390px] w-full flex items-center overflow-hidden group">
        <div
          className="absolute inset-0 bg-cover bg-center transition-none z-0"
          style={{ backgroundImage: `url(${contactBg})` }}
        >
          <div className="absolute inset-0 bg-[#063089]/25 backdrop-brightness-95 z-0" />
        </div>

        <div
          className="relative z-10 h-[55%] w-[70%] md:h-[45%] md:w-[45%] bg-[#0070cd] flex items-center px-10 md:px-20 text-white shadow-2xl"
          style={{ clipPath: "polygon(0 0, 100% 0, 88% 100%, 0% 100%)" }}
        >
          <div className="flex flex-col gap-2">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl font-black tracking-tight"
            >
              Contact Us
            </motion.h1>
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link
                to="/"
                className="hover:text-blue-200 transition-colors flex items-center gap-1 group"
              >
                <Home size={18} />
                <span className="relative">
                  Home
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-white transition-all group-hover:width-full" />
                </span>
              </Link>
              <ChevronRight size={16} className="opacity-60" />
              <span className="opacity-80">Contact Us</span>
            </nav>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT (Get In Touch & Form) --- */}
      <div className="max-w-[1300px] mx-auto px-6 py-20">
        {/* Section Headings */}
        <div className="text-center mb-16 space-y-4">
          <motion.h4
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[#0070cd] font-bold uppercase tracking-widest text-sm"
          >
            Get In Touch
          </motion.h4>

          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-black text-[#063089] leading-tight"
          >
            Connect With Our Experts
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-0 rounded-[40px] overflow-hidden shadow-2xl border border-gray-100">
          {/* LEFT PANEL: Contact Details */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#063089] to-[#0070cd] p-10 md:p-14 text-white relative">
            <div className="relative z-10 space-y-10">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold">Contact Us</h3>
                <p className="text-blue-100/80 leading-relaxed">
                  Have questions about our medical tests? Our team is here to
                  assist you 24/7 with professional guidance.
                </p>
              </div>

              <ul className="space-y-8">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    val: "House No 123, Street No-4 Dera Ismail Khan, Pakistan",
                  },
                  { icon: Phone, label: "Phone", val: "0300-0000000" },
                  { icon: Mail, label: "Email", val: "khybermedlab@gmail.com" },
                  {
                    icon: Clock,
                    label: "Working Hours",
                    val: "Open 24/7 - Every Day",
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-5 group">
                    <div className="bg-white/10 p-3 rounded-xl group-hover:bg-white/20 transition-all">
                      <item.icon className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-blue-200/60 mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm md:text-base font-medium">
                        {item.val}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                <a
                  href="tel:+92300000000"
                  className="flex items-center justify-center gap-3 bg-[#1e3a8a] hover:bg-white hover:text-[#1e3a8a] transition-all py-4 rounded-2xl font-bold shadow-lg group"
                >
                  <Phone size={20} /> Phone Call
                </a>
                <a
                  href="https://wa.me/92300000000"
                  target="_blank"
                  className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-white hover:text-[#25D366] transition-all py-4 rounded-2xl font-bold shadow-lg"
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Contact Form */}
          <div className="lg:col-span-7 bg-white p-10 md:p-14">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center gap-5 py-16">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 size={48} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-black text-[#063089]">
                  Thank You for Contacting Us!
                </h3>
                <p className="text-gray-500 max-w-sm">
                  We've received your message
                  {formData.fullName
                    ? `, ${formData.fullName.split(" ")[0]}`
                    : ""}
                  . Our team will get back to you within 2 hours.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-2 text-[#0070cd] font-bold hover:underline text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="mb-10">
                  <h3 className="text-2xl font-black text-[#063089] mb-2">
                    Send Us a Message
                  </h3>
                  <p className="text-gray-500 font-medium">
                    Fill the form and we'll get back to you within 2 hours.
                  </p>
                </div>

                {serverError && (
                  <div className="mb-4 flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm font-semibold rounded-xl px-4 py-3">
                    <AlertCircle size={16} className="shrink-0" /> {serverError}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600 uppercase">
                        Full Name <span className="text-[#0070cd]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Enter your full name"
                          className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${errors.fullName && !formData.fullName ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fullName: e.target.value,
                            })
                          }
                        />
                        {errors.fullName && !formData.fullName && (
                          <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                            <AlertCircle size={10} /> {errors.fullName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600 uppercase">
                        Phone Number <span className="text-[#0070cd]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="+92 3XX XXXXXXX"
                        className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${
                          errors.phone &&
                          (!formData.phone || formData.phone.length < 10)
                            ? "border-red-500 bg-red-50"
                            : "border-gray-100 focus:border-[#0070cd]"
                        }`}
                        value={formData.phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          if (val.length <= 11)
                            setFormData({ ...formData, phone: val });
                        }}
                      />
                      {errors.phone &&
                        (!formData.phone || formData.phone.length < 10) && (
                          <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                            <AlertCircle size={10} /> {errors.phone}
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600 uppercase">
                        WhatsApp Number{" "}
                        <span className="text-[#0070cd]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="+92 3XX XXXXXXX"
                        className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${errors.whatsapp && (!formData.whatsapp || formData.whatsapp.length < 10) ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                        value={formData.whatsapp}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          if (val.length <= 11)
                            setFormData({ ...formData, whatsapp: val });
                        }}
                      />
                      {errors.whatsapp &&
                        (!formData.whatsapp ||
                          formData.whatsapp.length < 10) && (
                          <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                            <AlertCircle size={10} /> {errors.whatsapp}
                          </p>
                        )}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-gray-600 uppercase">
                        Email Address <span className="text-[#0070cd]">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your valid email address"
                        className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${errors.email && (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                      {errors.email &&
                        (!formData.email ||
                          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                            formData.email,
                          )) && (
                          <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                            <AlertCircle size={10} />
                            {formData.email &&
                            !/\S+@\S+\.\S+/.test(formData.email)
                              ? "Enter a valid email address"
                              : errors.email}
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600 uppercase">
                      Select the Test <span className="text-[#0070cd]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all appearance-none cursor-pointer ${errors.testType && !formData.testType ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                        value={formData.testType}
                        onChange={(e) =>
                          setFormData({ ...formData, testType: e.target.value })
                        }
                      >
                        <option value="">Choose a medical test...</option>
                        <option value="routine-blood">
                          Routine Blood Tests
                        </option>
                        <option value="hormonal">
                          Hormonal Tests (Thyroid Profile etc.)
                        </option>
                        <option value="infertility">
                          Infertility Related Tests
                        </option>
                        <option value="vitamins">
                          Vitamins (Vit D3, Vit B12)
                        </option>
                        <option value="tumor-markers">
                          Tumor Markers/Cancer Screening Tests
                        </option>
                        <option value="liver-kidney">
                          Liver & Kidney Function Tests
                        </option>
                        <option value="infectious-disease">
                          Infectious Disease Testing (Hepatitis B & C, HIV,
                          Typhoid, Dengue)
                        </option>
                        <option value="microbiology">
                          Microbiology Tests (Culture & Sensitivity)
                        </option>
                        <option value="pcr-covid">
                          PCR & COVID-19 Testing
                        </option>
                        <option value="urine-stool">
                          Urine & Stool Analysis
                        </option>
                        <option value="health-screening">
                          Health Screening Packages (Full Body Checkups)
                        </option>
                      </select>
                      <ChevronRight
                        size={16}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none"
                      />
                    </div>
                    {errors.testType && !formData.testType && (
                      <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                        <AlertCircle size={10} /> {errors.testType}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600 uppercase">
                      Message <span className="text-[#0070cd]">*</span>
                    </label>
                    <textarea
                      rows="3"
                      maxLength="1000"
                      placeholder="Your message here..."
                      className={`w-full px-3 py-4 text-sm rounded-lg border-2 outline-none resize-none transition-all ${errors.message && !formData.message ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                    <div className="flex justify-between mt-1">
                      <div className="min-h-[12px]">
                        {errors.message && !formData.message && (
                          <p className="text-red-500 text-[9px] font-bold animate-pulse italic flex items-center gap-1">
                            <AlertCircle size={10} /> {errors.message}
                          </p>
                        )}
                      </div>
                      <span
                        className={`text-[10px] font-bold transition-colors ${formData.message.length >= 1000 ? "text-red-500" : formData.message.length > 0 ? "text-[#0070cd]" : "text-gray-400"}`}
                      >
                        Max Words: {formData.message.length}/1000
                      </span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0070cd] text-white py-5 rounded-[20px] font-black text-lg tracking-widest flex items-center justify-center gap-3 hover:bg-[#063089] hover:shadow-2xl active:scale-[0.98] transition-all disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "SEND MESSAGE"} <Send size={20} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
