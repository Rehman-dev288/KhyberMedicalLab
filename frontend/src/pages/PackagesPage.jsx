import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

// Importing Assets
import contactBg from "../assets/home14.jpg";
import home24 from "../assets/home24.jpg";
import home25 from "../assets/home25.jpg";
import home26 from "../assets/home26.jpg";
import home27 from "../assets/home27.jpg";
import home28 from "../assets/home28.jpg";

const PackagesPage = () => {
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
              Our Packages
            </motion.h1>
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link
                to="/"
                className="hover:text-blue-200 transition-colors flex items-center gap-1"
              >
                <Home size={18} /> Home
              </Link>
              <ChevronRight size={16} /> <span>Test Packages</span>
            </nav>
          </div>
        </div>
      </div>
      {/* --- INTRO HEADER --- */}
      <section className="pt-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-black text-[#063089] leading-tight mb-8"
          >
            Affordable Health Checkups
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-600 text-lg max-w-3xl mx-auto"
          >
            Choose from our expertly curated health packages designed for your
            complete well-being. Quality diagnostics at the best prices in Dera
            Ismail Khan.
          </motion.p>
        </div>
      </section>

      {/* --- DETAILED PACKAGES GRID --- */}
      <div className="pb-20">
        <section className="py-16 px-6 max-w-[1264px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={home24}
              alt="Lab"
              className="w-full h-[500px] object-contain rounded-3xl shadow-2xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h5 className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
              Test packages
            </h5>
            <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight">
              The right treatment begins with the right diagnosis.
            </h2>
            <p className="text-[#334155] text-lg leading-relaxed">
              In healthcare, accuracy is everything. At our medical lab, we
              believe that every effective treatment plan starts with a precise
              understanding of the problem. That’s why we’re committed to
              delivering reliable, timely, and high-quality diagnostic services
              — empowering your doctor with the insights they need to guide your
              care with confidence.
            </p>
          </motion.div>
        </section>

        <section className="py-16 px-6 max-w-[1264px] mx-auto grid lg:grid-cols-2 gap-16 items-center bg-gray-50/50">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:order-1 order-2"
          >
            <h5 className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
              Test packages
            </h5>
            <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight">
              Diabetic Health Profile – Stay Ahead with Smart Screening
            </h2>
            <p className="text-[#334155] text-lg leading-relaxed">
              Managing diabetes is about more than just monitoring blood sugar.
              Our Diabetic Health Profile package is designed to give a complete
              picture of your overall health. This comprehensive set of tests
              includes Lipid Profile, Urine C/E, TSH (Thyroid Stimulating
              Hormone), and Liver Function Tests — all essential in identifying
              complications early and supporting effective management of
              diabetes. Whether you’re newly diagnosed or keeping your condition
              in check, this package helps you and your doctor make informed
              decisions every step of the way.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:order-2 order-1"
          >
            <img
              src={home25}
              alt="Diabetic"
              className="w-full h-[500px] object-contain rounded-3xl shadow-2xl"
            />
          </motion.div>
        </section>

        <section className="py-16 px-6 max-w-[1264px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={home26}
              alt="Bone Health"
              className="w-full h-[500px] object-contain rounded-3xl shadow-2xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h5 className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
              Test packages
            </h5>
            <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight">
              Bone Health Package – Build a Stronger Foundation
            </h2>
            <p className="text-[#334155] text-lg leading-relaxed">
              Your bones do more than just support your body — they protect
              vital organs and keep you moving. Our Bone Health Package is
              designed to assess the key markers that influence bone strength
              and density. With tests including Vitamin D3, Phosphate, Calcium,
              and TSH, this package helps detect deficiencies or hormonal
              imbalances that can lead to bone loss or weakness. Whether you’re
              at risk for osteoporosis or just taking preventive steps, this
              screening offers valuable insights for maintaining lifelong bone
              health.
            </p>
          </motion.div>
        </section>

        <section className="py-16 px-6 max-w-[1264px] mx-auto grid lg:grid-cols-2 gap-16 items-center bg-gray-50/50">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:order-1 order-2"
          >
            <h5 className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
              Test packages
            </h5>
            <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight">
              Executive Health Package (Male) – Prioritize Your Health
            </h2>
            <p className="text-[#334155] text-lg leading-relaxed">
              In today’s fast-paced world, staying healthy isn’t just important
              — it’s essential. Our Executive Health Package for men is a
              comprehensive check-up tailored for busy professionals who want to
              stay ahead of potential health risks. This package includes vital
              tests such as Complete Blood Count (CBC), Random Blood Sugar,
              Liver Function Tests (LFTs), Renal Function Tests, and more —
              covering key aspects of your overall wellness. Whether you’re
              managing stress, lifestyle factors, or just taking charge of your
              long-term health, this package offers a clear picture to help you
              stay at your best.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:order-2 order-1"
          >
            <img
              src={home27}
              alt="Male"
              className="w-full h-[500px] object-contain rounded-3xl shadow-2xl"
            />
          </motion.div>
        </section>

        <section className="py-16 px-6 max-w-[1264px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={home28}
              alt="Female"
              className="w-full h-[500px] object-contain rounded-3xl shadow-2xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h5 className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
              Test packages
            </h5>
            <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight">
              Executive Health Package (Female) – Your Health Deserves Priority
            </h2>
            <p className="text-[#334155] text-lg leading-relaxed">
              A woman’s body has unique health needs that deserve careful
              attention. Our Executive Health Package for women offers a
              well-rounded assessment to help detect early signs of health
              issues and support proactive care. This package includes essential
              tests such as Complete Blood Count (CBC), Random Blood Sugar,
              Liver Function Tests (LFTs), Renal Function Tests, and more — all
              chosen to give a holistic view of your internal health. Whether
              you’re balancing career, family, or self-care, this package helps
              ensure your well-being is never left behind.
            </p>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default PackagesPage;
