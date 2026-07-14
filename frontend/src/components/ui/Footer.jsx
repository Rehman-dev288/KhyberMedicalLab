import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Microscope } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import home11 from "../../assets/home11.jpg";
import FeedbackModal from "./FeedbackModal";

const Footer = ({ setActivePage }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showFeedback, setShowFeedback] = useState(false);

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Give Feedback", href: "/feedback" },
  ];

  const handleHomeClick = (e, href) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
    if (setActivePage) setActivePage("Home");
  };
  // Add your social media links here
  const socialIcons = [
    {
      name: "YouTube",
      href: "#",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "#",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-2.201c0-1.13.273-1.999 1.834-1.999h2.166v-4.136c-.371-.049-1.642-.164-3.122-.164-3.089 0-5.204 1.886-5.204 5.231v3.269z" />
        </svg>
      ),
    },
    {
      name: "TikTok",
      href: "#",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 16 16">
          <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "#",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12c0-3.403 2.759-6.162 6.162-6.162 3.403 0 6.162 2.759 6.162 6.162 0 3.403-2.759 6.162-6.162 6.162-3.403 0-6.162-2.759-6.162-6.162zm9.861 0c0-2.109-1.71-3.819-3.819-3.819-2.109 0-3.819 1.71-3.819 3.819 0 2.109 1.71 3.819 3.819 3.819 2.109 0 3.819-1.71 3.819-3.819zM17.989 5.742c0 .795.645 1.44 1.44 1.44.795 0 1.44-.645 1.44-1.44 0-.795-.645-1.44-1.44-1.44-.795 0-1.44.645-1.44 1.44z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "#",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "#",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-[#0a1128] text-white pt-16 pb-8 overflow-hidden">
      <div
        className="absolute right-0 bottom-0 w-1/3 h-full z-0 pointer-events-none opacity-10 hidden lg:block"
        style={{
          backgroundImage: `url(${home11})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right bottom",
        }}
      />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          <div className="lg:pl-12">
            {" "}
            <h3 className="text-xl font-bold mb-8 relative inline-block uppercase tracking-wider">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-[3px] bg-[#0070cd]"></span>
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={(e) => {
                      if (link.name === "Give Feedback") {
                        e.preventDefault();
                        setShowFeedback(true);
                      } else if (link.name === "Home") {
                        handleHomeClick(e);
                      } else {
                        window.scrollTo(0, 0);
                      }
                    }}
                    className="text-gray-300 hover:text-[#0070cd] transition-all duration-300 relative group text-sm font-medium"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#0070cd] transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Section 2: Contact Info (Center) */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold relative inline-block uppercase tracking-wider">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-1/2 h-[3px] bg-[#0070cd]"></span>
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-300">
                <MapPin className="text-[#0070cd] shrink-0" size={22} />
                <span className="text-sm leading-relaxed">
                  House No 123, Street No-4 Dera Ismail Khan, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-4 text-gray-300">
                <Phone className="text-[#0070cd] shrink-0" size={22} />
                <span className="text-sm">0300-0000000</span>
              </li>
              <li className="flex items-center gap-4 text-gray-300">
                <Mail className="text-[#0070cd] shrink-0" size={22} />
                <span className="text-sm">khybermedlab@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 text-gray-300">
                <Clock className="text-[#0070cd] shrink-0" size={22} />
                <span className="text-sm">Working Hours 24/7</span>
              </li>
            </ul>
          </div>

          {/* Section 3: Appointment Box & WhatsApp */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold relative inline-block uppercase tracking-wider">
              Make an Appointment
              <span className="absolute -bottom-2 left-0 w-1/2 h-[3px] bg-[#0070cd]"></span>
            </h3>

            {/* Description Text */}
            <li className="flex items-start gap-4 text-gray-300">
              <span className="text-sm">
                {" "}
                Getting an accurate diagnosis can be one of the most impactful
                experiences that you can have.
              </span>
            </li>

            {/* Add your Phone Link Here Button */}
            <div className="bg-[#1e3a8a] hover:bg-white hover:text-[#1e3a8a] transition-all duration-300 rounded-lg p-4 flex items-center justify-center gap-3 cursor-pointer group shadow-lg">
              <Phone size={20} className="group-hover:text-[#1e3a8a]" />
              <span className="font-bold text-lg tracking-wider">
                Phone Call
              </span>
            </div>

            {/* Add Your WhatsApp No Here */}
            <a
              href="https://wa.me/923416122867"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-white hover:text-[#25D366] transition-all duration-300 rounded-lg p-4 flex items-center justify-center gap-3 cursor-pointer group shadow-lg"
            >
              <svg
                className="w-6 h-6 fill-current group-hover:text-[#25D366]"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="font-bold text-lg tracking-wider">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Footer Area */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-2">
            <div className="flex flex-col items-center md:items-start gap-4">
              {/* Logo Section */}

              <Link
                to="/"
                className="flex items-center gap-2 shrink-0 group"
                onClick={(e) => handleHomeClick(e, "/")}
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
              </Link>

              <p className="text-sm text-gray-500">
                Copyright © 2026 Khyber Medical Lab. All Rights Reserved.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-full text-gray-400 transition-all duration-300 hover:bg-[#0070cd] hover:text-white transform hover:scale-110"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex justify-center w-full mt-2">
            <div className="flex items-center gap-2 text-[10px] md:text-xs bg-gray-900/30 px-3 py-1.5 rounded-full border border-gray-800/50 opacity-80 hover:opacity-100 transition-opacity">
              <svg
                className="w-3 h-3 fill-current text-[#0070cd]"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="text-gray-500">Developed By</span>
              <a
                href="https://github.com/Rehman-dev288"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 font-bold hover:text-[#0070cd] transition-colors italic tracking-wide"
              >
                Rehman-dev288
              </a>
            </div>
          </div>
        </div>
      </div>
      <FeedbackModal
        isOpen={showFeedback}
        onClose={() => setShowFeedback(false)}
      />
    </footer>
  );
};

export default Footer;
