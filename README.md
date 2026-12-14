# 🍽️ FoodBridge – Smart Food Rescue & Distribution Platform

**Tagline:** "Reducing Food Waste, Feeding Lives."

---

## 📋 Project Overview

FoodBridge is a production-ready React frontend capstone application that connects:
- **Donors** – restaurants, hostels, households with surplus food
- **NGOs** – shelters and organizations that claim and distribute food
- **Volunteers** – individuals who pick up and deliver food
- **Admin** – platform administrators

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 & CSS3 | Semantic layout, Flexbox, Grid, responsive UI |
| JavaScript ES6+ | Modular logic, `IntersectionObserver`, `fetch` |
| React 19 (via Vite) | Component-based UI, `React.lazy`, `Suspense`, `React.memo` |
| React Router DOM | Client-side routing, nested routes, protected routes |
| Context API & Redux Toolkit | Auth/Food/Toast state + Rescue Cart slice |
| Axios | Third-party REST API client (`GitHubViewer`) |
| Jest & React Testing Library | Unit, UI, and integration tests |
| Vercel & Netlify Config | SPA production deployment (`vercel.json`, `netlify.toml`) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation & Environment Setup
```bash
# Install dependencies
npm install

# Copy environment variables template
cp .env.example .env

# Start development server
npm run dev
```

### Run Tests (Jest + React Testing Library)
```bash
npm test
```

### Build for Production
```bash
npm run build
npm run preview
```

---

## 📄 Key Routes & Features

| Route | Feature |
|---|---|
| `/` | Landing page |
| `/food` | Browse food with search, filter, sort, **Pagination & Infinite Scroll** |
| `/food/:id` | Dynamic food details & claim/portion counter |
| `/donate` | Protected Donor form with validation |
| `/deliveries` | Protected Volunteer delivery tabs & status updates |
| `/recipes` | Third-party API (`fetch` + TheMealDB) with loading/retry |
| `/github` | Third-party API (`axios` + GitHub Profile Viewer) with debounce & retry |
| `/register` | Registration mini-project with full field validation |
| `/cart` | Redux Toolkit Rescue Cart |
| `/dashboard/*` | Protected nested role-based dashboards + tested card/badge components |

---

## ☁️ Deployment (Vercel / Netlify)

- **Vercel:** Configured via `vercel.json` SPA rewrites (`/(.*) -> /index.html`).
- **Netlify:** Configured via `netlify.toml` (`npm run build`, publish `dist`, `/* -> /index.html`).
- **Environment Variables:** Configure `VITE_APP_NAME`, `VITE_RECIPE_API_URL`, `VITE_GITHUB_API_URL`, and `VITE_ITEMS_PER_PAGE` in your hosting dashboard (see `.env.example`).
