import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarCheck,
  Home,
  ChevronRight,
  AlertCircle,
  FileText,
  Users,
  LogOut,
  Upload,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Phone,
  Microscope,
  TrendingUp,
  TrendingDown,
  Activity,
  PieChart as PieChartIcon,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  User,
  Calendar,
  MapPin,
  MessageCircle,
  Mail,
  Star,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { api, apiError } from "../services/api";
import { useAuth } from "../context/AuthContext";

/* ------------------------------------------------------------------ */
/*  Design tokens — kept consistent with the existing app palette      */
/* ------------------------------------------------------------------ */
const BRAND_DARK = "#063089";
const BRAND_BLUE = "#0070cd";
const COLORS = {
  pending: "#d97706",
  confirmed: "#16a34a",
  completed: "#0070cd",
  cancelled: "#dc2626",
};
const CHART_PALETTE = [
  "#0070cd",
  "#063089",
  "#16a34a",
  "#d97706",
  "#0891b2",
  "#7c3aed",
];

const STATUS_COLORS = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-green-50 text-green-700 border-green-200",
  completed: "bg-blue-50 text-blue-700 border-blue-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
  featured: "bg-green-50 text-green-700 border-green-200",
  hidden: "bg-gray-50 text-gray-500 border-gray-200",
};
const Badge = ({ s }) => (
  <span
    className={`px-2.5 py-1 rounded-full text-xs font-bold border capitalize ${STATUS_COLORS[s] || STATUS_COLORS.pending}`}
  >
    {s}
  </span>
);

// Shared input style — matches BookAppointment / HomeSampling forms
const inputCls =
  "w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all border-gray-100 focus:border-[#0070cd]";

/* ------------------------------------------------------------------ */
/*  Small helpers                                                      */
/* ------------------------------------------------------------------ */
const fmtDate = (d) => {
  try {
    return new Date(d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return d;
  }
};

const lastNDays = (n) => {
  const arr = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    arr.push(d.toISOString().slice(0, 10));
  }
  return arr;
};

const TrendPill = ({ value }) => {
  if (value === null || value === undefined || Number.isNaN(value)) return null;
  const up = value > 0;
  const flat = value === 0;
  const Icon = flat ? Minus : up ? ArrowUpRight : ArrowDownRight;
  const cls = flat
    ? "text-gray-400 bg-gray-50"
    : up
      ? "text-green-600 bg-green-50"
      : "text-red-600 bg-red-50";
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-xs font-bold px-1.5 py-0.5 rounded-md ${cls}`}
    >
      <Icon size={12} />
      {Math.abs(value)}%
    </span>
  );
};

const StatCard = ({ icon: Icon, label, value, sub, trend }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center text-[#0070cd]">
          <Icon size={22} />
        </div>
        <div>
          <p className="text-2xl font-black text-[#063089] leading-tight">
            {value}
          </p>
          <p className="text-xs text-gray-500 font-medium">{label}</p>
        </div>
      </div>
      {trend !== undefined && <TrendPill value={trend} />}
    </div>
    {sub != null && (
      <p className="text-xs text-amber-600 font-bold mt-2">{sub} pending</p>
    )}
  </div>
);

const ChartCard = ({ title, icon: Icon, children, action, className = "" }) => (
  <div
    className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 ${className}`}
  >
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-bold text-[#063089] flex items-center gap-2 text-sm sm:text-base">
        {Icon && <Icon size={17} className="text-[#0070cd]" />} {title}
      </h3>
      {action}
    </div>
    {children}
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-3 py-2 text-xs">
      <p className="font-bold text-[#063089] mb-1">{label}</p>
      {payload.map((p, i) => (
        <p
          key={i}
          style={{ color: p.color || p.fill }}
          className="font-semibold"
        >
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Main dashboard                                                      */
/* ------------------------------------------------------------------ */
const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState({});
  const [appts, setAppts] = useState([]);
  const [sampling, setSampling] = useState([]);
  const [reports, setReports] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [contactList, setContactList] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const load = async () => {
    try {
      setLoadingData(true);
      const [
        statsRes,
        apptsRes,
        samplingRes,
        reportsRes,
        feedbackRes,
        contactRes,
      ] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/appointments"),
        api.get("/admin/home-sampling"),
        api.get("/admin/reports"),
        api.get("/admin/feedback"),
        api.get("/admin/contact"),
      ]);
      setStats(statsRes.data);
      setAppts(apptsRes.data);
      setSampling(samplingRes.data);
      setReports(reportsRes.data);
      setFeedbackList(feedbackRes.data);
      setContactList(contactRes.data);
    } catch (e) {
      // silent fail — surfaced via empty states
    } finally {
      setLoadingData(false);
    }
  };
  useEffect(() => {
    load(); /* eslint-disable-next-line */
  }, []);

  const setStatus = async (kind, id, status) => {
    await api.put(`/admin/${kind}/${id}/status`, { status });
    load();
  };
  const delReport = async (id) => {
    await api.delete(`/admin/reports/${id}`);
    load();
  };
  const setFeedbackStatus = async (id, status) => {
    await api.put(`/admin/feedback/${id}/status`, { status });
    load();
  };
  const delFeedback = async (id) => {
    await api.delete(`/admin/feedback/${id}`);
    load();
  };

  /* -------------------------------------------------------------- */
  /*  Derived analytics — computed client-side from live records      */
  /* -------------------------------------------------------------- */
  const allRequests = useMemo(
    () => [
      ...appts.map((a) => ({ ...a, kind: "Appointment" })),
      ...sampling.map((s) => ({ ...s, kind: "Home Sampling" })),
    ],
    [appts, sampling],
  );

  const trendData = useMemo(() => {
    const days = lastNDays(14);
    const byDay = Object.fromEntries(
      days.map((d) => [d, { date: fmtDate(d), appointments: 0, sampling: 0 }]),
    );
    appts.forEach((a) => {
      if (byDay[a.date]) byDay[a.date].appointments += 1;
    });
    sampling.forEach((s) => {
      if (byDay[s.date]) byDay[s.date].sampling += 1;
    });
    return Object.values(byDay);
  }, [appts, sampling]);

  const statusData = useMemo(() => {
    const counts = { pending: 0, confirmed: 0, completed: 0, cancelled: 0 };
    allRequests.forEach((r) => {
      counts[r.status] = (counts[r.status] || 0) + 1;
    });
    return Object.entries(counts)
      .filter(([, v]) => v > 0)
      .map(([name, value]) => ({ name, value }));
  }, [allRequests]);

  const topTests = useMemo(() => {
    const counts = {};
    appts.forEach((a) => {
      const k = a.test_name || "Unknown";
      counts[k] = (counts[k] || 0) + 1;
    });
    sampling.forEach((s) => {
      (s.tests || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((k) => {
          counts[k] = (counts[k] || 0) + 1;
        });
    });
    return Object.entries(counts)
      .map(([name, count]) => ({
        name: name.length > 16 ? name.slice(0, 15) + "…" : name,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [appts, sampling]);

  const channelSplit = useMemo(
    () => [
      { name: "In-Clinic", value: appts.length },
      { name: "Home Sampling", value: sampling.length },
    ],
    [appts, sampling],
  );

  const weekOverWeek = useMemo(() => {
    const today = new Date();
    const cutoff1 = new Date(today);
    cutoff1.setDate(today.getDate() - 7);
    const cutoff2 = new Date(today);
    cutoff2.setDate(today.getDate() - 14);
    const inRange = (d, from, to) => {
      const t = new Date(d).getTime();
      return t > from.getTime() && t <= to.getTime();
    };
    const thisWeek = allRequests.filter((r) =>
      inRange(r.date, cutoff1, today),
    ).length;
    const lastWeek = allRequests.filter((r) =>
      inRange(r.date, cutoff2, cutoff1),
    ).length;
    if (lastWeek === 0) return thisWeek > 0 ? 100 : 0;
    return Math.round(((thisWeek - lastWeek) / lastWeek) * 100);
  }, [allRequests]);

  const completionRate = useMemo(() => {
    if (allRequests.length === 0) return 0;
    const done = allRequests.filter((r) => r.status === "completed").length;
    return Math.round((done / allRequests.length) * 100);
  }, [allRequests]);

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "appointments", label: "Appointments", icon: CalendarCheck },
    { id: "sampling", label: "Home Sampling", icon: Home },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "feedback", label: "Feedback", icon: MessageCircle },
    { id: "contact", label: "Contact Requests", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-[70px] pb-12 px-4 sm:px-6 font-['Roboto']">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 border-b border-gray-200/60 pb-5">
          <div className="flex flex-col md:flex-row md:items-center gap-5">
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

            <div className="hidden md:block h-8 w-px bg-gray-300" />

            <div>
              <h1 className="text-3xl font-black text-[#063089] tracking-tight">
                Admin Dashboard
              </h1>
              <p className="text-base text-gray-500 flex items-center gap-2 mt-0.5 font-medium">
                <ShieldCheck size={16} className="text-green-600" />
                {user?.name} • {user?.role}
              </p>
            </div>
          </div>

          <button
            onClick={async () => {
              await logout();
              localStorage.removeItem("khyber_user");
              window.dispatchEvent(new Event("khyberAuthChanged"));
              navigate("/");
            }}
            data-testid="admin-logout"
            className="self-start bg-red-50 text-red-600 font-bold px-6 py-3 rounded-full flex items-center gap-2 hover:bg-red-100 transition-all text-base shadow-sm"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto mb-6 pb-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              data-testid={`tab-${t.id}`}
              className={`shrink-0 px-4 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-all ${tab === t.id ? "bg-[#0070cd] text-white shadow-lg shadow-blue-200" : "bg-white text-[#334155] border border-gray-200 hover:border-[#0070cd]"}`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            data-testid="admin-overview"
            className="space-y-6"
          >
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                icon={CalendarCheck}
                label="Appointments"
                value={stats.appointments || 0}
                sub={stats.appointments_pending || 0}
                trend={weekOverWeek}
              />
              <StatCard
                icon={Home}
                label="Home Sampling"
                value={stats.home_sampling || 0}
                sub={stats.home_sampling_pending || 0}
              />
              <StatCard
                icon={FileText}
                label="Reports Uploaded"
                value={stats.reports || 0}
              />
              <StatCard
                icon={Users}
                label="Patients"
                value={stats.patients || 0}
              />
            </div>

            {/* Feedback + Contact stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                icon={MessageCircle}
                label="Total Feedback"
                value={stats.feedback || 0}
                sub={stats.feedback_pending || 0}
              />
              <StatCard
                icon={Mail}
                label="Contact Requests"
                value={stats.contacts || 0}
              />
            </div>

            {/* Trend + completion rate */}
            <div className="grid lg:grid-cols-3 gap-4">
              <ChartCard
                title="Request Volume — Last 14 Days"
                icon={Activity}
                className="lg:col-span-2"
              >
                {trendData.every(
                  (d) => d.appointments === 0 && d.sampling === 0,
                ) ? (
                  <EmptyChart label="No requests recorded yet" />
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    <AreaChart
                      data={trendData}
                      margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="apptGrad"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor={BRAND_BLUE}
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="95%"
                            stopColor={BRAND_BLUE}
                            stopOpacity={0}
                          />
                        </linearGradient>
                        <linearGradient
                          id="sampGrad"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#16a34a"
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="95%"
                            stopColor="#16a34a"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#eef2f7"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                        interval={1}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                        width={28}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend
                        wrapperStyle={{ fontSize: 12, fontWeight: 600 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="appointments"
                        name="Appointments"
                        stroke={BRAND_BLUE}
                        fill="url(#apptGrad)"
                        strokeWidth={2.5}
                      />
                      <Area
                        type="monotone"
                        dataKey="sampling"
                        name="Home Sampling"
                        stroke="#16a34a"
                        fill="url(#sampGrad)"
                        strokeWidth={2.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </ChartCard>

              <ChartCard title="Completion Rate" icon={CheckCircle2}>
                <div className="flex flex-col items-center justify-center h-[260px]">
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Completed", value: completionRate },
                          { name: "Remaining", value: 100 - completionRate },
                        ]}
                        dataKey="value"
                        innerRadius={62}
                        outerRadius={82}
                        startAngle={90}
                        endAngle={-270}
                        stroke="none"
                      >
                        <Cell fill={BRAND_BLUE} />
                        <Cell fill="#eef2f7" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <p className="text-3xl font-black text-[#063089] -mt-[110px]">
                    {completionRate}%
                  </p>
                  <p className="text-xs text-gray-400 font-medium mt-[70px]">
                    of all requests completed
                  </p>
                </div>
              </ChartCard>
            </div>

            {/* Status breakdown + top tests + channel split */}
            <div className="grid lg:grid-cols-3 gap-4">
              <ChartCard title="Status Breakdown" icon={PieChartIcon}>
                {statusData.length === 0 ? (
                  <EmptyChart label="No data yet" small />
                ) : (
                  <>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={statusData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={50}
                          outerRadius={78}
                          paddingAngle={2}
                          stroke="none"
                        >
                          {statusData.map((entry, i) => (
                            <Cell
                              key={i}
                              fill={
                                COLORS[entry.name] ||
                                CHART_PALETTE[i % CHART_PALETTE.length]
                              }
                            />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap gap-2 justify-center mt-2">
                      {statusData.map((s, i) => (
                        <span
                          key={i}
                          className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 capitalize"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                              background:
                                COLORS[s.name] ||
                                CHART_PALETTE[i % CHART_PALETTE.length],
                            }}
                          />
                          {s.name} ({s.value})
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </ChartCard>

              <ChartCard title="Most Requested Tests" icon={BarChart3}>
                {topTests.length === 0 ? (
                  <EmptyChart label="No test data yet" small />
                ) : (
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart
                      data={topTests}
                      layout="vertical"
                      margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#eef2f7"
                        horizontal={false}
                      />
                      <XAxis
                        type="number"
                        allowDecimals={false}
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={95}
                        tick={{
                          fontSize: 11,
                          fill: "#334155",
                          fontWeight: 600,
                        }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar
                        dataKey="count"
                        name="Requests"
                        fill={BRAND_BLUE}
                        radius={[0, 6, 6, 0]}
                        barSize={16}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </ChartCard>

              <ChartCard title="Booking Channel" icon={Activity}>
                {channelSplit.every((c) => c.value === 0) ? (
                  <EmptyChart label="No bookings yet" small />
                ) : (
                  <>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={channelSplit}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={50}
                          outerRadius={78}
                          paddingAngle={2}
                          stroke="none"
                        >
                          <Cell fill={BRAND_DARK} />
                          <Cell fill="#0070cd" />
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap gap-2 justify-center mt-2">
                      {channelSplit.map((c, i) => (
                        <span
                          key={i}
                          className="flex items-center gap-1.5 text-xs font-semibold text-gray-600"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                              background: i === 0 ? BRAND_DARK : "#0070cd",
                            }}
                          />
                          {c.name} ({c.value})
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </ChartCard>
            </div>
          </motion.div>
        )}

        {tab === "appointments" && (
          <RequestTable
            items={appts}
            kind="appointments"
            onStatus={setStatus}
            columns={["Test"]}
            render={(a) => a.test_name}
          />
        )}
        {tab === "sampling" && (
          <RequestTable
            items={sampling}
            kind="home-sampling"
            onStatus={setStatus}
            columns={["Tests"]}
            render={(s) => s.tests}
          />
        )}

        {tab === "reports" && (
          <ReportsTab reports={reports} reload={load} onDelete={delReport} />
        )}

        {tab === "feedback" && (
          <FeedbackTable
            items={feedbackList}
            onFeature={setFeedbackStatus}
            onDelete={delFeedback}
          />
        )}

        {tab === "contact" && <ContactTable items={contactList} />}
      </div>
    </div>
  );
};

const EmptyChart = ({ label, small }) => (
  <div
    className={`flex flex-col items-center justify-center text-gray-300 ${small ? "h-[200px]" : "h-[260px]"}`}
  >
    <Activity size={28} className="mb-2 opacity-50" />
    <p className="text-xs font-semibold text-gray-400">{label}</p>
  </div>
);

const RequestTable = ({ items, kind, onStatus, columns, render }) => (
  <div
    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
    data-testid={`table-${kind}`}
  >
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="text-left p-4 font-bold min-w-[220px]">
              Patient Details
            </th>
            <th className="text-left p-4 font-bold">Email</th>
            <th className="text-left p-4 font-bold">{columns[0]}</th>
            {kind === "home-sampling" && (
              <th className="text-left p-4 font-bold">Address</th>
            )}
            <th className="text-left p-4 font-bold">Date / Time</th>
            <th className="text-left p-4 font-bold">Message</th>
            <th className="text-left p-4 font-bold">Status</th>
            <th className="text-right p-4 font-bold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td
                colSpan={kind === "home-sampling" ? 8 : 7}
                className="p-8 text-center text-gray-400"
              >
                No requests yet
              </td>
            </tr>
          )}
          {items.map((it) => (
            <tr
              key={it.id}
              className="border-t border-gray-100 hover:bg-slate-50/50 transition-all"
            >
              <td className="p-4 space-y-1.5">
                <p className="font-bold text-base text-[#334155]">
                  {it.full_name}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md capitalize">
                    <User size={12} className="text-blue-500" />{" "}
                    {it.gender || "Not Specified"}
                  </span>
                  <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md">
                    <Calendar size={12} className="text-purple-500" />{" "}
                    {it.dob || "DD-MM-YYYY"}
                  </span>
                </div>
                <div className="flex flex-col gap-1 text-xs text-gray-600 pt-0.5">
                  <p className="flex items-center gap-1.5">
                    <Phone size={12} className="text-gray-400" /> {it.phone}
                  </p>
                  {it.whatsapp && (
                    <p className="flex items-center gap-1.5 text-green-600 font-medium">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        className="text-green-500 fill-current shrink-0"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      {it.whatsapp}
                    </p>
                  )}
                </div>
              </td>
              <td className="p-4 text-gray-600 break-all max-w-[150px]">
                {it.email || "—"}
              </td>
              <td className="p-4 text-gray-700 font-semibold max-w-[180px] truncate">
                {render(it)}
              </td>
              {kind === "home-sampling" && (
                <td className="p-4 text-gray-600 max-w-[200px] break-words font-medium">
                  <div className="flex items-start gap-1">
                    <MapPin
                      size={14}
                      className="text-red-500 shrink-0 mt-0.5"
                    />
                    <span>{it.address || "—"}</span>
                  </div>
                </td>
              )}
              <td className="p-4 text-gray-600 whitespace-nowrap">
                <div className="flex flex-col">
                  <span className="font-medium text-slate-700">{it.date}</span>
                  <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                    <Clock size={11} /> {it.time}
                  </span>
                </div>
              </td>
              <td className="p-4 text-gray-600 max-w-[180px] break-words">
                {it.message ? (
                  <p className="text-xs bg-amber-50 text-amber-800 p-2 rounded-lg border border-amber-100">
                    {it.message}
                  </p>
                ) : (
                  <span className="text-gray-300 italic text-xs">
                    No message
                  </span>
                )}
              </td>
              <td className="p-4">
                <Badge s={it.status} />
              </td>
              <td className="p-4">
                <div className="flex justify-end gap-1.5">
                  <button
                    onClick={() => onStatus(kind, it.id, "confirmed")}
                    title="Confirm"
                    aria-label="Confirm request"
                    data-testid={`confirm-${it.id}`}
                    className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                  >
                    <CheckCircle2 size={16} />
                  </button>
                  <button
                    onClick={() => onStatus(kind, it.id, "completed")}
                    title="Mark completed"
                    aria-label="Mark completed"
                    className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                  >
                    <FileText size={16} />
                  </button>
                  <button
                    onClick={() => onStatus(kind, it.id, "cancelled")}
                    title="Cancel"
                    aria-label="Cancel request"
                    data-testid={`cancel-${it.id}`}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  >
                    <XCircle size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ReportsTab = ({ reports, reload, onDelete }) => {
  const [form, setForm] = useState({
    patient_name: "",
    test_name: "",
    report_number: "",
    access_code: "",
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setCreated(null);
    if (!file) return setError("Please select a report file");
    setLoading(true);
    const fd = new FormData();
    fd.append("patient_name", form.patient_name);
    fd.append("test_name", form.test_name);
    fd.append("report_number", form.report_number);
    fd.append("access_code", form.access_code);
    fd.append("file", file);
    try {
      const { data } = await api.post("/admin/reports", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setCreated(data);
      setForm({
        patient_name: "",
        test_name: "",
        report_number: "",
        access_code: "",
      });
      setFile(null);
      reload();
    } catch (err) {
      setError(apiError(err.response?.data?.detail) || "Failed to upload");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 space-y-5 self-start">
        <h3 className="font-bold text-[#063089] flex items-center gap-2 border-b border-gray-100 pb-3">
          <Upload size={18} className="text-[#0070cd]" /> Upload Report Details
        </h3>

        {created && (
          <div
            className="p-3 bg-green-50 border border-green-100 rounded-xl text-sm shadow-inner"
            data-testid="report-created"
          >
            <p className="font-bold text-green-700 flex items-center gap-1">
              <CheckCircle2 size={15} /> Report uploaded!
            </p>
            <p className="text-gray-600 mt-1">Give these to the patient:</p>
            <p className="font-mono font-bold text-[#063089] mt-0.5">
              No: {created.report_number}
            </p>
            <p className="font-mono font-bold text-[#063089]">
              Code: {created.access_code}
            </p>
          </div>
        )}

        {error && !form.patient_name && !form.test_name && !file && (
          <p
            className="text-red-500 text-[11px] font-bold bg-red-50 border border-red-100 px-3 py-2 rounded-xl"
            data-testid="report-error"
          >
            {error}
          </p>
        )}

        <form onSubmit={submit} noValidate className="space-y-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
              Full Name <span className="text-[#0070cd]">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter patient full name"
              className={`${inputCls} ${error && !form.patient_name ? "border-red-500 bg-red-50" : ""}`}
              value={form.patient_name}
              onChange={(e) =>
                setForm({ ...form, patient_name: e.target.value })
              }
              data-testid="rep-patient"
            />
            {error && !form.patient_name && (
              <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                <AlertCircle size={10} /> Patient name is required
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
              Select the Test <span className="text-[#0070cd]">*</span>
            </label>
            <div className="relative">
              <select
                className={`${inputCls} appearance-none cursor-pointer ${error && !form.test_name ? "border-red-500 bg-red-50" : ""}`}
                value={form.test_name}
                onChange={(e) =>
                  setForm({ ...form, test_name: e.target.value })
                }
                data-testid="rep-test"
              >
                <option value="">Choose a medical test...</option>
                <option value="Routine Blood Tests">Routine Blood Tests</option>
                <option value="Hormonal Tests (Thyroid Profile etc.)">
                  Hormonal Tests (Thyroid Profile etc.)
                </option>
                <option value="Infertility Related Tests">
                  Infertility Related Tests
                </option>
                <option value="Vitamins (Vit D3, Vit B12)">
                  Vitamins (Vit D3, Vit B12)
                </option>
                <option value="Tumor Markers/Cancer Screening Tests">
                  Tumor Markers/Cancer Screening Tests
                </option>
                <option value="Liver & Kidney Function Tests">
                  Liver & Kidney Function Tests
                </option>
                <option value="Infectious Disease Testing (Hepatitis B & C, HIV, Typhoid, Dengue)">
                  Infectious Disease Testing (Hepatitis B & C, HIV, Typhoid,
                  Dengue)
                </option>
                <option value="Microbiology Tests (Culture & Sensitivity)">
                  Microbiology Tests (Culture & Sensitivity)
                </option>
                <option value="PCR & COVID-19 Testing">
                  PCR & COVID-19 Testing
                </option>
                <option value="Urine & Stool Analysis">
                  Urine & Stool Analysis
                </option>
                <option value="Health Screening Packages (Full Body Checkups)">
                  Health Screening Packages (Full Body Checkups)
                </option>
              </select>
              <ChevronRight
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none"
              />
            </div>
            {error && !form.test_name && (
              <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                <AlertCircle size={10} /> Test selection is required
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                Report No
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm rounded-lg border-2 border-gray-50 bg-slate-50 text-gray-400 font-mono font-bold outline-none cursor-not-allowed"
                placeholder="Auto Generated"
                value={form.report_number}
                readOnly
                data-testid="rep-number"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                Access Code
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm rounded-lg border-2 border-gray-50 bg-slate-50 text-gray-400 font-mono font-bold outline-none cursor-not-allowed"
                placeholder="Auto Generated"
                value={form.access_code}
                readOnly
                data-testid="rep-code"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
              Attachment File <span className="text-[#0070cd]">*</span>
            </label>
            <label
              className={`block border-2 border-dashed ${error && !file ? "border-red-500 bg-red-50" : "border-gray-200 hover:border-[#0070cd]"} rounded-xl p-4 text-center cursor-pointer transition-all`}
            >
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
                data-testid="rep-file"
              />
              <Upload
                size={20}
                className={`mx-auto mb-1 ${error && !file ? "text-red-400" : "text-gray-400"}`}
              />
              <span className="text-xs font-medium text-gray-500 block truncate">
                {file ? file.name : "Choose PDF / Report Image"}
              </span>
            </label>
            {error && !file && (
              <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                <AlertCircle size={10} /> Report file is required
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            data-testid="rep-submit"
            className="w-full bg-[#0070cd] hover:bg-[#063089] text-white font-black py-3 rounded-xl transition-all disabled:opacity-60 text-sm tracking-wide"
          >
            {loading ? "Uploading..." : "UPLOAD REPORT"}
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 font-bold text-[#063089]">
          Uploaded Reports ({reports.length})
        </div>
        <div className="overflow-x-auto" data-testid="reports-list">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="text-left p-3 font-bold">Report No</th>
                <th className="text-left p-3 font-bold">Patient</th>
                <th className="text-left p-3 font-bold">Test</th>
                <th className="text-left p-3 font-bold">Code</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">
                    No reports uploaded
                  </td>
                </tr>
              )}
              {reports.map((r) => (
                <tr
                  key={r.id}
                  className="border-t border-gray-100 hover:bg-slate-50/40 transition-colors"
                >
                  <td className="p-3 font-mono font-bold text-[#063089]">
                    {r.report_number}
                  </td>
                  <td className="p-3 text-gray-700 font-bold">
                    {r.patient_name}
                  </td>
                  <td className="p-3 text-gray-600 font-medium">
                    {r.test_name}
                  </td>
                  <td className="p-3 font-mono">{r.access_code}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => onDelete(r.id)}
                      title="Delete"
                      data-testid={`del-report-${r.id}`}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Feedback tab                                                       */
/* ------------------------------------------------------------------ */
const SATISFIED_COLORS = {
  Yes: "bg-green-50 text-green-700 border-green-200",
  No: "bg-red-50 text-red-700 border-red-200",
  "Not Really": "bg-amber-50 text-amber-700 border-amber-200",
};

const FeedbackTable = ({ items, onFeature, onDelete }) => (
  <div
    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
    data-testid="table-feedback"
  >
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="text-left p-4 font-bold min-w-[160px]">Name</th>
            <th className="text-left p-4 font-bold">Email</th>
            <th className="text-left p-4 font-bold">Satisfied?</th>
            <th className="text-left p-4 font-bold min-w-[260px]">Message</th>
            <th className="text-left p-4 font-bold">Status</th>
            <th className="text-right p-4 font-bold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={6} className="p-8 text-center text-gray-400">
                No feedback received yet
              </td>
            </tr>
          )}
          {items.map((f) => (
            <tr
              key={f.id}
              className="border-t border-gray-100 hover:bg-slate-50/50 transition-all"
            >
              <td className="p-4 font-bold text-[#334155]">{f.full_name}</td>
              <td className="p-4 text-gray-600 break-all max-w-[160px]">
                {f.email}
              </td>
              <td className="p-4">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border ${SATISFIED_COLORS[f.satisfied] || SATISFIED_COLORS["Not Really"]}`}
                >
                  {f.satisfied}
                </span>
              </td>
              <td className="p-4 text-gray-600 max-w-[300px] break-words">
                <p className="text-xs bg-slate-50 p-2 rounded-lg border border-gray-100">
                  {f.message}
                </p>
              </td>
              <td className="p-4">
                <Badge s={f.status} />
              </td>
              <td className="p-4">
                <div className="flex justify-end gap-1.5">
                  {f.satisfied === "Yes" && f.status !== "featured" && (
                    <button
                      onClick={() => onFeature(f.id, "featured")}
                      title="Feature on Home page"
                      className="p-2 rounded-lg bg-blue-50 text-[#0070cd] hover:bg-blue-100 transition-colors"
                    >
                      <Star size={16} />
                    </button>
                  )}
                  {f.status === "featured" && (
                    <button
                      onClick={() => onFeature(f.id, "pending")}
                      title="Remove from Home page"
                      className="p-2 rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"
                    >
                      <Star size={16} fill="currentColor" />
                    </button>
                  )}
                  <button
                    onClick={() => onDelete(f.id)}
                    title="Delete"
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Contact requests tab (read-only)                                   */
/* ------------------------------------------------------------------ */
const ContactTable = ({ items }) => (
  <div
    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
    data-testid="table-contact"
  >
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="text-left p-4 font-bold min-w-[160px]">Full Name</th>
            <th className="text-left p-4 font-bold">Phone</th>
            <th className="text-left p-4 font-bold">WhatsApp</th>
            <th className="text-left p-4 font-bold">Email</th>
            <th className="text-left p-4 font-bold">Test Interested</th>
            <th className="text-left p-4 font-bold min-w-[260px]">Message</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={6} className="p-8 text-center text-gray-400">
                No contact requests yet
              </td>
            </tr>
          )}
          {items.map((c) => (
            <tr
              key={c.id}
              className="border-t border-gray-100 hover:bg-slate-50/50 transition-all"
            >
              <td className="p-4 font-bold text-[#334155]">{c.full_name}</td>
              <td className="p-4 text-gray-600 flex items-center gap-1.5">
                <Phone size={12} className="text-gray-400" /> {c.phone}
              </td>
              <td className="p-4 text-green-600 font-medium">{c.whatsapp}</td>
              <td className="p-4 text-gray-600 break-all max-w-[160px]">
                {c.email}
              </td>
              <td className="p-4 text-gray-700 font-semibold max-w-[180px] truncate">
                {c.test_type}
              </td>
              <td className="p-4 text-gray-600 max-w-[300px] break-words">
                <p className="text-xs bg-slate-50 p-2 rounded-lg border border-gray-100">
                  {c.message}
                </p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminDashboard;
