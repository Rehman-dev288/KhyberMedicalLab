# 🔬 Khyber Medical Lab - Frontend Web Application

[![React](https://img.shields.io/badge/Frontend-React%20%7C%20TailwindCSS-blue?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build%20Tool-Vite-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Vercel](https://img.shields.io/badge/Deployment-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com/)
[![PHP](https://img.shields.io/badge/Backend-PHP%20%7C%20MySQL-777BB4?style=flat-square&logo=php)](https://www.php.net/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

A complete, production-grade, and highly responsive Healthcare and Laboratory Information Management System (LIMS) frontend interface designed for **Khyber Medical Lab**. This application provides a seamless, modern user experience for patients and laboratory administrators alike.

🔗 **Live Demo:** [View the Live Deployment on Vercel](https://khybermedicallab.vercel.app) 

> **Developed with 💖 by [Rehman-dev288](https://github.com/Rehman-dev288)**

---

## 📖 Project Overview

Khyber Medical Lab is a real-world, industry-grade **Laboratory Information Management System (LIMS)** frontend designed to modernize clinical testing workflows and elevate patient care. 

In the healthcare sector, user trust and interface speed are critical. This application is engineered with a **production-first mindset**, focusing heavily on:
- **Performance:** Optimized asset loading, smooth Framer Motion transitions, and a highly responsive design system that scales seamlessly from small mobile viewports to large clinical monitors.
- **State-Driven UI:** Clean separation of concerns with React's Context API to manage complex global states (like authentication, booking schedules, and cart management) without performance bottlenecks.
- **Component Scalability:** Atomic design principles applied throughout the codebase, making UI elements (like modals, tables, and buttons) highly reusable and easily maintainable.

---

## 🌟 Key Features & Interfaces

### 👤 Patient Portal Experience
- **Interactive Dashboard:** Clean, intuitive UI layout built for user profile management and quick action shortcuts.
- **Online Test Booking Interface:** Fully designed workflows for searching, filtering, and booking clinical lab tests or bundled health packages.
- **Home Sample Collection Forms:** Structured multi-step registration forms for booking localized medical technician home visits.
- **Dynamic AI Health Assistant Chat UI:** A modern conversational interface component designed for instant user queries and support.
- **Secure Report Downloader View:** A dedicated area for patients to view, track, and download digital PDF lab reports.

### 🛡️ Admin & Lab Management Dashboard UI
- **Secure Portal Access:** Styled, guarded login interfaces built specifically for administrative roles.
- **Live Patient Request Tracker:** Rich data tables containing interactive filtering and status indicator mockups (Pending, Confirmed, Completed).
- **Dynamic Content Management (CRUD):** Dedicated UI panels for managing tests, custom healthcare packages, and baseline pricing details.

---

## 🛠️ Tech Stack & Architecture

- **Core Library:** React.js (v18+)
- **Build Tool:** Vite (For ultra-fast Hot Module Replacement)
- **Styling Architecture:** Tailwind CSS (Modern, responsive utility-first grid layout)
- **Routing:** React Router DOM
- **Global State & Session Handling:** Custom React `AuthContext` implementation
- **Iconographies:** Lucide React
- **Motion & Transitions:** Framer Motion

---

## 📁 Repository Structure

```text
KhyberMedicalLab/
├── frontend/                 # React Single Page Application (SPA)
│   ├── public/               # Static public assets (Favicons, media assets)
│   ├── src/
│   │   ├── assets/           # Application images, branding elements, and SVGs
│   │   ├── components/       # Reusable layout fragments (Header, Footer, Navigation)
│   │   │   └── ui/           # Highly modular atomic UI units (Buttons, Modals, Widgets)
│   │   ├── context/          # authContext.jsx managing global app authentication states
│   │   ├── pages/            # View routers (HomePage, AboutPage, ServicesPage, AdminDashboard)
│   │   └── services/         # Client-side API integration layers & Supabase configurations
│   │   ├── App.jsx           # Main application shell & routing definitions
│   │   └── main.jsx          # Application entry point
│   ├── tailwind.config.js    # Design system configuration
│   └── vite.config.js        # Build pipeline configuration
└── README.md                 # Project Documentation
```

---

## 🚀 Local Installation & Setup

Follow these simple steps to spin up the frontend on your local development server:

### Prerequisites
- **Node.js** (v16.x or higher recommended)
- **npm** (Node Package Manager)

### Step-by-Step Execution

1. **Clone the Repository**
   ```bash
   git clone [https://github.com/Rehman-dev288/KhyberMedicalLab.git](https://github.com/Rehman-dev288/KhyberMedicalLab.git)
   cd KhyberMedicalLab/frontend
   ```

2. **Install Project Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a standard `.env` file in the root of the `frontend/` directory by copying the example provided:
   ```bash
   cp .env.example .env
   ```
   Open the newly created `.env` file and update your client-side environment configurations (such as API base URLs or client keys).

4. **Launch the Local Server**
   ```bash
   npm run dev
   ```
   The application will now be running locally at `http://localhost:5173/`.

---

## 📝 License
Distributed under the MIT License. See `LICENSE` for more information.

---

## 🔒 Client Privacy Notice
> [!NOTE]  
> To comply with strict Non-Disclosure Agreements (NDAs) and protect proprietary business logic, the production backend server scripts, secure database architectural schemas, and sensitive cloud configurations have been completely omitted from this public repository. This repository functions exclusively to display the architectural quality, user experience design, and clean-code implementation of the application's frontend core.
