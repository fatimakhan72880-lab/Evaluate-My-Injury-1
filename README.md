# Evaluate My Injury

**Evaluate My Injury** is a web platform built to help individuals involved in auto and personal injury accidents request a free, confidential, no-obligation case review and connect with independent participating attorneys.

---

## Overview

Evaluate My Injury guides injured drivers, passengers, pedestrians, and clients seeking a second legal opinion through a structured case evaluation flow. Visitors can review key process details, explore covered accident categories, generate a downloadable PDF summary of their submission, and send their inquiry directly for attorney follow-up.

### Supported States
- New Jersey
- New York
- Pennsylvania
- Connecticut
- Maryland
- Virginia

---

## Key Features

- **Role-Based Guided Case Intake**: Dedicated pathways for **Drivers**, **Passengers**, and **Pedestrians**, plus a second-opinion route for individuals already represented by counsel.
- **Interactive Case Review Modal**: Multi-step intake form with client-side validation, sanitization, and instant submission handling.
- **Instant PDF Case Summary**: Generates a clean, formatted summary of submitted case details (`jspdf`).
- **Automated Email Notifications**: Supports client-side notification and auto-reply delivery via **EmailJS** as well as optional server-side delivery via **Resend**.
- **Comprehensive Information Pages**:
  - `/` — Home overview, process highlights, and direct case review entry points
  - `/how-it-works` — Step-by-step walkthrough of the evaluation process
  - `/case-types` — Covered motor vehicle and injury claim categories
  - `/already-represented` — Guidance for claimants considering a second opinion
  - `/participating-attorneys` — Standards and network overview for participating law firms
  - `/faq` — Frequently asked questions with accordion navigation
  - `/contact` — Direct contact options and inquiry access
  - `/privacy-policy` & `/terms` — Legal disclosures, cookie consent, and policy documentation
- **SEO & Security Ready**: Server-side HTML meta injection, dynamic `robots.txt` and `sitemap.xml`, input sanitization (`dompurify`), security headers, and Cloudflare Workers compatibility.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, React Router DOM
- **Styling & Motion**: Tailwind CSS v4, GSAP, Motion, Lucide Icons
- **Backend & Edge Runtime**: Express (`server.ts`) for Node.js, Cloudflare Workers (`worker.ts` + `wrangler.jsonc`)
- **Utilities**: EmailJS (`@emailjs/browser`), jsPDF, DOMPurify

---

## Project Structure

```text
├── public/                 # Static assets, favicons, manifest, ads.txt, robots & sitemap
├── server/                 # Server-side security helpers and SEO HTML metadata handlers
├── src/
│   ├── assets/images/      # Optimized WebP editorial imagery
│   ├── components/         # UI, layout, review modal, legal, ads, and page sections
│   ├── config/             # AdSense configuration
│   ├── data/               # Intake schema, media paths, SEO config, and site copy
│   ├── hooks/              # Scroll reveal and animation hooks
│   ├── pages/              # Route page components
│   └── utils/              # Email notifications, PDF export, and input sanitization
├── server.ts               # Express server entry point
├── worker.ts               # Cloudflare Worker entry point
├── wrangler.jsonc          # Cloudflare deployment configuration
└── .env.example            # Environment variable template
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

Key variables:
- `PORT` — Server port (default `3000`)
- `APP_URL` / `VITE_SITE_URL` — Public site URL for links and SEO metadata
- `SESSION_SECRET` — Secret used for signing inquiry session tokens
- `VITE_NOTIFICATION_EMAIL` / `NOTIFICATION_EMAIL` — Destination address for case review notifications
- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` — EmailJS configuration
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL` — Optional server-side Resend email credentials

### 3. Run Development Server
```bash
npm run dev
```
The application runs on `http://localhost:3000`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server with `tsx server.ts` |
| `npm run build` | Builds the production frontend bundle into `dist/` |
| `npm run start` | Runs the production Node server |
| `npm run preview` | Previews the built Vite bundle locally |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Removes build output artifacts |

---

## Deployment

### Node.js
```bash
npm run build
npm run start
```

### Cloudflare Workers
Ensure `VITE_*` build variables are configured in your Cloudflare build environment, then build and deploy with Wrangler:
```bash
npm run build
npx wrangler deploy
```

---

## License

Private project — all rights reserved.
