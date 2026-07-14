import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Microscope,
  Dna,
  Search,
  Play,
  Users,
  Trophy,
  FlaskConical,
  Building2,
  ChevronRight,
} from "lucide-react";
import homeImage from "../assets/home1.jpg";
import FeedbackModal from "../components/ui/FeedbackModal";
import home2 from "../assets/home2.jpg";
import home3 from "../assets/home3.jpg";
import home4 from "../assets/home4.jpg";
import home5Img from "../assets/home5.jpg";
import home6Img from "../assets/home6.jpg";
import home7Img from "../assets/home7.jpg";
import home8Img from "../assets/home8.jpg";
import home9Img from "../assets/home9.jpg";
import home10Img from "../assets/home10.jpg";
import { api } from "../services/api";
import VideoModal from "../components/ui/VideoModal";

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );

    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return <span ref={countRef}>{count}</span>;
};

const initialTestimonials = [
  {
    name: "Abdul Rehman Saleem",
    text: "We have had an outstanding experience with Khyber Medical Lab. Their expertise in research and testing is truly remarkable, providing us with highly accurate and reliable results. The team is professional, knowledgeable, and committed to delivering top-notch service. Their advanced technology and in-depth analysis have been invaluable to our projects, ensuring precision and quality at every step. We highly recommend their services to anyone in need of trustworthy and efficient research solutions!",
  },
  {
    name: "Abdul Sitar",
    text: "Khyber Medical Lab has consistently exceeded our expectations with their meticulous approach to clinical diagnostics. The accuracy of their reports and the speed of their delivery have significantly improved our workflow. It is rare to find a team so dedicated to scientific excellence and client satisfaction. Their state-of-the-art facilities and expert consultants make them the premier choice for complex medical research and specialized testing services.",
  },
  {
    name: "Mohsin",
    text: "Working with this lab has been a game-changer for our medical research initiatives. The depth of their molecular analysis and the clarity of their findings are unparalleled in the industry. Every interaction with their professional staff reflects their commitment to quality and ethical standards. We trust them implicitly for our most critical testing requirements and look forward to a long-lasting professional partnership with their exceptional team.",
  },
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const [reviews, setReviews] = useState(initialTestimonials);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!reviews || reviews.length === 0) return;

    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => {
        return (prevIndex + 1) % reviews.length;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [reviews.length]);

  const handleAddFeedback = (newFeedback) => {
    const fullNewFeedback = {
      name: newFeedback.name,
      text: newFeedback.text,
      face: null,
    };

    setReviews((prevReviews) => {
      const updatedReviews = [...prevReviews, fullNewFeedback];

      setActiveIndex(updatedReviews.length - 1);

      return updatedReviews;
    });
  };

  useEffect(() => {
    const loadFeedback = async () => {
      try {
        const { data } = await api.get("/feedback/featured");
        setReviews(
          data.map((f) => ({
            name: f.full_name,
            text: f.message,
            face: null,
          })),
        );
      } catch (e) {
        setReviews([]);
      }
    };
    loadFeedback();
  }, []);

  return (
    <div className="relative w-full bg-white font-['Roboto'] pt-[125px]">
      <section className="relative w-full max-w-[1264px] mx-auto h-[550px] md:h-[600px] overflow-visible">
        <div
          className="absolute inset-0 z-0 rounded-sm"
          style={{
            backgroundImage: `url(${homeImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-[#063089]/20 z-10 rounded-sm" />

        <div className="relative z-20 h-full flex items-center px-6 md:px-16">
          <div className="max-w-3xl flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <h5 className="text-white font-bold tracking-[0.2em] uppercase text-xs md:text-sm drop-shadow-md">
              Led by passionate experts
            </h5>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-white drop-shadow-lg">
              Khyber Medical Lab & <br className="hidden md:block" />
              Research Centre
            </h1>

            <p className="text-white text-sm md:text-lg font-medium max-w-xl leading-relaxed drop-shadow-md">
              We provide accurate & reliable medical lab testing services,
              ensuring precision, compliance with Quality Controls.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-6 pt-6">
              <Link to="/signup">
                <button className="bg-[#0070cd] hover:bg-white hover:text-[#0070cd] text-white font-bold py-4 px-10 transition-all duration-300 shadow-lg text-sm tracking-wider uppercase">
                  GET STARTED
                </button>
              </Link>

              <div
                className="flex items-center gap-3 group cursor-pointer"
                onClick={() => setVideoOpen(true)}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-white animate-ping" />
                  <div className="relative w-12 h-12 rounded-full border-2 border-white flex items-center justify-center group-hover:bg-white group-hover:text-[#0070cd] transition-all duration-500">
                    <Play
                      size={24}
                      fill="currentColor"
                      className="text-white fill-white group-hover:text-[#0070cd] group-hover:fill-[#0070cd]"
                    />
                  </div>
                </div>
                <span className="font-bold text-xs tracking-widest border-b-2 border-white pb-1 text-white uppercase">
                  How We Work
                </span>
              </div>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative md:absolute z-30 mx-6 md:mx-0 mt-[-50px] md:mt-0 md:bottom-[-160px] md:right-8 w-[calc(100%-48px)] md:w-[380px] p-8 md:p-10 text-white shadow-2xl rounded-sm"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 112, 205, 0.92), rgba(0, 112, 205, 0.92)), url(${home2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="flex items-center gap-4 border-b border-white/20 pb-4">
            <h2 className="text-5xl md:text-6xl font-black">5+</h2>
            <p className="text-sm md:text-base font-bold leading-tight uppercase">
              Years Of Research <br /> Experience
            </p>
          </div>
          <div className="mt-4">
            <h3 className="text-lg md:text-xl font-black mb-2 uppercase leading-tight">
              Accurate Testing By <br /> Expert Scientists
            </h3>
            <p className="text-xs text-white/80 leading-relaxed font-medium">
              With multi year experience we are providing top services to our
              patients ensuring each and every thing run smooths.
            </p>
          </div>
        </motion.div>
      </section>
      {/* --- FIRST SECTION --- */}
      <section className="pt-[280px] md:pt-32 pb-12 px-6">
        <div className="max-w-[1264px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex gap-4 items-start group"
          >
            <div className="flex gap-4 items-start group">
              <div className="animate-bounce-slow shrink-0">
                <Dna
                  className="text-[#2b4299]"
                  size={56}
                  strokeWidth={1.2}
                  md:size={56}
                />
              </div>
              <div>
                <h4 className="text-[20px] font-bold text-[#063089] mb-2 uppercase tracking-tight">
                  DNA Diseases
                </h4>
                <p className="text-[#334155] text-[16px] leading-[26.4px] font-normal">
                  Identify inherited disorders early with accurate genetic
                  testing and expert analysis.
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-4 items-start group"
          >
            <div className="flex gap-4 items-start group">
              <div className="animate-bounce-slow shrink-0">
                <Search
                  className="text-[#2b4299]"
                  size={56}
                  strokeWidth={1.2}
                  md:size={56}
                />
              </div>
              <div>
                <h4 className="text-[20px] font-bold text-[#063089] mb-2 uppercase tracking-tight">
                  Research Center
                </h4>
                <p className="text-[#334155] text-[16px] leading-[26.4px] font-normal">
                  Advancing medical science with innovative research and
                  cutting-edge laboratory studies.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* --- SECOND (ABOUT) SECTION --- */}
      <section className="py-20 px-6 bg-white overflow-hidden">
        <div className="max-w-[1264px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <div className="w-[85%] md:w-[450px] h-[730px] relative z-10 overflow-hidden rounded-sm shadow-xl">
                <img
                  src={home3}
                  alt="Doctor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-20 -right-4 md:right-10 w-24 md:w-32 h-[89%] bg-[#0070cd] z-0 rounded-sm" />
            </div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-6">
              <h5 className="text-[#0070cd] font-bold uppercase tracking-widest text-sm">
                About Khyber Medical Lab
              </h5>
              <h2 className="text-4xl md:text-5xl font-black text-[#063089] leading-tight">
                We are A Modern <br /> Research Medical Laboratory
              </h2>
              <p className="text-[#334155] text-[16px] leading-[26.4px] font-normal">
                At Khyber Medical Lab, we provide reliable and high-quality
                diagnostic services. Located in Dera Ismail Khan, our lab is
                equipped with state-of-the-art technology and managed by
                experienced professionals. We are committed to providing
                accurate and timely results to ensure the best care for our
                community. Trust us for all your medical testing needs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
                <div className="flex gap-4 items-start group">
                  <div className="animate-bounce-slow">
                    <Users className="text-[#2b4299]" size={40} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#063089] mb-2 uppercase tracking-tight">
                      Lab Technicians
                    </h4>
                    <p className="text-[#334155] text-[16px] leading-[26.4px] font-normal">
                      Our Lab Technicians ensure precise testing, accurate
                      analysis, and strict safety compliance.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start group">
                  <div className="animate-bounce-slow">
                    <FlaskConical className="text-[#2b4299]" size={40} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#063089] mb-2 uppercase tracking-tight">
                      Research Center
                    </h4>
                    <p className="text-[#334155] text-[16px] leading-[26.4px] font-normal">
                      Specializes in advanced analysis, innovation, and
                      scientific discoveries across various fields.
                    </p>
                  </div>
                </div>
              </div>

              {/* --- THIRD SECTION --- */}
              <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-start gap-8">
                <div className="space-y-3 flex-1">
                  {[
                    "Clinical & Medical Laboratory",
                    "Engage Marketing Automation",
                    "Learn From Customer Feedback",
                    "Exploring innovation in Lab",
                    "Customer Support Services",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-[#334155] font-normal text-sm"
                    >
                      <div className="bg-[#0070cd] rounded-full p-1">
                        <ChevronRight size={12} className="text-white" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="w-[300px] h-[180px] shrink-0 rounded-sm overflow-hidden shadow-lg border-4 border-white self-center md:self-start">
                  <img
                    src={home4}
                    alt="Square Lab"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto -m-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4 md:gap-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4 group justify-center md:justify-start">
              <div className="text-[#2b4299] shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[45px] h-[45px] md:w-[60px] md:h-[60px]"
                  viewBox="0 0 512 512"
                >
                  <path
                    fill="currentColor"
                    d="M98.398 21.146a17 17 0 0 0-4.636.521c-20.49 5.262-33.163 20.63-36.116 38.649c-2.952 18.019 2.168 38.346 12.676 58.193c20.695 39.086 63.262 77.08 117.852 85.85c-5.61-6.72-11.05-14.246-16.274-22.375c-39.008-12.57-70.021-42.344-85.67-71.899c-9.206-17.387-12.846-34.491-10.82-46.857C77.437 50.862 83.482 42.89 98.238 39.1c.065-.017.068-.034.092-.053c-.065-.143.105-.08 0 0a.7.7 0 0 0 .176.217c.527.493 1.689 2.24 2.207 5.14c1.036 5.804-.413 15.593-8.135 25.68l14.293 10.942c10.418-13.61 13.65-28.086 11.56-39.785c-1.044-5.85-3.396-11.165-7.628-15.124c-3.174-2.969-7.747-4.868-12.405-4.972zm315.204 0c-4.658.104-9.23 2.003-12.405 4.972c-4.232 3.96-6.584 9.274-7.629 15.124c-2.089 11.699 1.143 26.174 11.56 39.785l14.294-10.942c-7.722-10.087-9.171-19.876-8.135-25.68c.518-2.9 1.68-4.647 2.207-5.14a.7.7 0 0 0 .176-.217c-.105-.08.065-.143 0 0c.024.019.027.036.092.053c14.756 3.79 20.801 11.76 22.828 24.127c2.026 12.366-1.614 29.47-10.82 46.857c-15.649 29.555-46.662 59.33-85.67 71.899c-5.223 8.129-10.665 15.655-16.274 22.375c54.59-8.77 97.157-46.764 117.852-85.85c10.508-19.847 15.628-40.174 12.676-58.193c-2.953-18.02-15.626-33.387-36.116-38.649a17 17 0 0 0-4.636-.521m-276.166 7.713c2.146 36.533 16.76 83.07 36.537 120.824c10.707 20.442 22.876 38.334 34.761 50.685C220.62 212.72 232 218.858 240 218.858h32c8 0 19.38-6.138 31.266-18.49s24.054-30.243 34.761-50.685c19.777-37.755 34.39-84.29 36.537-120.824zm95.564 208v16h46v-16zm6.445 34c-2.458 25.967-12.796 57.873-24.437 76h81.984c-11.64-18.127-21.979-50.033-24.437-76zm-38.445 94v14h110v-14zm-32 32v94h174v-94zm23 23h128v48H192z"
                  />
                </svg>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-start">
                  <h3 className="text-3xl md:text-5xl font-black text-[#063089] leading-none">
                    <Counter end={120} />
                  </h3>
                  <span className="text-[#0070cd] text-xl md:text-2xl font-bold ml-1">
                    +
                  </span>
                </div>
                <p className="text-[10px] md:text-[12px] font-bold text-[#334155] uppercase mt-1 tracking-tight">
                  Awards Winning
                </p>
              </div>
            </div>

            {/* 2. Equipments */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4 group justify-center md:justify-start">
              <div className="text-[#2b4299] shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[45px] h-[45px] md:w-[60px] md:h-[60px]"
                  viewBox="0 0 48 48"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                  >
                    <path d="M22 8h4c9.941 0 18 8.059 18 18v14M24 16h2c5.523 0 10 4.477 10 10v14m-28.031.156c-.688.019-1.36.292-1.624.928C6.16 41.532 6 42.161 6 43s.16 1.468.345 1.916c.264.636.936.91 1.624.928C9.973 45.9 15.129 46 26 46s16.027-.1 18.031-.156c.688-.019 1.36-.292 1.624-.928c.185-.448.345-1.077.345-1.916s-.16-1.468-.345-1.916c-.264-.636-.936-.91-1.624-.928C42.027 40.1 36.871 40 26 40s-16.027.1-18.031.156" />
                    <path d="M12.183 23.72c.082 1.15.915 2.028 2.063 2.132c.89.08 2.125.148 3.754.148s2.864-.068 3.754-.148c1.148-.104 1.981-.983 2.063-2.132c.092-1.315.183-3.44.183-6.72s-.09-5.405-.183-6.72c-.082-1.15-.915-2.028-2.063-2.132C20.864 8.068 19.63 8 18 8s-2.864.068-3.754.148c-1.148.104-1.981.983-2.063 2.132C12.091 11.595 12 13.72 12 17s.09 5.405.183 6.72" />
                    <path d="M21.984 8.18a114 114 0 0 0-.11-3.992c-.053-1.098-.784-1.991-1.878-2.099C19.466 2.037 18.806 2 18 2c-.805 0-1.466.037-1.995.09c-1.095.107-1.825 1-1.879 2.098c-.043.896-.086 2.187-.11 3.992M36 34H10" />
                  </g>
                </svg>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-start">
                  <h3 className="text-3xl md:text-5xl font-black text-[#063089] leading-none">
                    <Counter end={579} />
                  </h3>
                  <span className="text-[#0070cd] text-xl md:text-2xl font-bold ml-1">
                    +
                  </span>
                </div>
                <p className="text-[10px] md:text-[12px] font-bold text-[#334155] uppercase mt-1 tracking-tight">
                  Our Equipments
                </p>
              </div>
            </div>

            {/* 3. Field Expertise */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4 group justify-center md:justify-start">
              <div className="text-[#2b4299] shrink-0 relative w-[45px] h-[45px] md:w-[60px] md:h-[60px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center pt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[28px] h-[28px] md:w-[38px] md:h-[38px]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-start">
                  <h3 className="text-3xl md:text-5xl font-black text-[#063089] leading-none">
                    <Counter end={342} />
                  </h3>
                  <span className="text-[#0070cd] text-xl md:text-2xl font-bold ml-1">
                    +
                  </span>
                </div>
                <p className="text-[10px] md:text-[12px] font-bold text-[#334155] uppercase mt-1 tracking-tight">
                  Field Expertise
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-4 group justify-center md:justify-start">
              <div className="text-[#2b4299] shrink-0 relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[45px] h-[45px] md:w-[60px] md:h-[60px]"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M2 22V7a1 1 0 0 1 1-1h4V2h10v4h4a1 1 0 0 1 1 1v15h-8v-5h-4v5zM4 20h4v-3H4zm0-5h4v-3H4zm12 5h4v-3h-4zm0-5h4v-3h-4zm-6 0h4v-3h-4z"
                  />
                  <path
                    d="M11 5H13M12 4V6"
                    stroke="white"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute top-[3px] left-[7px] md:top-[4px] md:left-[10px] text-white font-bold text-[8px] md:text-[12px]">
                  +
                </div>
              </div>
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-start">
                  <h3 className="text-3xl md:text-5xl font-black text-[#063089] leading-none">
                    <Counter end={231} />
                  </h3>
                  <span className="text-[#0070cd] text-xl md:text-2xl font-bold ml-1">
                    +
                  </span>
                </div>
                <p className="text-[10px] md:text-[12px] font-bold text-[#334155] uppercase mt-1 tracking-tight">
                  Industry Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* --- FOURTH SECTION --- */}
      <section className="relative py-24 px-6 bg-white overflow-hidden mt-10 border-t border-slate-50">
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(200)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-[#ef4444] opacity-[0.12]"
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                bottom: "-10px",
                left: `${Math.random() * 100}%`,
                animation: `flow-up ${Math.random() * 4 + 2}s infinite linear`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <section className="relative w-full py-8 overflow-hidden bg-white">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-0 left-[-5%] w-[400px] h-[400px] bg-[#0070cd] blur-[140px] opacity-[0.40] rounded-full animate-blob"></div>

            <div className="absolute bottom-0 right-[-5%] w-[400px] h-[400px] bg-[#0070cd] blur-[140px] opacity-[0.40] rounded-full animate-blob"></div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0070cd]/5 blur-[120px] rounded-full"></div>
          </div>

          <div className="max-w-[1100px] mx-auto relative z-10">
            <div className="text-center mb-14 space-y-6">
              <motion.h4
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[#0070cd] font-bold uppercase tracking-widest text-sm"
              >
                Our Specialties
              </motion.h4>
              <motion.h2
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-5xl font-black text-[#063089] leading-tight"
              >
                Explore Our Main Services
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
              {[
                {
                  name: "Hematology",
                  desc: "Expert blood cell analysis and diagnostic disorders.",
                },
                {
                  name: "Biochemistry",
                  desc: "Detailed chemical process and metabolic testing.",
                },
                {
                  name: "Microbiology",
                  desc: "In-depth bacterial, viral, and fungal studies.",
                },
                {
                  name: "Immunology",
                  desc: "Advanced immune system and antibody diagnostics.",
                },
                {
                  name: "Molecular",
                  desc: "Precision DNA and genetic level clinical testing.",
                },
                {
                  name: "Cancer Markers",
                  desc: "Early detection screening and oncology markers.",
                },
                {
                  name: "Hormones",
                  desc: "Endocrine balance and hormonal health profiles.",
                },
                {
                  name: "Thyroid",
                  desc: "Complete thyroid function and T3/T4/TSH analysis.",
                },
                {
                  name: "Cardiac",
                  desc: "Heart health markers and specialized enzyme tests.",
                },
                {
                  name: "Diabetes",
                  desc: "Blood sugar monitoring and long-term HbA1c tests.",
                },
                {
                  name: "Liver Tests",
                  desc: "Comprehensive liver enzymes and function panel.",
                },
                {
                  name: "Kidney",

                  desc: "Renal function, urea, and filtration diagnostics.",
                },
                {
                  name: "Vitamins",
                  desc: "Essential nutrient and vitamin deficiency levels.",
                },
                {
                  name: "Allergy",
                  desc: "Identification of sensitive allergen triggers.",
                },
              ].map((service, index) => {
                let gridSpan = "lg:col-span-3";
                if (
                  (index >= 4 && index <= 6) ||
                  (index >= 11 && index <= 13)
                ) {
                  gridSpan = "lg:col-span-4";
                }
                const isDarkBox = index % 2 === 0;

                return (
                  <div
                    key={index}
                    onClick={() =>
                      navigate("/services", {
                        state: { openService: service.name },
                      })
                    }
                    className={`group relative ${isDarkBox ? "bg-[#063089]" : "bg-[#0070cd]"} 
        p-6 rounded-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer 
        flex flex-col justify-between min-h-[150px] ${gridSpan} overflow-hidden border border-white/10 shadow-sm hover:shadow-lg`}
                  >
                    <div className="relative z-10">
                      <h3 className="text-[18px] font-bold leading-tight text-white tracking-wide">
                        {service.name}
                      </h3>
                    </div>

                    <span className="absolute top-4 right-5 text-4xl font-black text-white/10">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="relative z-10 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pb-4">
                      <p className="text-[11px] text-white/90 leading-relaxed max-w-[85%]">
                        {service.desc}
                      </p>
                    </div>

                    <div className="absolute bottom-4 right-5 transition-transform duration-300 group-hover:translate-x-1">
                      <span className="text-white text-2xl font-light">→</span>
                    </div>

                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-transparent overflow-hidden">
                      <div className="h-full bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 text-center">
              <Link to="/services">
                <button className="group inline-flex items-center gap-2 px-10 py-3.5 bg-[#063089] text-white text-sm font-bold rounded-full hover:bg-[#0070cd] transition-all transform hover:scale-105 shadow-md">
                  VIEW ALL SERVICES
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* --- FIFTH SECTION --- */}
        <section className="relative w-full py-24 bg-white overflow-visible">
          <div className="max-w-[1100px] mx-auto px-6">
            <div className="text-center mb-20 space-y-4">
              <motion.h4
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[#0070cd] font-bold uppercase tracking-widest text-sm"
              >
                Testimonial
              </motion.h4>
              <motion.h2
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-5xl font-black text-[#063089] leading-tight"
              >
                Our Happy Customers
              </motion.h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-16 items-start relative">
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full lg:w-1/2 relative"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#0070cd] rounded-full" />

                <div
                  className="pl-2 relative overflow-hidden"
                  style={{ height: "520px" }}
                >
                  {reviews.map((item, index) => {
                    const isActive = index === activeIndex;
                    const isPrevious =
                      index ===
                      (activeIndex === 0
                        ? reviews.length - 1
                        : activeIndex - 1);

                    return (
                      <div
                        key={index}
                        style={{
                          position: "absolute",
                          top: 0,
                          left: "2rem",
                          right: 0,
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",

                          transform: isActive
                            ? "translateY(0)"
                            : isPrevious
                              ? "translateY(-100%)"
                              : "translateY(100%)",

                          opacity: isActive ? 1 : 0,
                          transition:
                            "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease",
                          pointerEvents: isActive ? "auto" : "none",
                        }}
                        className="pt-10 md:pt-0"
                      >
                        <div className="flex items-center gap-4 mb-4 md:mb-6">
                          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-[#0070cd]/20 flex-shrink-0 flex items-center justify-center bg-white">
                            {item.face ? (
                              <img
                                src={item.face}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-[#0070cd] font-black text-3xl md:text-4xl uppercase">
                                {item.name ? item.name.charAt(0) : "?"}
                              </span>
                            )}
                          </div>
                          <h3 className="text-2xl font-black text-[#063089]">
                            {item.name}
                          </h3>
                        </div>

                        <p className="text-sm md:text-lg text-[#334155] text-[16px] leading-relaxed italic font-medium">
                          "{item.text}"
                        </p>
                        <div className="mt-6 md:mt-10">
                          <div className="h-[1px] w-full bg-gray-200" />

                          <div className="flex gap-2 mt-4 md:mt-6">
                            {reviews.map((_, i) => (
                              <div
                                key={i}
                                className="h-1.5 md:h-2 rounded-full transition-all duration-300"
                                style={{
                                  width: i === activeIndex ? "24px" : "8px",
                                  backgroundColor:
                                    i === activeIndex ? "#0070cd" : "#e5e7eb",
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="hidden lg:block w-1/2 sticky top-24 h-[600px]"
              >
                <div className="relative w-full h-full rounded-[24px] overflow-hidden translate-x-6 shadow-2xl">
                  <img
                    src={home9Img}
                    alt="Laboratory Specialist"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#063089]/60 to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8 p-6 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl">
                    <p className="text-white text-lg font-bold">
                      Precision You Can Trust
                    </p>
                    <p className="text-white/80 text-sm">
                      State-of-the-art diagnostic facility
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Modal Toggle Layer connected seamlessly here */}
        <FeedbackModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddFeedback={handleAddFeedback}
        />

        <section className="relative mt-20 w-full overflow-hidden bg-white">
          <div className="bg-[#063089] w-full py-16">
            <div className="max-w-[1250px] mx-auto px-6 text-center space-y-4">
              <motion.h4
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[#0070cd] font-bold uppercase tracking-widest text-sm"
              >
                Latest Research
              </motion.h4>
              <motion.h2
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-5xl font-black text-white leading-tight"
              >
                Our Latest Case Studies
              </motion.h2>
            </div>
          </div>

          <div className="w-full relative z-10">
            <div className="bg-[#063089] p-0 shadow-[0_20px_80px_rgba(6,48,137,0.25)]">
              <div className="flex flex-col md:flex-row h-[800px] md:h-[600px]">
                {[
                  { img: home5Img, text: "Innovating To End Malaria" },
                  { img: home6Img, text: "Emerging Investigator" },
                  { img: home7Img, text: "Vaccine Research" },
                  { img: home8Img, text: "Colorectal Cancer" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="relative flex-grow h-full overflow-hidden group 
              transition-all duration-700 ease-[cubic-bezier(0.4, 0, 0.2, 1)] 
              md:flex-[1] md:hover:flex-[4]
              border-b md:border-b-0 md:border-r border-white/10 last:border-0"
                  >
                    <img
                      src={item.img}
                      alt={item.text}
                      className="absolute inset-0 w-full h-full object-cover
                transition-transform duration-1000 ease-in-out group-hover:scale-105"
                    />

                    <div
                      className="absolute bottom-0 left-0 right-0 z-20 h-full p-8 
              flex flex-col justify-end transition-all duration-500
              bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100"
                    >
                      <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 className="text-xl sm:text-2xl font-black text-white leading-snug max-w-[80%] text-left">
                          {item.text}
                        </h3>

                        <div className="mt-4 h-[3px] w-12 bg-[#0070cd] transition-all duration-700 group-hover:w-full group-hover:bg-white"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t bg-[#0070cd] to-transparent pointer-events-none"></div>
        </section>
        <section className="relative w-full py-16 md:py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={home10Img}
              alt="Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0070cd] opacity-80 backdrop-brightness-110"></div>
          </div>

          <div className="max-w-[1250px] mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <motion.h2
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-3xl md:text-5xl font-black text-white leading-tight"
                >
                  Contact Us For <br className="hidden md:block" />
                  Excellent Service
                </motion.h2>
              </div>
              <div className="flex-shrink-0">
                <Link to="/contact">
                  <button className="group relative px-10 py-5 bg-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                    <span className="relative z-10 text-[#0070cd] font-black text-lg transition-colors duration-300 group-hover:text-white uppercase tracking-wider">
                      Contact Us
                    </span>

                    <div className="absolute inset-0 bg-[#0070cd] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <style>{`
    @keyframes flow-up {
      0% { transform: translateY(0); opacity: 0; }
      15% { opacity: 0.6; }
      85% { opacity: 0.6; }
      100% { transform: translateY(-100vh); opacity: 0; }
    }
  `}</style>
      </section>
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite ease-in-out;
        }
      `}</style>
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

export default HeroSection;
