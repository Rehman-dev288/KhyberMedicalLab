import axios from "axios";

// CHANGE THIS to your real backend URL when you go live
export const API = "http://localhost/khyber-lab";

const client = axios.create({ baseURL: API });

// Attach the logged-in user's token (if any) to every request
client.interceptors.request.use((config) => {
  try {
    const stored = localStorage.getItem("khyber_user");
    if (stored) {
      const user = JSON.parse(stored);
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
  } catch (e) {
    // ignore malformed storage
  }
  config.url = mapPathToPhpFile(config.method, config.url);
  return config;
});

// Translates REST-style paths (used throughout the app) into the actual
// individual PHP files on disk, since there's no router/rewrite in place.
function mapPathToPhpFile(method, url) {
  const [path, query] = url.split("?");
  const qs = query ? `?${query}` : "";
  const m = (method || "get").toUpperCase();

  if (path === "/appointments" && m === "POST") return `/appointments_create.php${qs}`;
  if (path === "/appointments/my" && m === "GET") return `/appointments_my.php${qs}`;

  if (path === "/home-sampling" && m === "POST") return `/home_sampling_create.php${qs}`;
  if (path === "/home-sampling/my" && m === "GET") return `/home_sampling_my.php${qs}`;

  if (path === "/admin/stats" && m === "GET") return `/admin_stats.php${qs}`;
  if (path === "/admin/appointments" && m === "GET") return `/admin_appointments.php${qs}`;
  if (path === "/admin/home-sampling" && m === "GET") return `/admin_home_sampling.php${qs}`;
  if (path === "/admin/reports" && m === "GET") return `/admin_reports_list.php${qs}`;
  if (path === "/admin/reports" && m === "POST") return `/admin_reports_upload.php${qs}`;
  if (path === "/admin/admins" && m === "GET") return `/admin_admins_list.php${qs}`;
  if (path === "/admin/admins" && m === "POST") return `/admin_admins_create.php${qs}`;

  // --- Feedback ---
  if (path === "/feedback" && m === "POST") return `/feedback_create.php${qs}`;
  if (path === "/feedback/featured" && m === "GET") return `/feedback_featured.php${qs}`;
  if (path === "/admin/feedback" && m === "GET") return `/admin_feedback.php${qs}`;

  // --- Contact ---
  if (path === "/contact" && m === "POST") return `/contact_create.php${qs}`;
  if (path === "/admin/contact" && m === "GET") return `/admin_contact.php${qs}`;

  let match;
  if ((match = path.match(/^\/admin\/appointments\/(.+)\/status$/)) && m === "PUT") {
    return `/admin_appointment_status.php?id=${encodeURIComponent(match[1])}${query ? "&" + query : ""}`;
  }
  if ((match = path.match(/^\/admin\/home-sampling\/(.+)\/status$/)) && m === "PUT") {
    return `/admin_home_sampling_status.php?id=${encodeURIComponent(match[1])}${query ? "&" + query : ""}`;
  }
  if ((match = path.match(/^\/admin\/feedback\/(.+)\/status$/)) && m === "PUT") {
    return `/admin_feedback_status.php?id=${encodeURIComponent(match[1])}${query ? "&" + query : ""}`;
  }
  if ((match = path.match(/^\/admin\/feedback\/(.+)$/)) && m === "DELETE") {
    return `/admin_feedback_delete.php?id=${encodeURIComponent(match[1])}${query ? "&" + query : ""}`;
  }
  if ((match = path.match(/^\/admin\/reports\/(.+)$/)) && m === "DELETE") {
    return `/admin_reports_delete.php?id=${encodeURIComponent(match[1])}${query ? "&" + query : ""}`;
  }
  if ((match = path.match(/^\/admin\/admins\/(.+)$/)) && m === "DELETE") {
    return `/admin_admins_delete.php?id=${encodeURIComponent(match[1])}${query ? "&" + query : ""}`;
  }
  if ((match = path.match(/^\/reports\/lookup\/(.+)$/)) && m === "GET") {
    return `/reports_lookup.php?report_number=${encodeURIComponent(decodeURIComponent(match[1]))}${query ? "&" + query : ""}`;
  }
  if ((match = path.match(/^\/reports\/file\/(.+)$/)) && m === "GET") {
    return `/reports_file.php?report_number=${encodeURIComponent(decodeURIComponent(match[1]))}${query ? "&" + query : ""}`;
  }

  return url; // fallback — unmapped path, sent as-is
}

export const api = client;

// Matches the FastAPI-style error shape the frontend already expects:
// err.response?.data?.detail
export function apiError(detail) {
  if (!detail) return "";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((d) => d.msg || d).join(", ");
  return "Something went wrong. Please try again.";
}

// CHANGE THIS to your real WhatsApp number
const WHATSAPP_NUMBER = "92XXXXXXXXXX";

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
