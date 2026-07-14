import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

import home23 from "../assets/home23.jpg";

const CertifiedPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden pt-[80px]">
      {/* --- HERO SECTION --- */}
      <div className="relative h-[340px] md:h-[390px] w-full flex items-center overflow-hidden">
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
              Certified
            </motion.h1>
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link
                to="/"
                className="hover:text-blue-200 transition-colors flex items-center gap-1"
              >
                <Home size={18} /> Home
              </Link>
              <ChevronRight size={16} /> <span>Certified</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-black text-[#063089] leading-tight mb-8"
          >
            Our Professional Affiliations
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full"
          >
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              We are proud to be recognized and certified by leading national
              and international healthcare authorities, ensuring the highest
              standards of diagnostic accuracy.
            </p>
          </motion.div>
        </div>
        {/* Placeholder for Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Certifications images and details will be added here */}
        </div>
      </section>
    </div>
  );
};

export default CertifiedPage;
