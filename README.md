# SRM EventHub — AI-Powered College Event Management System

A centralized platform for SRMIST students, club organizers, faculty coordinators, and admins to manage events end-to-end: discovery, registration, QR attendance, certificate generation, feedback, and analytics.

This is **Module 1 — Folder Structure**, kept lean (99 files total) by grouping closely-related stubs into single files (e.g. all common UI primitives in a handful of files instead of one file each, or Login+Register in one page file). Every functional area from the original spec is still represented; only the *file count* has been consolidated so the skeleton is easy to navigate.

---

## Monorepo Layout

```
srm-eventhub/
├── client/          React (Vite) frontend
├── server/          Node.js + Express backend (MVC)
└── README.md
```

---

## Tech Stack

| Layer | Stack |
|---|---|
| Frontend | React (Vite), Tailwind CSS, Framer Motion, React Router DOM, TanStack Query, Axios, React Hook Form, Zod, React Hot Toast, Lucide Icons, Chart.js/Recharts |
| Backend | Node.js, Express.js (MVC), Mongoose |
| Database | MongoDB |
| Auth | JWT, role-based access, bcrypt password hashing |
| Storage | Cloudinary (posters, certificates, profile photos) |
| Notifications | Email (Nodemailer) + in-app |
| QR | `qrcode` for generation, camera-based scanning for attendance |
| PDF/Certificates | Puppeteer / PDFKit |
| Security | Helmet, rate limiting, input sanitization, role guards |

---

## Backend Structure (`server/`)

```
server/
├── server.js               # entry point
├── app.js                  # Express app + middleware stack
├── package.json / .env.example
├── config/index.js         # db, cloudinary, cors, env — all in one place
├── controllers/            # auth, user, event, registration, attendance,
│                            # certificate, feedback, notification, analytics
├── models/                 # User (Student/Organizer/Faculty/Admin via discriminators),
│                            # Department, Event, Registration, Attendance,
│                            # Certificate, Notification, Feedback, Achievement, ActivityLog
├── routes/                 # one router per controller domain + index.js
├── middlewares/             # auth, role, error, rateLimiter, validate, upload
├── services/                 # email, cloudinary, qr, certificate, ai, analytics
├── validators/schemas.js      # all Zod request-validation schemas
├── jobs/                       # reminderEmail, attendancePrediction, certificateCleanup
├── utils/                       # apiResponse, apiError, asyncHandler, logger, constants
├── templates/                    # email + certificate HTML templates
├── uploads/                       # local scratch space before Cloudinary upload
└── tests/
```

### Database Collections (Module 2 will define full schemas)
`Users (+Student/Organizer/Faculty/Admin), Departments, Events, Registrations, Attendance, Certificates, Notifications, Feedback, Achievements, ActivityLogs`

### API Domains (Module 3 will implement)
`auth, user, event, registration, attendance, certificate, feedback, notification, analytics` (analytics covers dashboard/search/reports/admin)

---

## Frontend Structure (`client/`)

```
client/
├── index.html, package.json, vite.config.js, tailwind.config.js, .env.example
└── src/
    ├── main.jsx, App.jsx, index.css
    ├── components/
    │   ├── common/          # FormControls, Feedback, Overlays, Display
    │   ├── layout/           # SiteChrome, DashboardLayout, PublicLayout, ProtectedRoute
    │   ├── landing/            # Hero, AnimatedBackground, LandingSections
    │   ├── events/              # EventCard, EventBrowseControls, EventDetail
    │   ├── certificates/         # CertificatePreview, CertificateVerifier
    │   ├── analytics/             # AnalyticsCharts
    │   └── dashboard/               # Student/Organizer/Admin overview + chart components
    ├── pages/
    │   ├── public/, auth/, student/, organizer/, admin/   # one file per real route
    ├── routes/                       # AppRoutes, RoleRoutes (student/organizer/admin guards)
    ├── hooks/                          # useAuth, useEvents, useAppData
    ├── context/                         # AuthContext, ThemeContext, NotificationContext
    ├── services/                         # axiosInstance, api.js (all endpoint calls)
    ├── store/                              # authStore, uiStore (zustand)
    └── utils/                               # formatters, constants
```

---

## Roles

| Role | Access |
|---|---|
| Student | Browse/register for events, QR pass, certificates, portfolio, feedback |
| Club Organizer | Create/manage events, scan QR, generate certificates, view analytics |
| Faculty Coordinator | Oversight of department events & attendance |
| Admin | Full system control — users, departments, analytics, logs, settings |

Only `@srmist.edu.in` email addresses are permitted for student registration.

---

## Build Roadmap

- [x] **Module 1 — Folder structure** *(this deliverable)*
- [ ] Module 2 — Database schema (Mongoose models)
- [ ] Module 3 — Backend APIs
- [ ] Module 4 — Authentication (JWT + role-based)
- [ ] Module 5 — Frontend pages
- [ ] Module 6 — Admin Dashboard
- [ ] Module 7 — Student Dashboard
- [ ] Module 8 — Organizer Dashboard
- [ ] Module 9 — QR Attendance
- [ ] Module 10 — Certificate Generation
- [ ] Module 11 — Analytics
- [ ] Module 12 — AI Recommendation
- [ ] Module 13 — Responsive UI polish
- [ ] Module 14 — Deployment Guide

---

## Getting Started (once code is filled in)

```bash
# Backend
cd server
cp .env.example .env
npm install
npm run dev

# Frontend
cd client
cp .env.example .env
npm install
npm run dev
```
