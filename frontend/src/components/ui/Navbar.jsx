import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Microscope,
  Phone,
  Home,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  Calendar,
  User,
  LogOut,
} from "lucide-react";
import FeedbackModal from "./FeedbackModal";
import { useLocation, Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState("Home");
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;
  const isAdminPage = location.pathname === "/admin-dashboard";

  // ─── Close profile dropdown when clicking outside ────────────────────────
  useEffect(() => {
    const closeOnOutsideClick = (e) => {
      if (!e.target.closest("#profile-dropdown-wrapper")) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("click", closeOnOutsideClick);
    return () => document.removeEventListener("click", closeOnOutsideClick);
  }, []);

  // ─── Load / sync logged-in user from localStorage ────────────────────────
  useEffect(() => {
    const loadUser = () => {
      const stored = localStorage.getItem("khyber_user");
      setUser(stored ? JSON.parse(stored) : null);
    };
    loadUser();
    window.addEventListener("khyberAuthChanged", loadUser);
    window.addEventListener("storage", loadUser);
    return () => {
      window.removeEventListener("khyberAuthChanged", loadUser);
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("khyber_user");
    window.dispatchEvent(new Event("khyberAuthChanged"));
    setUser(null);
    setIsOpen(false);
    navigate("/");
  };

  const headlines = [
    "Welcome to Khyber Medical Lab & Research Centre",
    "Discount: 20% Off on Full Body Checkup Packages",
    "New Service: Home Sample Collection available 24/7",
    "ISO Certified Laboratory with International Standards",
  ];

  useEffect(() => {
    const currentFullText =
      headlineIndex === -1 ? headlines[0] : headlines[headlineIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText === currentFullText) {
          const delay = currentFullText.includes("Welcome") ? 5000 : 2500;
          setTimeout(() => setIsDeleting(true), delay);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setHeadlineIndex((prev) => {
            if (prev === headlines.length - 1) return 1;
            return prev + 1;
          });
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, headlineIndex]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Certified", href: "/certified" },
    { name: "Tests Packages", href: "/packages" },
    { name: "Patient Reports", href: "/reports" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white font-['Roboto']">
      <div className="bg-[#0070cd] text-white h-10 flex items-center shadow-inner">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 w-full flex justify-between items-center text-[12px]">
          <div
            onClick={() => setShowFeedback(true)}
            className="hidden md:flex items-center gap-2 cursor-pointer hover:opacity-80 transition-all shrink-0"
          >
            <MessageSquare size={14} /> <span>Give Feedback</span>
          </div>

          <div className="flex-1 flex justify-center items-center gap-3 px-4 overflow-hidden">
            <div className="relative h-6 w-20 overflow-hidden border border-white rounded-sm flex items-center justify-center bg-[#0070cd] shrink-0">
              <div
                className={`absolute inset-0 flex items-center justify-center font-bold tracking-tighter transition-all duration-500 transform ${
                  headlineIndex === 0 ? "translate-y-0" : "-translate-y-full"
                }`}
              >
                WELCOME
              </div>
              <div
                className={`absolute inset-0 flex items-center justify-center font-bold tracking-tighter transition-all duration-500 transform ${
                  headlineIndex !== 0 ? "translate-y-0" : "translate-y-full"
                }`}
              >
                NEWS
              </div>
            </div>

            <div className="font-medium tracking-wide">
              <span className="inline-block min-w-[20px]">{displayText}</span>
              <span className="animate-pulse ml-1 border-r-2 border-white"></span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 shrink-0 text-[12px]">
            {user && (user.role === "admin" || user.role === "super_admin") ? (
              <Link
                to="/admin-dashboard"
                className="flex items-center gap-1.5 font-bold text-white/90 hover:text-white px-3 py-1 rounded-full hover:bg-white/10 transition-all duration-300"
              >
                <User size={12} />
                <span>Welcome, Admin</span>
              </Link>
            ) : user ? (
              <div className="relative" id="profile-dropdown-wrapper">
                <button
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 font-bold text-white/90 hover:text-white px-3 py-1 rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  <User size={12} />
                  <span>Welcome, {user.firstName}</span>
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${profileOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 top-full pt-2 z-50">
                    <div className="bg-white rounded-xl shadow-2xl border border-gray-100 py-2 w-48 text-[#334155]">
                      <Link
                        to="/my-bookings"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold hover:bg-blue-50 hover:text-[#0070cd] transition-all"
                      >
                        <Calendar size={14} /> My Bookings
                      </Link>
                      <div className="h-px bg-gray-100 my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-red-500 hover:bg-red-50 hover:text-red-600 transition-all"
                      >
                        <LogOut size={14} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="font-bold text-white/90 hover:text-white px-3 py-1 rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  Sign In
                </Link>
                <span className="text-white/30 font-light">|</span>
                <Link
                  to="/signup"
                  className="flex items-center gap-1.5 px-3 py-1 border border-white rounded-full font-bold text-white transition-all duration-300 bg-transparent hover:bg-white hover:text-[#0070cd] text-[11px]"
                >
                  <User size={12} />
                  <span>Sign Up</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {!isAdminPage && (
        <>
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 border-b border-gray-100">
            <div className="flex justify-between h-[85px] items-center gap-4">
              <a
                href="/"
                className="flex items-center gap-2 shrink-0 group cursor-pointer"
                onClick={() => setActivePage("Home")}
              >
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex flex-col w-[48px] border-2 border-[#2b4299] rounded-sm overflow-hidden bg-white shadow-sm">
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
                    <span className="text-2xl font-black text-[#2b4299] tracking-tighter leading-none">
                      KHYBER
                    </span>
                    <span className="text-[11px] font-bold text-[#4c92d3] tracking-[0.15em] mt-1 uppercase">
                      Medical Lab
                    </span>
                  </div>
                </div>
              </a>

              <div className="hidden xl:flex items-center gap-8 ml-auto mr-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`relative text-[15px] transition-all duration-300 py-1 group ${
                      isActive(link.href)
                        ? "text-[#2b4299] font-bold"
                        : "text-[#334155] hover:text-[#2b4299]"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-[-4px] left-0 h-[2.5px] bg-[#2b4299] transition-all duration-300 ${
                        isActive(link.href)
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                ))}
              </div>

              <div className="hidden xl:flex items-center gap-2">
                <Link
                  to="/book-appointment"
                  className="bg-[#0070cd] text-white text-[12px] font-bold h-10 px-4 rounded-full border border-[#0070cd] hover:bg-white hover:text-[#0070cd] transition-all duration-500 shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  <Calendar size={14} /> Book Appointment
                </Link>
                <Link
                  to="/home-sampling"
                  className="bg-[#0070cd] text-white text-[12px] font-bold h-10 px-4 rounded-full border border-[#0070cd] hover:bg-white hover:text-[#0070cd] transition-all duration-500 shadow-sm flex items-center gap-1.5 shrink-0"
                >
                  <Home size={14} /> Home Sample
                </Link>
              </div>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="xl:hidden p-2 text-[#2b4299]"
              >
                {isOpen ? <X size={32} /> : <Menu size={32} />}
              </button>
            </div>
          </div>

          <div
            className={`fixed inset-y-0 left-0 w-80 bg-white shadow-2xl transform transition-transform duration-500 z-[60] xl:hidden overflow-y-auto ${
              isOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            {isOpen && (
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 p-2 text-[#2b4299] hover:bg-gray-100 rounded-full transition-all"
              >
                <X size={28} />
              </button>
            )}
            <div className="p-6 flex flex-col min-h-full">
              <div className="flex items-center gap-2 mb-6 pb-6 border-b border-gray-100">
                <div className="flex flex-col w-[40px] border-2 border-[#2b4299] rounded-sm overflow-hidden bg-white">
                  <div className="h-7 flex items-center justify-center">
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
                  <span className="text-2xl font-black text-[#2b4299] tracking-tighter leading-none">
                    KHYBER
                  </span>
                  <span className="text-[11px] font-bold text-[#4c92d3] tracking-[0.15em] mt-1 uppercase">
                    Medical Lab
                  </span>
                </div>
              </div>

              {/* ─── Mobile Auth Section ─── */}
              <div className="mb-6">
                {user && (user.role === "admin" || user.role === "super_admin") ? (
                  <Link
                    to="/admin-dashboard"
                    onClick={() => setIsOpen(false)}
                    className="block bg-blue-50 rounded-xl p-4 border border-blue-100"
                  >
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                      Welcome
                    </p>
                    <p className="text-lg font-black text-[#2b4299] leading-tight">
                      Admin
                    </p>
                    <p className="text-[12px] font-bold text-[#0070cd] mt-2">
                      Go to Dashboard →
                    </p>
                  </Link>
                ) : user ? (
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
                      Welcome
                    </p>
                    <p className="text-lg font-black text-[#2b4299] mb-3 leading-tight">
                      {user.firstName} {user.lastName}
                    </p>
                    <div className="flex flex-col gap-2.5">
                      <Link
                        to="/my-bookings"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 text-[13px] font-bold text-[#0070cd]"
                      >
                        <Calendar size={14} /> My Bookings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-[13px] font-bold text-red-500"
                      >
                        <LogOut size={14} /> Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Link
                      to="/signin"
                      onClick={() => setIsOpen(false)}
                      className="flex-1 text-center bg-[#0070cd] text-white text-[12px] font-bold py-2.5 rounded-full border border-[#0070cd] hover:bg-white hover:text-[#0070cd] transition-all"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsOpen(false)}
                      className="flex-1 text-center bg-[#0070cd] text-white text-[12px] font-bold py-2.5 rounded-full border border-[#0070cd] hover:bg-white hover:text-[#0070cd] transition-all"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>

              <nav className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-[16px] font-medium flex justify-between items-center transition-all px-4 py-3 rounded-r-lg ${
                      isActive(link.href)
                        ? "text-[#2b4299] bg-blue-50 border-l-4 border-[#2b4299]"
                        : "text-[#334155] border-l-4 border-transparent hover:bg-gray-50"
                    }`}
                  >
                    {link.name}
                    <ChevronRight
                      size={16}
                      className={
                        isActive(link.href) ? "opacity-100" : "opacity-0"
                      }
                    />
                  </Link>
                ))}
              </nav>

              <div className="mt-8 flex gap-2 px-4">
                <Link
                  to="/book-appointment"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 bg-[#0070cd] text-white py-3 rounded-full text-[11px] font-bold flex items-center justify-center gap-1 border border-[#0070cd] hover:bg-white hover:text-[#0070cd] transition-all text-center"
                >
                  <Calendar size={14} /> Book Appointment
                </Link>
                <Link
                  to="/home-sampling"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 bg-[#0070cd] text-white py-3 rounded-full text-[11px] font-bold flex items-center justify-center gap-1 border border-[#0070cd] hover:bg-white hover:text-[#0070cd] transition-all text-center"
                >
                  <Home size={14} /> Home Sample
                </Link>
              </div>

              <div className="mt-auto pt-8">
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="bg-[#2b4299] p-2 rounded-lg text-white">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 font-bold uppercase">
                      Emergency Call
                    </p>
                    <p className="text-md font-black text-[#2b4299]">
                      0300-0000000
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {isOpen && (
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 xl:hidden"
              onClick={() => setIsOpen(false)}
            />
          )}
        </>
      )}

      <FeedbackModal
        isOpen={showFeedback}
        onClose={() => setShowFeedback(false)}
      />
    </nav>
  );
};

export default Navbar;
