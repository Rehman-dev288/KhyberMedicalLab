import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calendar as CalIcon,
  Home,
  Clock,
  FlaskConical,
  MapPin,
  Plus,
} from "lucide-react";
import { api } from "../services/api";

const STATUS = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-green-50 text-green-700 border-green-200",
  completed: "bg-blue-50 text-blue-700 border-blue-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

const Badge = ({ status }) => (
  <span
    className={`px-3 py-1 rounded-full text-xs font-bold border capitalize tracking-wide ${STATUS[status] || STATUS.pending}`}
  >
    {status}
  </span>
);

const MyBookings = () => {
  const [appts, setAppts] = useState([]);
  const [sampling, setSampling] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [a, h] = await Promise.all([
          api.get("/appointments/my"),
          api.get("/home-sampling/my"),
        ]);
        setAppts(a.data);
        setSampling(h.data);
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pt-[100px] md:pt-[160px] pb-20 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="border-b border-slate-200 pb-5 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-[#063089] tracking-tight">
                My Bookings
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Manage and track your lab appointments and home samplings
              </p>
            </div>
            <Link
              to="/book-appointment"
              className="bg-[#0070cd] hover:bg-[#063089] text-white font-bold text-sm px-5 py-2.5 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 self-start sm:self-auto"
            >
              <Plus size={16} /> New Appointment
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="w-10 h-10 border-4 border-slate-200 border-t-[#0070cd] rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Appointments Column */}
            <section className="bg-white/50 p-4 rounded-2xl border border-slate-100">
              <h2 className="font-bold text-[#063089] text-lg mb-4 flex items-center gap-2 px-1">
                <CalIcon size={18} className="text-[#0070cd]" /> Appointments
              </h2>
              <div className="space-y-4" data-testid="my-appointments">
                {appts.length === 0 && (
                  <p className="text-gray-400 text-sm bg-white rounded-2xl border border-dashed border-slate-200 p-8 text-center shadow-inner">
                    No appointments yet
                  </p>
                )}
                {appts.map((a) => (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md p-5 transition-all duration-200"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <span className="font-bold text-slate-700 flex items-center gap-2 text-[15px] sm:text-base leading-tight">
                        <FlaskConical
                          size={18}
                          className="text-[#0070cd] shrink-0"
                        />{" "}
                        {a.test_name}
                      </span>
                      <Badge status={a.status} />
                    </div>
                    <div className="text-sm text-slate-500 flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100/50">
                      <Clock size={15} className="text-slate-400 shrink-0" />
                      <span>
                        {a.date} <span className="mx-1 text-slate-300">•</span>{" "}
                        {a.time}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Home Sampling Column */}
            <section className="bg-white/50 p-4 rounded-2xl border border-slate-100">
              <h2 className="font-bold text-[#063089] text-lg mb-4 flex items-center gap-2 px-1">
                <Home size={18} className="text-[#0070cd]" /> Home Sampling
              </h2>
              <div className="space-y-4" data-testid="my-sampling">
                {sampling.length === 0 && (
                  <p className="text-gray-400 text-sm bg-white rounded-2xl border border-dashed border-slate-200 p-8 text-center shadow-inner">
                    No home sampling requests yet
                  </p>
                )}
                {sampling.map((s) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md p-5 transition-all duration-200"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <span className="font-bold text-slate-700 flex items-center gap-2 text-[15px] sm:text-base leading-tight">
                        <FlaskConical
                          size={18}
                          className="text-[#0070cd] shrink-0"
                        />{" "}
                        {s.tests}
                      </span>
                      <Badge status={s.status} />
                    </div>
                    <div className="space-y-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100/50">
                      <div className="text-sm text-slate-500 flex items-center gap-2">
                        <Clock size={15} className="text-slate-400 shrink-0" />
                        <span>
                          {s.date}{" "}
                          <span className="mx-1 text-slate-300">•</span>{" "}
                          {s.time}
                        </span>
                      </div>
                      <div className="text-sm text-slate-500 flex items-start gap-2 pt-1 border-t border-slate-200/50">
                        <MapPin
                          size={15}
                          className="text-slate-400 mt-0.5 shrink-0"
                        />
                        <span className="line-clamp-2">{s.address}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
