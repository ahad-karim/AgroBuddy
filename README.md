# AgroBuddy — Agritech B2B Supply Chain Platform

A mobile-first (390px) Agritech B2B supply chain web application connecting Bangladeshi farmers directly with NGOs, smart grading & collection hubs, and wholesale B2B buyers—built with React, Vite, and Tailwind CSS.

## Features & Modules

- **Home & Public Landing (`/home`, `/en-home`, `/bn-home`)**: Ecosystem overview, live impact stats, 4 core pillars, and 3-step workflow.
- **Role-Based Authentication (`/login`, `/en-login`, `/bn-login`)**: Role selection for **Farmer**, **NGO Officer**, **Hub Operator**, and **B2B Buyer** with mobile/OTP & quick demo access.
- **AI Crop Doctor & Grader (`/ai-scanner`, `/en-ai-scanner`, `/bn-ai-scanner`)**: Disease diagnosis and quality grading mode switcher, AR camera viewfinder, confidence/severity meters, treatment advice, Bangla voice guide toggle, and hub batch attachment.
- **Farmer Dashboard & Digital Passbook (`/farmer-passbook`, `/en-farmer`, `/bn-farmer`)**: Circular AI credit score gauge (`810/900`), total hub earnings, active micro-loan tracking, and MFS/hub ledger history.
- **NGO Microfinance Portal (`/ngo-portal`, `/en-ngo`, `/bn-ngo`)**: Portfolio KPIs, AI alternative credit-scoring search, filterable loan application queue, and one-click loan approval.
- **Smart Grading & Collection Hub (`/grading-hub`, `/en-hub`, `/bn-hub`)**: Daily intake capacity bar, harvest batch logging, interactive Grade A/B/C rate selection with instant bKash/Nagad payout calculation, and B2B dispatch queue.
- **Direct B2B Market & Bulk Checkout (`/buyer-marketplace`, `/en-buyer`, `/bn-buyer`, `/buyer-checkout`)**: Wholesale produce catalog with category filters, live cart counter, order summary with middleman savings, payment method selector, and live cold-chain tracker.
- **Bilingual Support**: Dedicated English (`en`) and Bangla (`bn`, using *Hind Siliguri*) flows.
- **Page Directory (`/sitemap`)**: Quick index linking to all 22 screens.

## Tech Stack

- **Frontend:** React 18, React Router v6
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS v3.4 (`@tailwindcss/forms`, `@tailwindcss/container-queries`)
- **Typography & Icons:** Google Fonts (*Plus Jakarta Sans*, *Instrument Sans*, *Source Code Pro*, *Hind Siliguri*) and *Material Symbols Outlined*

## AI Tools Used

- **Google Stitch:** Used to generate the initial UI/UX screens, design system tokens, and HTML/Tailwind prototypes for all 22 pages.
- **Gemini:** Used as the underlying AI model for code generation, component conversion, and structuring, video pitch creation.
- **Antigravity:** Used as the agentic IDE/assistant to convert the Stitch prototypes into a full React + Vite + Tailwind CSS application, configure routing, set up `.gitignore`, and manage repository workflows.
- **Canva AI:** Used for pitch deck template generation.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser (or `http://localhost:5173/sitemap` to browse all 22 pages).

### Production Build

```bash
npm run build
npm run preview
```

