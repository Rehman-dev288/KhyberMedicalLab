import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/ui/Navbar.jsx";
import Footer from "./components/ui/Footer.jsx";
import AdminFooter from "./components/ui/AdminFooter";
import FloatingWidgets from "./components/ui/FloatingWidgets.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

import HomePage from "./pages/HomePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import CertifiedPage from "./pages/CertifiedPage.jsx";
import PackagesPage from "./pages/PackagesPage.jsx";
import PatientReports from "./pages/PatientReports.jsx";
import SignInPage from "./pages/SignInPage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import BookAppointment from "./pages/BookAppointment.jsx";
import HomeSampling from "./pages/HomeSampling.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function AppLayout() {
  const location = useLocation();

  const hideNavbar = [
    "/signin",
    "/signup",
    "/forgot-password",
    "/admin-login",
  ].includes(location.pathname);

  const hideFooterAndWidgets = [
    "/signin",
    "/signup",
    "/forgot-password",
    "/admin-login",
    "/admin-dashboard",
  ].includes(location.pathname);

  const showAdminFooter = location.pathname === "/admin-dashboard";

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {!hideNavbar && <Navbar />}

      <main className="flex-grow">
        <AuthProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/certified" element={<CertifiedPage />} />
            <Route path="/reports" element={<PatientReports />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/home-sampling" element={<HomeSampling />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/admin-login" element={<SignInPage />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />

            <Route
              path="*"
              element={
                <div className="p-8 text-center font-bold">
                  404 - Page Not Found
                </div>
              }
            />
          </Routes>
        </AuthProvider>
      </main>

      {showAdminFooter && <AdminFooter />}

      {!hideFooterAndWidgets && <FloatingWidgets />}
      {!hideFooterAndWidgets && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppLayout />
    </Router>
  );
}

export default App;
