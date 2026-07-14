import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calendar as CalIcon,
  Clock,
  User,
  Phone,
  MapPin,
  FlaskConical,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Home,
} from "lucide-react";
import Calendar, { TIME_SLOTS } from "../components/ui/Calendar";
import { api, apiError, waLink } from "../services/api";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HomeSampling = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    testType: "",
    notes: "",
  });

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);
  const [maxDob, setMaxDob] = useState("");

  // Redirect to login if nobody is signed in — booking requires an account
  useEffect(() => {
    if (!user) {
      navigate("/signin", {
        replace: true,
        state: { from: location.pathname },
      });
    }
  }, [user, navigate]);

  // Auto-fill from the logged-in user's account. Patient can still
  // review and edit every field below before confirming.
  useEffect(() => {
    window.scrollTo(0, 0);
    const today = new Date();
    const maxYear = today.getFullYear() - 18;
    const maxDateStr = `${maxYear}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    setMaxDob(maxDateStr);

    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        email: user.email || "",
        dob: user.dob || prev.dob,
        gender: user.gender || prev.gender,
        phone: user.phone || prev.phone,
        whatsapp: user.isPhoneWhatsApp ? user.phone || "" : user.whatsapp || "",
      }));
    }
  }, [user]);

  const validateForm = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";

    if (!formData.dob) {
      newErrors.dob = "Date of birth is required";
    } else {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      if (age < 18) {
        newErrors.dob = "You must be 18 years or older to book an appointment";
      }
    }

    if (!formData.gender) newErrors.gender = "Please select your gender";

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.length < 10) {
      newErrors.phone = "Enter a valid 10-11 digit phone number";
    }

    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = "WhatsApp number is required";
    } else if (formData.whatsapp.length < 10) {
      newErrors.whatsapp = "Enter a valid 10-11 digit number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.address.trim()) {
      newErrors.address =
        "Complete home address is strictly required for sample collection";
    }

    if (!formData.testType) newErrors.testType = "Please select a test type";
    if (!formData.notes.trim())
      newErrors.notes = "Please provide testing details or notes";
    if (!date)
      newErrors.date = "Please select a collection date from the calendar";
    if (!time) newErrors.time = "Please select a time slot";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (!validateForm()) return;

    setLoading(true);
    try {
      const { data } = await api.post("/home-sampling", {
        ...formData,
        date,
        time,
      });

      setDone(data);
    } catch (err) {
      const fieldErrors = err.response?.data?.errors;
      if (fieldErrors) {
        setErrors((prev) => ({ ...prev, ...fieldErrors }));
      }
      setSubmitError(
        apiError(err.response?.data?.detail) ||
          "Something went wrong while submitting your request. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    const msg = `Hello Khyber Medical Lab, I requested home sample collection for ${done.tests} on ${done.date} at ${done.time}. Address: ${done.address}. Name: ${done.full_name}, Phone: ${done.phone}.`;
    return (
      <div className="min-h-screen bg-slate-50 font-sans overflow-hidden pt-[130px] md:pt-[160px] pb-20 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 p-10 text-center"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
            <CheckCircle2 size={44} />
          </div>
          <h2 className="text-2xl font-black text-[#063089]">
            Home Sampling Requested!
          </h2>
          <p className="text-gray-500 mt-2">
            Our professional phlebotomist will visit your address:{" "}
            <b>{done.address}</b> on <b>{done.date}</b> at <b>{done.time}</b>. A
            confirmation step will follow shortly.
          </p>
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full bg-[#25D366] hover:bg-[#1da851] text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
          >
            <MessageCircle size={20} /> Confirm on WhatsApp
          </a>
          <Link
            to="/my-bookings"
            className="block mt-3 text-[#0070cd] font-bold hover:underline"
          >
            View my bookings
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans overflow-hidden pt-[100px] md:pt-[130px] pb-20 px-6">
      <div className="max-w-6xl mx-auto mt-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-[#0070cd] text-sm font-bold uppercase tracking-wide">
            <Home size={14} /> Home Sample Collection
          </span>
          <h1 className="text-4xl font-black text-[#063089] mt-4">
            Get Tested From Home
          </h1>
          <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
            Our expert phlebotomists collect samples safely at your doorstep.
            Please verify your collection location and contact profiles below.
          </p>
        </div>

        {submitError && (
          <div className="max-w-3xl mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl px-5 py-4 flex items-start gap-3 font-semibold text-sm">
            <AlertCircle size={20} className="shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid lg:grid-cols-12 gap-8 items-start mt-6"
        >
          <div className="lg:col-span-7 bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10 space-y-5">
            <h3 className="font-bold text-[#063089] mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
              <User size={20} className="text-[#0070cd]" /> Collection & Patient
              Details
            </h3>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase">
                Full Name <span className="text-[#0070cd]">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter patient full name"
                className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${errors.fullName && !formData.fullName ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
              {errors.fullName && !formData.fullName && (
                <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                  <AlertCircle size={10} /> {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                  Date of Birth <span className="text-[#0070cd]">*</span>
                </label>
                <input
                  type="date"
                  max={maxDob}
                  className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all cursor-pointer ${errors.dob ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                  value={formData.dob}
                  onChange={(e) =>
                    setFormData({ ...formData, dob: e.target.value })
                  }
                />
                <p className="text-[10px] text-gray-400 mt-1">
                  Must be 18 years or older to collect sample.
                </p>
                {errors.dob && (
                  <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                    <AlertCircle size={10} /> {errors.dob}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                  Gender <span className="text-[#0070cd]">*</span>
                </label>
                <div className="relative">
                  <select
                    className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all appearance-none cursor-pointer ${errors.gender && !formData.gender ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                    value={formData.gender}
                    onChange={(e) =>
                      setFormData({ ...formData, gender: e.target.value })
                    }
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="prefer_not">Prefer not to say</option>
                  </select>
                  <ChevronRight
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none"
                  />
                </div>
                {errors.gender && !formData.gender && (
                  <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                    <AlertCircle size={10} /> {errors.gender}
                  </p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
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

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  WhatsApp Number <span className="text-[#0070cd]">*</span>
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
                  (!formData.whatsapp || formData.whatsapp.length < 10) && (
                    <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                      <AlertCircle size={10} /> {errors.whatsapp}
                    </p>
                  )}
              </div>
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
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) && (
                  <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                    <AlertCircle size={10} />
                    {formData.email && !/\S+@\S+\.\S+/.test(formData.email)
                      ? "Enter a valid email address"
                      : errors.email}
                  </p>
                )}
            </div>

            <div className="space-y-1 relative">
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider flex items-center gap-1">
                <MapPin size={12} className="text-[#0070cd]" /> Full Home
                Address <span className="text-[#0070cd]">*</span>
              </label>
              <textarea
                rows="2"
                placeholder="House No, Street No, Sector/Mohallah, Landmark, City..."
                className={`w-full px-3 py-3 text-sm rounded-lg border-2 outline-none resize-none transition-all ${errors.address && !formData.address ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
              <div className="mt-1 flex items-center gap-1.5 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-[10px] font-bold">
                <AlertCircle size={12} className="shrink-0 text-amber-600" />
                <span>
                  Service Availability: Available exclusively for residents
                  inside Dera Ismail Khan.
                </span>
              </div>
              {errors.address && !formData.address && (
                <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                  <AlertCircle size={10} /> {errors.address}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase">
                Select Primary Category{" "}
                <span className="text-[#0070cd]">*</span>
              </label>
              <div className="relative">
                <select
                  className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all appearance-none cursor-pointer ${errors.testType && !formData.testType ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                  value={formData.testType}
                  onChange={(e) =>
                    setFormData({ ...formData, testType: e.target.value })
                  }
                >
                  <option value="">Choose primary diagnostic profile...</option>
                  <option value="routine-blood">Routine Blood Tests</option>
                  <option value="hormonal">
                    Hormonal Tests (Thyroid Profile etc.)
                  </option>
                  <option value="infertility">Infertility Related Tests</option>
                  <option value="vitamins">Vitamins (Vit D3, Vit B12)</option>
                  <option value="tumor-markers">
                    Tumor Markers/Cancer Screening Tests
                  </option>
                  <option value="liver-kidney">
                    Liver & Kidney Function Tests
                  </option>
                  <option value="infectious-disease">
                    Infectious Disease Testing (Hepatitis B & C, HIV, Typhoid,
                    Dengue)
                  </option>
                  <option value="microbiology">
                    Microbiology Tests (Culture & Sensitivity)
                  </option>
                  <option value="pcr-covid">PCR & COVID-19 Testing</option>
                  <option value="urine-stool">Urine & Stool Analysis</option>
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
              <label className="text-[11px] font-bold text-gray-600 uppercase flex items-center gap-1">
                <FlaskConical size={12} className="text-[#0070cd]" /> Tests
                Required & Medical Description{" "}
                <span className="text-[#0070cd]">*</span>
              </label>
              <textarea
                rows="3"
                maxLength="1000"
                placeholder="List specific tests required (e.g. CBC, Serum Creatinine, Fasting Blood Sugar) or symptoms..."
                className={`w-full px-3 py-4 text-sm rounded-lg border-2 outline-none resize-none transition-all ${errors.notes && !formData.notes ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
              />
              <div className="flex justify-between mt-1">
                <div className="min-h-[12px]">
                  {errors.notes && !formData.notes && (
                    <p className="text-red-500 text-[9px] font-bold animate-pulse italic flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.notes}
                    </p>
                  )}
                </div>
                <span
                  className={`text-[10px] font-bold transition-colors ${formData.notes.length >= 1000 ? "text-red-500" : formData.notes.length > 0 ? "text-[#0070cd]" : "text-gray-400"}`}
                >
                  Max Words: {formData.notes.length}/1000
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0070cd] text-white py-5 rounded-[20px] font-black text-lg tracking-widest flex items-center justify-center gap-3 hover:bg-[#063089] hover:shadow-2xl active:scale-[0.98] transition-all disabled:opacity-60"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  REQUEST COLLECTION <ArrowRight size={20} />
                </>
              )}
            </button>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-gray-100 flex items-start gap-3">
              <ShieldCheck
                className="text-[#0070cd] shrink-0 mt-0.5"
                size={18}
              />
              <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
                Your medical record and scheduling documentation are fully
                encrypted. Khyber Medical Lab enforces strict healthcare data
                privacy and identity validation regulations to maximize patient
                record confidentiality.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:mt-0">
            <div>
              <h3 className="font-bold text-[#063089] mb-3 flex items-center gap-2 text-base">
                <CalIcon size={18} className="text-[#0070cd]" /> Select Date
              </h3>
              <Calendar value={date} onChange={setDate} />
              {errors.date && !date && (
                <p className="text-red-500 text-[10px] font-bold flex items-center gap-1 mt-2 animate-pulse italic">
                  <AlertCircle size={12} /> {errors.date}
                </p>
              )}
            </div>

            <div>
              <h3 className="font-bold text-[#063089] mb-3 flex items-center gap-2 text-base">
                <Clock size={18} className="text-[#0070cd]" /> Select Time
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={`py-2.5 rounded-xl text-sm font-bold transition-all border ${time === t ? "bg-[#0070cd] text-white border-[#0070cd] shadow-lg shadow-blue-200" : "bg-white text-[#334155] border-gray-200 hover:border-[#0070cd]"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.time && !time && (
                <p className="text-red-500 text-[10px] font-bold flex items-center gap-1 mt-3 animate-pulse italic">
                  <AlertCircle size={12} /> {errors.time}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HomeSampling;
