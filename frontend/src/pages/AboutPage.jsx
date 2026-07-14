import { React, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, ChevronRight, Play, CheckCircle2, Plus, X } from "lucide-react";
import { FiTarget, FiUserCheck, FiClock, FiSettings } from "react-icons/fi";

import contactBg from "../assets/home14.jpg";
import home15 from "../assets/home15.jpg";
import home16 from "../assets/home16.jpg";
import home17 from "../assets/home17.jpg";
import home18 from "../assets/home18.jpg";
import home19 from "../assets/home19.jpg";
import home20 from "../assets/home20.jpg";
import home21 from "../assets/home21.jpg";
import home22 from "../assets/home22.jpg";
import VideoModal from "../components/ui/VideoModal";

const AboutPage = () => {
  const [activeIdx, setActiveIdx] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const faqs = [
    {
      q: "What types of tests are available at your lab?",
      a: "We offer a wide range of tests, including routine blood tests, hormonal tests, infectious disease screening, microbiology tests, and specialized diagnostics like tumor markers and kidney function tests.",
    },
    {
      q: "How long does it take to receive test results?",
      a: "Turnaround times vary depending on the test, but most routine tests are completed within 24–48 hours. Specialized tests may take longer.",
    },
    {
      q: "Do I need an appointment for lab testing?",
      a: "While walk-ins are welcome, we recommend scheduling an appointment for faster service and minimal wait times.",
    },
  ];

  const reasons = [
    {
      id: 1,
      icon: <FiTarget size={30} />,
      title: "Quality Diagnostic Testing",
      description:
        "We provide highly accurate and reliable lab results, ensuring precise medical assessments for effective patient care.",
    },
    {
      id: 2,
      icon: <FiUserCheck size={30} />,
      title: "Highly Trained Experts",
      description:
        "Our team consists of certified pathologists and skilled technologists dedicated to maintaining professional standards.",
    },
    {
      id: 3,
      icon: <FiClock size={30} />,
      title: "Fast & Efficient Processing",
      description:
        "We utilize advanced technology to deliver quick turnaround times for tests, supporting timely medical decisions.",
    },
    {
      id: 4,
      icon: <FiSettings size={30} />,
      title: "Comprehensive Test Menu",
      description:
        "We offer a wide range of diagnostic tests, from routine screenings to specialized medical analysis, all under one roof.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };
  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden pt-[80px]">
      {/* --- HERO SECTION --- */}
      <div className="relative h-[340px] md:h-[390px] w-full flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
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
              className="text-4xl md:text-6xl font-black"
            >
              About Us
            </motion.h1>
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link
                to="/"
                className="hover:text-blue-200 transition-colors flex items-center gap-1"
              >
                <Home size={18} /> Home
              </Link>
              <ChevronRight size={16} /> <span>About Us</span>
            </nav>
          </div>
        </div>
      </div>

      {/* --- ABOUT SECTION --- */}
      <section className="py-32 md:py-40 px-6 max-w-[1264px] mx-auto grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative grid grid-cols-2 gap-4"
        >
          <img
            src={home15}
            alt="Lab"
            className="w-full h-[500px] object-cover rounded-sm shadow-md"
          />
          <div className="flex flex-col gap-4">
            <img
              src={home16}
              alt="Lab"
              className="w-full h-[242px] object-cover rounded-sm shadow-md"
            />
            <img
              src={home17}
              alt="Lab"
              className="w-full h-[242px] object-cover rounded-sm shadow-md"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#0070cd] -z-10 rounded-sm opacity-20" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-6">
            <h5 className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
              About Khyber Medical Lab
            </h5>
            <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight">
              We are A Modern <br /> Research Medical Laboratory
            </h2>
            <p className="text-[#334155] text-[16px] leading-[28px] font-normal">
              At Khyber Medical Lab, we provide reliable and high-quality
              diagnostic services. Located in Dera Ismail Khan, our lab is
              equipped with state-of-the-art technology and managed by
              experienced professionals. We are committed to providing accurate
              and timely results to ensure the best care for our community.
              Trust us for all your medical testing needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 pt-2">
              {[
                "State-of-the-Art Equipment",
                "Highly Trained Experts",
                "Strict Quality Control",
                "Fast & Efficient Processing",
                "Comprehensive Testing",
                "Customer Support",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-[#063089] font-bold text-sm"
                >
                  <CheckCircle2 size={20} className="text-[#0070cd] shrink-0" />
                  <span className="tracking-tight">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-20 mb-8 h-[1px] w-full bg-gray-200" />
          </div>
        </motion.div>
      </section>
      <section className="relative pt-0 pb-0 px-6 overflow-hidden bg-[#f4f7fa]">
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%">
            <pattern
              id="simple-capsules"
              x="0"
              y="0"
              width="200"
              height="200"
              patternUnits="userSpaceOnUse"
            >
              <rect
                x="50"
                y="50"
                width="12"
                height="35"
                rx="6"
                fill="#0070cd"
                transform="rotate(30 56 67)"
              >
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0,0; 0,30; 0,0"
                  dur="8s"
                  repeatCount="indefinite"
                />
              </rect>
              <rect
                x="150"
                y="120"
                width="10"
                height="30"
                rx="5"
                fill="#063089"
                transform="rotate(-15 155 135)"
              >
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0,0; 0,-40; 0,0"
                  dur="10s"
                  repeatCount="indefinite"
                />
              </rect>
            </pattern>
            <rect width="100%" height="100%" fill="url(#simple-capsules)" />
          </svg>
        </div>

        <div className="max-w-[1200px] mx-auto relative z-10 pt-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span
                className="text-[#0070cd] font-bold uppercase tracking-widest text-sm cursor-pointer hover:underline"
                onClick={() => setVideoOpen(true)}
              >
                How We Work
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight mt-2">
                Our Working Process
              </h2>
            </div>

            <div
              className="flex items-center gap-4 group cursor-pointer pr-4"
              onClick={() => setVideoOpen(true)}
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#0070cd] animate-ping opacity-20 group-hover:opacity-40" />
                <div className="relative w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center transition-all duration-500 border border-gray-100 group-hover:scale-110">
                  <Play
                    size={22}
                    fill="currentColor"
                    className="text-[#0070cd] ml-1"
                  />
                </div>
              </div>
              <span className="font-bold text-xs tracking-[0.2em] text-[#063089] group-hover:text-[#0070cd] transition-colors duration-500 uppercase pb-1 border-b border-transparent group-hover:border-[#0070cd]">
                WORK VIDEO
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative pb-40 items-start">
            {[
              {
                title: "Clients Projects",
                desc: "Managing and developing tailored solutions for client needs.",
              },
              {
                title: "General Proposal",
                desc: "Crafting comprehensive proposals outlining project scope and objectives.",
              },
              {
                title: "Testing Begins",
                desc: "Initiating rigorous testing to ensure quality and performance.",
              },
              {
                title: "Reports Delivered",
                desc: "Providing detailed insights and results for informed decision-making.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                // Animation Settings
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
                className="relative flex flex-col items-center group"
              >
                {i !== 3 && (
                  <div className="hidden lg:block absolute top-[-10px] left-[100%] w-32 z-20 -translate-x-1/2">
                    <svg
                      width="100%"
                      height="60"
                      viewBox="0 0 120 60"
                      fill="none"
                      className="text-black/20 group-hover:text-[#0070cd] transition-all duration-500"
                    >
                      <path
                        d="M10 50 Q 60 0 108 48"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray="6 8"
                      />

                      <path
                        d="M106 34 L110 48 L98 56"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
                <div className="w-24 h-24 border-2 border-dashed border-[#0070cd] rounded-full flex items-center justify-center text-[#0070cd] text-3xl font-black mb-6 bg-white shadow-sm transition-transform duration-700 group-hover:rotate-[360deg] shrink-0 z-30">
                  0{i + 1}
                </div>
                <div className="text-center h-full">
                  <h4 className="font-bold text-lg text-black group-hover:text-[#0070cd] transition-colors duration-300 mb-3">
                    {step.title}
                  </h4>
                  <p className="text-sm text-gray-500 leading-relaxed px-2">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative h-[650px] w-full flex items-start justify-center text-center overflow-hidden">
        <img
          src={home18}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Banner"
        />
        <div className="absolute inset-0 bg-[#063089]/30 backdrop-blur-[0.5px]" />

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-white max-w-5xl px-6 flex flex-col items-center mt-32 w-full"
        >
          <h5 className="font-bold uppercase tracking-[0.4em] text-sm mb-6 text-white drop-shadow-md bg-white/10 px-4 py-1 rounded-full">
            Best Testing Service
          </h5>
          <h2 className="text-3xl md:text-5xl font-black mb-8 leading-[1.1] drop-shadow-lg">
            We Provide All Aspects Of Lab Testing
          </h2>
          <p className="text-xl opacity-95 max-w-2xl mx-auto font-medium drop-shadow-md leading-relaxed">
            Offering a complete range of diagnostic tests, from routine
            screenings to advanced medical analyses, ensuring accurate and
            reliable health assessments.
          </p>
        </motion.div>
      </div>

      {/* --- SERVICES GRID --- */}
      <section className="grid md:grid-cols-3 gap-8 px-6 pb-20 max-w-[1300px] mx-auto -mt-32 relative z-20">
        {[
          {
            img: home19,
            title: "Infectious Disease Testing",
            desc: "Fast and accurate screening for viral and bacterial infections to ensure early diagnosis and treatment.",
          },
          {
            img: home20,
            title: "Microbiology Tests",
            desc: "Accurate detection of bacteria, viruses, and fungi for effective diagnosis and treatment.",
          },
          {
            img: home21,
            title: "Urine & Stool Analysis",
            desc: "Essential lab tests to monitor kidney function, gut health, and detect infections early.",
          },
        ].map((service, i) => (
          <motion.div
            key={i}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: i * 0.2,
            }}
            className="group bg-white overflow-hidden shadow-2xl rounded-sm"
          >
            <div className="overflow-hidden h-[300px]">
              <img
                src={service.img}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt={service.title}
              />
            </div>
            <div className="p-10 transition-all duration-300 group-hover:bg-white">
              <h4 className="text-xl font-black text-black group-hover:text-[#0070cd] transition-colors mb-4 uppercase tracking-tight">
                {service.title}
              </h4>
              <p className="text-gray-500 leading-relaxed">{service.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-[1264px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <span className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
                CLIENTS QUESTIONS
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-[#063089] leading-tight mt-2">
                Related Question
              </h2>
              <p className="text-gray-500 mt-4 font-medium">
                The Most Frequent Questions asked by the clients!
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="transition-all duration-300 rounded-sm bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                    className={`w-full flex items-center justify-between p-6 text-left transition-colors duration-500 ${
                      activeIdx === i
                        ? "bg-[#0070cd] text-white"
                        : "bg-white text-[#063089]"
                    }`}
                  >
                    <span className="font-bold text-lg md:text-xl pr-4">
                      {faq.q}
                    </span>
                    <div
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        activeIdx === i
                          ? "bg-white/20 text-white rotate-90"
                          : "bg-gray-100 text-[#0070cd]"
                      }`}
                    >
                      {activeIdx === i ? <X size={20} /> : <Plus size={20} />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {activeIdx === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed text-base pt-4 bg-white">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[550px]">
              <div className="absolute -top-10 -right-8 md:-right-8 w-[180px] md:w-[280px] h-[calc(100%+80px)] bg-[#0070cd] z-0 rounded-sm opacity-100" />

              <div className="relative z-10 w-[92%] h-[500px] md:h-[650px] overflow-hidden rounded-sm shadow-2xl">
                <img
                  src={home22}
                  alt="Medical Laboratory Research"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={itemVariants}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-6xl font-black text-[#063089] leading-tight mt-2">
              Why Choose Us
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {reasons.map((reason) => (
              <motion.div
                key={reason.id}
                variants={itemVariants}
                className="bg-white p-8 rounded-lg shadow-lg border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl transition-shadow duration-300"
              >
                <div className="mb-5 text-[#0070CD] group-hover:text-[#0070CD]">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600">{reason.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        src="/videos/khyber-lab-tour.mp4"
        poster="/videos/khyber-lab-tour-poster.jpg"
        title="How Khyber Medical Lab Works"
      />
    </div>
  );
};

export default AboutPage;
