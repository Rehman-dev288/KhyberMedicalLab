import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FileText,
  Download,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Eye,
} from "lucide-react";
import heroBg from "../assets/home13.jpg";
import { api, API, apiError } from "../services/api";

const PatientReports = () => {
  const [invoice, setInvoice] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!invoice.trim()) e.invoice = "Report / Lab number is required";
    if (!accessCode.trim()) e.accessCode = "Online access code is required";
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError("");
    setReport(null);
    setPreviewUrl("");
    try {
      const { data } = await api.get(
        `/reports/lookup/${encodeURIComponent(invoice.trim())}?code=${encodeURIComponent(accessCode.trim())}`,
      );
      setReport(data);
      // fetch file as blob for inline preview
      const fileRes = await api.get(
        `/reports/file/${encodeURIComponent(invoice.trim())}?code=${encodeURIComponent(accessCode.trim())}`,
        { responseType: "blob" },
      );
      setPreviewUrl(URL.createObjectURL(fileRes.data));
    } catch (err) {
      setError(
        apiError(err.response?.data?.detail) ||
          "Invalid report number or access code. Please check your receipt.",
      );
    } finally {
      setLoading(false);
    }
  };

  const download = () => {
    // Direct PHP file endpoint — not routed through the api.js path-mapper,
    // since this opens a raw browser navigation, not an axios call.
    const url = `${API}/reports_file.php?report_number=${encodeURIComponent(invoice.trim())}&code=${encodeURIComponent(accessCode.trim())}&download=1`;
    window.open(url, "_blank");
  };

  const isPdf = report?.content_type === "application/pdf";

  return (
    <div className="min-h-screen bg-slate-50 font-['Roboto'] pt-[80px]">
      <div className="relative h-[250px] w-full flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-[#063089]/80 backdrop-blur-sm" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tight"
          >
            Online Patient Portal
          </motion.h1>
          <p className="mt-4 text-blue-100 text-lg">
            Access your diagnostic reports securely from anywhere.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-16 pb-20 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-1 bg-white rounded-3xl shadow-xl p-8 border border-gray-100 h-fit"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-blue-50 text-[#0070cd] rounded-2xl">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#063089]">Find Report</h3>
            </div>
            <form onSubmit={handleSearch} noValidate className="space-y-5">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  Report / Lab No <span className="text-[#0070cd]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. KML-12345"
                  data-testid="report-number-input"
                  className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${fieldErrors.invoice && !invoice ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                  value={invoice}
                  onChange={(e) => {
                    setInvoice(e.target.value);
                    if (fieldErrors.invoice)
                      setFieldErrors((p) => ({ ...p, invoice: undefined }));
                  }}
                />
                {fieldErrors.invoice && !invoice && (
                  <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                    <AlertCircle size={10} /> {fieldErrors.invoice}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600 uppercase">
                  Online Access Code <span className="text-[#0070cd]">*</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter access code"
                  data-testid="report-code-input"
                  className={`w-full px-3 py-2 text-sm rounded-lg border-2 outline-none transition-all ${fieldErrors.accessCode && !accessCode ? "border-red-500 bg-red-50" : "border-gray-100 focus:border-[#0070cd]"}`}
                  value={accessCode}
                  onChange={(e) => {
                    setAccessCode(e.target.value);
                    if (fieldErrors.accessCode)
                      setFieldErrors((p) => ({ ...p, accessCode: undefined }));
                  }}
                />
                {fieldErrors.accessCode && !accessCode && (
                  <p className="text-red-500 text-[9px] font-bold flex items-center gap-1 mt-1 animate-pulse italic">
                    <AlertCircle size={10} /> {fieldErrors.accessCode}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                data-testid="report-search-btn"
                className="w-full bg-[#0070cd] hover:bg-[#063089] text-white font-black py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-3 group disabled:opacity-60"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    SEARCH REPORT{" "}
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </button>
            </form>
            <div className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3 text-amber-800 text-sm">
              <AlertCircle size={20} className="shrink-0" />
              <p>
                Check your <b>printed receipt</b> for the Report Number and
                Online Access Code.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {!report && !error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white/50 border-2 border-dashed border-gray-200 rounded-3xl h-[400px] flex flex-col items-center justify-center text-center p-10"
                >
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <Search size={32} className="text-gray-400" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-400">
                    Waiting for Search
                  </h4>
                  <p className="text-gray-400 mt-2 max-w-sm">
                    Enter your report number and access code on the left to view
                    and download your medical report.
                  </p>
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-100 rounded-3xl p-8 flex flex-col items-center text-center"
                  data-testid="report-error"
                >
                  <AlertCircle size={48} className="text-red-500 mb-4" />
                  <h4 className="text-xl font-bold text-red-900">{error}</h4>
                  <button
                    onClick={() => setError("")}
                    className="mt-4 text-red-600 font-bold hover:underline"
                  >
                    Try again
                  </button>
                </motion.div>
              )}

              {report && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
                  data-testid="report-result"
                >
                  <div className="bg-[#063089] p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <p className="text-blue-200 text-sm font-bold uppercase tracking-widest">
                        Patient Name
                      </p>
                      <h3 className="text-2xl font-black">
                        {report.patient_name}
                      </h3>
                    </div>
                    <div className="bg-green-500/20 px-4 py-2 rounded-full border border-green-500/50 flex items-center gap-2 text-green-600">
                      <CheckCircle2 size={18} />
                      <span className="font-bold text-sm">Ready</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="grid grid-cols-2 gap-8 mb-6 pb-6 border-b border-gray-100">
                      <div>
                        <p className="text-gray-400 text-xs font-bold uppercase mb-1">
                          Report No
                        </p>
                        <div className="flex items-center gap-2 text-[#063089] font-bold">
                          <FileText size={16} /> {report.report_number}
                        </div>
                      </div>
                      <div>
                        <p className="text-gray-400 text-xs font-bold uppercase mb-1">
                          Test
                        </p>
                        <div className="flex items-center gap-2 text-[#063089] font-bold">
                          <Clock size={16} /> {report.test_name}
                        </div>
                      </div>
                    </div>

                    {previewUrl && (
                      <div
                        className="mb-6 rounded-2xl overflow-hidden border border-gray-200 bg-slate-50"
                        data-testid="report-preview"
                      >
                        <div className="px-4 py-2 bg-slate-100 text-xs font-bold text-gray-500 flex items-center gap-2">
                          <Eye size={14} /> PREVIEW — {report.original_filename}
                        </div>
                        {isPdf ? (
                          <iframe
                            title="report"
                            src={previewUrl}
                            className="w-full h-[420px] bg-white"
                          />
                        ) : (
                          <img
                            src={previewUrl}
                            alt="Report"
                            className="w-full max-h-[420px] object-contain bg-white"
                          />
                        )}
                      </div>
                    )}

                    <button
                      onClick={download}
                      data-testid="report-download-btn"
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-5 rounded-2xl shadow-lg shadow-green-100 transition-all flex items-center justify-center gap-3"
                    >
                      <Download size={24} /> DOWNLOAD REPORT
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div className="flex gap-4 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0070cd] shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-[#063089]">
                    Privacy Protected
                  </h5>
                  <p className="text-sm text-gray-500">
                    Your medical data is secure and only accessible via your
                    access code.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-[#063089]">
                    24/7 Availability
                  </h5>
                  <p className="text-sm text-gray-500">
                    Download your reports anytime, anywhere without visiting the
                    lab.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientReports;
