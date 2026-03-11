# Service Pages — Integration Guide

This folder contains **three complete service pages** for the Nexus Studio website,
plus updated `App.jsx` and `Navbar.jsx` files to wire everything together.

**Zero interference with existing code** — you are only adding files and replacing
two files that need the new routes/links.

---

## Folder Contents

```
service-pages/
├── src/
│   ├── components/
│   │   └── service-pages/
│   │       └── ServicePageLayout.jsx     ← Shared layout for all 3 pages
│   └── pages/
│       └── services/
│           ├── WebDevelopmentPage.jsx    ← /services/web-development
│           ├── CareerConsultingPage.jsx  ← /services/career-consulting
│           └── AIAutomationPage.jsx      ← /services/ai-automation
│
├── App.jsx (updated router)              ← Replace existing App.jsx
├── Navbar.jsx (updated with dropdown)   ← Replace existing Navbar.jsx
└── INTEGRATION.md                        ← This file
```

---

## Step-by-Step Integration

### Step 1 — Copy new component folder

```bash
cp -r service-pages/src/components/service-pages \
      nexus-studio/client/src/components/
```

This adds `ServicePageLayout.jsx` — the shared wrapper used by all 3 pages.

---

### Step 2 — Copy new pages folder

```bash
mkdir -p nexus-studio/client/src/pages/services

cp service-pages/src/pages/services/WebDevelopmentPage.jsx \
   nexus-studio/client/src/pages/services/

cp service-pages/src/pages/services/CareerConsultingPage.jsx \
   nexus-studio/client/src/pages/services/

cp service-pages/src/pages/services/AIAutomationPage.jsx \
   nexus-studio/client/src/pages/services/
```

---

### Step 3 — Replace App.jsx

```bash
cp "service-pages/App.jsx (updated router)" \
   nexus-studio/client/src/App.jsx
```

This adds three new routes — the existing `/` route is completely untouched.

**New routes added:**
- `/services/web-development`
- `/services/career-consulting`
- `/services/ai-automation`

---

### Step 4 — Replace Navbar.jsx

```bash
cp "service-pages/Navbar.jsx (updated with dropdown)" \
   nexus-studio/client/src/components/layout/Navbar.jsx
```

This replaces the static "Services" nav link with a hover dropdown that shows
all three service pages. All other nav behaviour is identical to the original.

---

### Step 5 — Verify

```bash
cd nexus-studio
npm run dev
```

Then visit:
- `http://localhost:3000/services/web-development`
- `http://localhost:3000/services/career-consulting`
- `http://localhost:3000/services/ai-automation`

The navbar "Services" item should show a dropdown with all three links.

---

## What Each Page Contains

Every page follows the same 8-section structure:

| # | Section | Description |
|---|---------|-------------|
| 1 | **Hero** | Full headline, animated orbs, dual CTA buttons |
| 2 | **Stats** | 4 outcome metrics with gradient number display |
| 3 | **Sub-Services** | Individual service breakdown cards |
| 4 | **Problem/Solution** | The real challenge + how you solve it |
| 5 | **Deliverables** | Full itemised list of what's included |
| 6 | **Process** | Step-by-step methodology with connectors |
| 7 | **Ideal For** | Target audience tags |
| 8 | **Final CTA** | Strong closing call to action |

Each page also has a **floating bottom CTA bar** that persists while scrolling.

---

## Design System

All pages use the same tokens from your existing `tailwind.config.js`:

| Page | Primary Accent |
|------|---------------|
| Web Development | `#00e5ff` (cyan) |
| Career Consulting | `#7c3aed` (violet) |
| AI Automation | `#4f46e5` (indigo) + `#00e5ff` |

Fonts, backgrounds, glassmorphism cards, and grid patterns are all identical to
your homepage — these pages are seamlessly part of the same visual system.

---

## No Dependencies Added

These pages use only what's already installed in your project:
- `framer-motion` ✓
- `lucide-react` ✓
- `react-router-dom` ✓
- Your existing CSS classes ✓

No `npm install` required.
