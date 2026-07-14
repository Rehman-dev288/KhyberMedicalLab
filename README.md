# 🔬 Khyber Medical Lab - Full Stack Web Application

[![React](https://img.shields.io/badge/Frontend-React%20%7C%20TailwindCSS-blue?style=flat-square&logo=react)](https://react.dev/)
[![PHP](https://img.shields.io/badge/Backend-PHP%20%7C%20MySQL-777BB4?style=flat-square&logo=php)](https://www.php.net/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

A complete, production-grade, and robust Healthcare and Laboratory Information Management System (LIMS) designed for **Khyber Medical Lab**. This platform bridges the gap between complex laboratory workflows and patients, offering seamless appointment booking, live test tracking, an interactive AI health assistant, and home sample collection.

> **Developed with 💖 by [Rehman-dev288](https://github.com/Rehman-dev288)**

---

## 🌟 Key Features

### 👤 Patient Portal

- **Dashboard & Profile Management:** Complete user profile control with secure credentials.
- **Online Test Booking:** Search and book lab tests or bundled health packages.
- **Home Sample Collection:** Register address and request a professional home-visit medical technician.
- **Interactive Chatbot (Khyber Assistant):** Built-in custom AI chatbot helper for test inquiries, packages, and quick assistance.
- **Digital Report Downloader:** Secure access to PDF lab test reports once uploaded by the admin.

### 🛡️ Admin & Lab Management Dashboard

- **Admin Authentication:** Highly secure sign-in controls (`super_admin` role).
- **Patient Request Tracker:** Live, interactive request tables monitoring status (Pending, Confirmed, Completed).
- **Test & Package Management:** Full CRUD operations to dynamic load packages/prices on the frontend.
- **Report Dispatcher:** Instant PDF uploading system to publish reports to specific patient portals.

---

## 🛠️ Tech Stack & Architecture

### Frontend

- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS (Modern, responsive grid)
- **State Management & Auth:** Custom React AuthContext
- **Icons:** Lucide React
- **Animations:** Framer Motion

### Backend & Database

- **Server Language:** PHP (OOP & Clean Structural scripts)
- **Database:** MySQL
- **Security:** Bcrypt (Blowfish) Password Hashing, Prepared Statements to prevent SQL Injection.

---

## 📁 Repository Structure

```text
KhyberMedicalLab/
├── backend/                  # PHP API & Server-side scripts
│   ├── auth/                 # Signup, Login, & Session Verification APIs
│   ├── config/               # MySQL Database Connection configuration
│   └── [other-scripts].php   # Core business logic APIs
│
├── frontend/                 # React SPA
│   ├── public/               # Public assets (favicon, etc.)
│   │   └── khyber-lab-toour-guide.mp4 # Video Walkthrough for Patients
│   ├── src/
│   │   ├── assets/           # Images, SVGs, and brand elements
│   │   ├── components/ui/    # Highly modular UI units (FloatingWidgets, Buttons)
│   │   ├── context/          # authContext.jsx for global state
│   │   ├── pages/            # View routers (Home, About, Services, AdminDashboard)
│   │   └── services/         # API integration & axios configurations (api.js)
│   └── .env.example          # Sample environment variables configuration file
│
└── README.md                 # Project Documentation

🚀 Local Installation & Setup
Follow these simple steps to run this project on your local machine:

Prerequisites
XAMPP / WampServer (for PHP & MySQL hosting)

Node.js (v16.x or higher)

Git

1. Setup Backend (MySQL & PHP)
Clone the repository inside your local server directory (e.g., xampp/htdocs/):

Bash
git clone [https://github.com/Rehman-dev288/KhyberMedicalLab.git](https://github.com/Rehman-dev288/KhyberMedicalLab.git)
cd KhyberMedicalLab
Start Apache and MySQL modules from your XAMPP Control Panel.

Open phpMyAdmin (http://localhost/phpmyadmin) and create a new database named khyber_lab_db.

Import your database schema (or table configurations).

Run this SQL seed query in the SQL tab to register your Super Admin user:

SQL
INSERT INTO users (first_name, last_name, dob, gender, phone, is_phone_whatsapp, whatsapp, email, password_hash, role, profile_complete)
VALUES ('Admin', 'User', '2000-01-01', 'prefer_not', '00000000000', 1, NULL, 'admin@khyberlab.com', '$2b$12$lwZIJH6/MqW82ritNftmHuF1SRu7BAIf51iC5KTUmrfZM9uqmErKi', 'super_admin', 1);
(Default Admin Credentials: admin@khyberlab.com / Admin@12345)

Update your database configuration settings in backend/config/db.php with your local credentials.

2. Setup Frontend (React)
Navigate to the frontend directory:

Bash
cd frontend
Install the node packages:

Bash
npm install
Create a .env file based on .env.example:

Bash
cp .env.example .env
Set the backend API path in your .env (pointing to your local Apache directory):

Plaintext
VITE_API_BASE_URL=http://localhost/KhyberMedicalLab/backend/
Spin up the development server:

Bash
npm run dev
📽️ User Video Guide
To assist non-technical users, we have integrated a video tour directly into the platform. You can find the walkthrough under:
📁 /frontend/public/khyber-lab-toour-guide.mp4

🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

Fork the Project

Create your Feature Branch (git checkout -b feature/AmazingFeature)

Commit your Changes (git commit -m 'Add some AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License
Distributed under the MIT License. See LICENSE for more information.
```
