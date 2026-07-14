import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  Beaker,
  Activity,
  ShieldAlert,
  Microscope,
  Dna,
  Heart,
  Thermometer,
  Droplets,
  Stethoscope,
  Syringe,
  ClipboardCheck,
  Home,
  ChevronRight,
  FlaskConical,
  Pill,
  Brain,
  Baby,
  X,
  Phone,
  Calendar,
  MessageCircle,
} from "lucide-react";

import home23 from "../assets/home23.jpg";

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

// 2. Complete 18 Services Names and Small Descriptions
const services = [
  {
    name: "Hematology",
    icon: <Droplets />,
    desc: "Comprehensive evaluation of blood components to diagnose anemia and clotting disorders.",
  },
  {
    name: "Biochemistry",
    icon: <Beaker />,
    desc: "Quantitative analysis of body fluids to monitor metabolic health and organ processes.",
  },
  {
    name: "Microbiology",
    icon: <Microscope />,
    desc: "Identification of pathogenic microorganisms including bacteria and fungi using cultures.",
  },
  {
    name: "Immunology",
    icon: <ShieldAlert />,
    desc: "Advanced screening of the immune system to detect autoimmune conditions and antibodies.",
  },
  {
    name: "Molecular",
    icon: <Dna />,
    desc: "High-precision DNA and RNA analysis for genetic screening and viral load monitoring.",
  },
  {
    name: "Cancer Markers",
    icon: <Activity />,
    desc: "Early-stage oncological screening using specific protein markers to monitor tumor presence.",
  },
  {
    name: "Hormones",
    icon: <FlaskConical />,
    desc: "Detailed endocrine profiling to evaluate reproductive health and hormonal imbalances.",
  },
  {
    name: "Thyroid",
    icon: <Thermometer />,
    desc: "Full spectrum analysis of T3, T4, and TSH levels to diagnose thyroid irregularities.",
  },
  {
    name: "Cardiac",
    icon: <Heart />,
    desc: "Rapid assessment of heart health through specialized enzyme markers like Troponin.",
  },
  {
    name: "Diabetes",
    icon: <Activity />,
    desc: "Continuous glucose monitoring and HbA1c testing for long-term glycemic control.",
  },
  {
    name: "Liver Tests",
    icon: <Pill />,
    desc: "Comprehensive panel evaluating ALT, AST, and Bilirubin levels to assess hepatic health.",
  },
  {
    name: "Kidney",
    icon: <Stethoscope />,
    desc: "Renal profile assessing Urea and Creatinine to monitor filtration efficiency.",
  },
  {
    name: "Vitamins",
    icon: <Syringe />,
    desc: "Accurate quantification of essential nutrient levels like Vitamin D and B12.",
  },
  {
    name: "Allergy",
    icon: <ShieldAlert />,
    desc: "Identification of environmental and dietary hypersensitivity triggers through IgE screening.",
  },
  {
    name: "Infertility Tests",
    icon: <Baby />,
    desc: "Specialized diagnostic assessments of reproductive biomarkers to evaluate fertility potential.",
  },
  {
    name: "Urine & Stool Analysis",
    icon: <ClipboardCheck />,
    desc: "Clinical examinations of samples to detect infections and digestive system health.",
  },
  {
    name: "Abuse Drugs Screening",
    icon: <FlaskConical />,
    desc: "Toxicological screening for controlled substances with high-precision results.",
  },
  {
    name: "Genetic Counseling",
    icon: <Brain />,
    desc: "Expert clinical guidance on inherited disorders and personalized risk assessment.",
  },
];

{
  /* --- Sample Service Details Section --- */
}
const ServiceModal = ({ isOpen, onClose, service }) => {
  if (!service) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* --- BACKDROP --- */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* --- MODAL WINDOW --- */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* --- HEADER --- */}
            <div className="bg-[#0070cd] px-8 py-5 md:px-12 md:py-6 relative w-full border-b border-white/10">
              <button
                onClick={onClose}
                className="absolute top-1/2 -translate-y-1/2 right-6 md:right-8 p-2 rounded-full hover:bg-white/20 transition-all duration-300 text-white/80 hover:text-white"
              >
                <X size={28} />
              </button>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/30 shrink-0">
                  {React.cloneElement(service.icon, { size: 28 })}
                </div>
                <div>
                  <h4 className="text-white/60 uppercase tracking-[0.2em] text-[10px] font-bold">
                    Service Details
                  </h4>
                  <h2 className="text-xl md:text-3xl font-black text-white uppercase leading-tight tracking-tight">
                    {service.name}
                  </h2>
                </div>
              </div>
            </div>

            {/* --- CONTENT AREA  --- */}
            <div className="flex-1 overflow-y-auto p-8 md:p-14 bg-white">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex items-center gap-2 text-[#0070cd] font-bold text-xs uppercase tracking-widest">
                  <ChevronRight size={18} /> Detailed Overview
                </div>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed text-justify">
                  {service.desc} Our diagnostic center provides state-of-the-art
                  testing for {service.name}. Using international protocols and
                  automated systems, we ensure that every report is
                  double-checked by our expert pathologists for 100% accuracy
                  and fast turnaround time. We prioritize patient care and
                  precision above all.
                </p>

                <div className="bg-gray-50 p-6 md:p-10 rounded-3xl border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-4">
                    <h5 className="font-bold text-[#063089] text-xl">
                      Why Choose Us?
                    </h5>
                    <ul className="text-sm md:text-base text-gray-500 space-y-3 font-medium">
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-[#0070cd] rounded-full" />{" "}
                        Home Sample Collection Available
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-[#0070cd] rounded-full" />{" "}
                        Online Reports accessible 24/7
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-[#0070cd] rounded-full" />{" "}
                        Certified Clinical Pathologists
                      </li>
                    </ul>
                  </div>
                  <div className="hidden md:block opacity-10 text-[#0070cd]">
                    {React.cloneElement(service.icon, { size: 140 })}
                  </div>
                </div>
              </div>
            </div>

            {/* --- FOOTER  --- */}
            <div className="bg-[#0a1128] px-6 py-3 md:px-10 md:py-4 w-full border-t border-white/10">
              <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
                <p className="text-white/80 font-medium text-sm md:text-base italic shrink-0">
                  For an appointment and to get this service:
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
                  <a
                    href="tel:+92300000000"
                    className="flex items-center justify-center gap-2 bg-[#063089] text-white hover:bg-white hover:text-[#063089] transition-all duration-500 px-5 py-2 rounded-full font-bold shadow-md border border-transparent text-sm shrink-0 min-w-[130px]"
                  >
                    <Phone size={16} /> Call Now
                  </a>

                  <a
                    href="https://wa.me/92300000000"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] text-white hover:bg-white hover:text-[#25D366] transition-all duration-500 px-5 py-2.5 rounded-full font-bold shadow-md text-sm shrink-0 min-w-[140px]"
                  >
                    <svg
                      className="w-[18px] h-[18px] fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat Now
                  </a>
                  <Link
                    to="/book-appointment"
                    className="flex items-center justify-center gap-2 bg-[#0070cd] text-white px-5 py-2 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-[#0070cd] transition-all duration-500 shadow-lg border border-white/10 text-sm shrink-0 min-w-[130px]"
                  >
                    <Calendar size={18} /> Book Appointment Now
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.openService) {
      const matched = services.find(
        (s) =>
          s.name.toLowerCase() === location.state.openService.toLowerCase(),
      );
      if (matched) {
        setSelectedService(matched);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden pt-[80px]">
      {/* --- HERO SECTION --- */}
      <div className="relative h-[340px] md:h-[390px] w-full flex items-center overflow-hidden">
        {/* Modal Render */}
        <ServiceModal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          service={selectedService}
        />
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url(${home23})`,
            backgroundPosition: "center 20%",
            backgroundRepeat: "no-repeat",
          }}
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
              Our Services
            </motion.h1>
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link
                to="/"
                className="hover:text-blue-200 transition-colors flex items-center gap-1"
              >
                <Home size={18} /> Home
              </Link>
              <ChevronRight size={16} /> <span>Services</span>
            </nav>
          </div>
        </div>
      </div>
      {/* --- SERVICES CONTENT SECTION --- */}
      <section className="py-20 px-6 md:px-12">
        <div className="text-center mb-16 space-y-4">
          <motion.h4
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[#0070cd] font-bold uppercase tracking-widest text-sm"
          >
            Check Out Our Services
          </motion.h4>

          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-black text-[#063089] leading-tight"
          >
            Comprehensive Diagnostic Solutions
          </motion.h2>
        </div>

        {/* Description Paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full"
        >
          <p className="text-gray-600 leading-relaxed text-lg md:text-xl text-justify md:text-center">
            We offer a wide range of laboratory testing services designed to
            meet all your health and diagnostic needs. From routine blood tests
            and hormone analysis to specialized screenings for infectious
            diseases, cancer markers, and organ function assessments, our
            state-of-the-art facility ensures accuracy and reliability. With a
            team of expert professionals and cutting-edge technology, we are
            committed to delivering fast, precise, and comprehensive results.
            Whether you need preventive health screenings or advanced diagnostic
            tests, we provide high-quality services tailored to support your
            well-being. Explore our offerings and take a step toward better
            health today!
          </p>
        </motion.div>
      </section>

      {/* --- GRID SECTION --- */}
      <section className="pb-24 px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12 mt-10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedService(service)}
              className="relative group bg-white p-10 pt-16 border border-gray-100 shadow-sm transition-all duration-500 cursor-pointer hover:shadow-2xl"
            >
              <div className="absolute -top-0 left-8 transform -translate-y-1/2 w-16 h-16 bg-[#0070cd] flex items-center justify-center text-white shadow-xl z-20 group-hover:bg-[#063089] transition-all duration-500 rounded-sm">
                {React.cloneElement(service.icon, { size: 32 })}
              </div>
              <div className="absolute -bottom-6 -right-6 text-gray-100 opacity-0 group-hover:opacity-20 group-hover:-translate-y-10 group-hover:-translate-x-4 transition-all duration-700 pointer-events-none scale-[4]">
                {service.icon}
              </div>
              {/* --- CONTENT --- */}
              <div className="relative z-10 mt-4">
                <h3 className="text-2xl font-black text-[#063089] mb-4 uppercase tracking-tight group-hover:text-[#0070cd] transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base group-hover:text-gray-700 transition-colors">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
