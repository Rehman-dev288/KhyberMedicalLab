import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Bot, FileText, ChevronDown } from "lucide-react";
import { waLink } from "../../services/api";

// CHANGE THIS to your real PHP backend URL when you go live
const CHATBOT_API_URL = "http://localhost/khyber-lab/chatbot_gemini.php";

// Matches the "Patient Reports" link in the Navbar
const PATIENT_REPORTS_ROUTE = "/reports";

const sessionId = (() => {
  let id = localStorage.getItem("khyber_chat_session");
  if (!id) {
    id = "chat_" + Math.random().toString(36).slice(2, 12);
    localStorage.setItem("khyber_chat_session", id);
  }
  return id;
})();

const WhatsAppIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className="fill-current">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const FloatingWidgets = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Assalam-o-Alaikum! 👋 I'm Khyber Assistant. Ask me about our tests, packages, home sampling, or how to get your reports.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHATBOT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, message: text }),
      });

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();

      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            data.reply ||
            "Sorry, I couldn't process that. Please try again or contact us on WhatsApp.",
        },
      ]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Sorry, I'm having trouble connecting right now. Please contact us directly via WhatsApp for quick assistance.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="w-[92vw] max-w-[380px] h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden mb-1"
              data-testid="chatbot-window"
            >
              {/* Header */}
              <div className="bg-[#0070cd] p-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  {/* Robot Icon Container */}
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Bot size={22} />
                  </div>
                  <div>
                    <p className="font-bold leading-tight">Khyber Assistant</p>
                    <p className="text-xs text-blue-100 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full inline-block" />{" "}
                      Online
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  data-testid="chatbot-close"
                  className="p-1.5 hover:bg-white/20 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Messages Body */}
              <div
                className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50"
                data-testid="chatbot-messages"
              >
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {m.role === "assistant" && (
                      <div className="w-7 h-7 bg-[#0070cd] rounded-full flex items-center justify-center text-white shrink-0 mr-2 mt-1">
                        <Bot size={15} />
                      </div>
                    )}
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-sm max-w-[78%] whitespace-pre-wrap ${m.role === "user" ? "bg-[#0070cd] text-white rounded-br-sm" : "bg-white border border-gray-100 text-[#334155] rounded-bl-sm"}`}
                    >
                      {m.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <div className="w-7 h-7 bg-[#0070cd] rounded-full flex items-center justify-center text-white">
                      <Bot size={15} />
                    </div>
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"
                        style={{ animationDelay: "0.15s" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"
                        style={{ animationDelay: "0.3s" }}
                      />
                    </span>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* Input Action Area */}
              <div className="p-3 border-t border-gray-100 bg-white">
                <a
                  href={waLink("Hello Khyber Medical Lab, I need help.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-xs font-bold text-[#25D366] mb-2 hover:underline"
                >
                  <WhatsAppIcon size={14} /> Chat with our team on WhatsApp
                </a>
                <form onSubmit={send} className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your question..."
                    data-testid="chatbot-input"
                    className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 focus:border-[#0070cd] outline-none text-sm"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="chatbot-send"
                    className="w-11 h-11 bg-[#0070cd] hover:bg-[#063089] text-white rounded-full flex items-center justify-center disabled:opacity-50"
                  >
                    <Send size={17} />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons Stack */}
        <div className="flex flex-col gap-3">
          {/* Patient Reports — sits above WhatsApp, jumps straight to the report lookup page */}
          <button
            onClick={() => navigate(PATIENT_REPORTS_ROUTE)}
            data-testid="patient-reports-float"
            title="Find My Reports"
            className="w-14 h-14 bg-[#0070cd] hover:bg-[#063089] text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 group relative"
          >
            <FileText size={28} />
            <span className="absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <span className="bg-[#063089] text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                Find My Reports
              </span>
              <ChevronDown size={16} className="text-[#063089] -mt-0.5 animate-bounce" />
            </span>
          </button>

          <a
            href={waLink("Hello Khyber Medical Lab, I have a query.")}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="whatsapp-float"
            className="w-14 h-14 bg-[#25D366] hover:bg-[#1da851] text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110"
          >
            <WhatsAppIcon size={30} />
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            data-testid="chatbot-toggle"
            className="w-14 h-14 bg-[#0070cd] hover:bg-[#063089] text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110"
          >
            {open ? <X size={26} /> : <MessageCircle size={28} />}
          </button>
        </div>
      </div>
    </>
  );
};

export default FloatingWidgets;
