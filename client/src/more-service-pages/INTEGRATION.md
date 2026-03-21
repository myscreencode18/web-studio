# Batch 2 Service Pages — Integration Guide

Four new service pages. Same design system. Zero interference with anything existing.

---

## New Pages in This Package

| Page | Route | Accent Color |
|------|-------|-------------|
| Data Systems & Business Dashboards | `/services/data-dashboards` | Teal `#06b6d4` |
| Digital Systems & Internal Tools | `/services/internal-tools` | Amber `#f59e0b` |
| Startup MVP Development | `/services/startup-mvp` | Emerald `#10b981` |
| Personal Digital Assets | `/services/personal-digital-assets` | Fuchsia `#e879f9` |

---

## Files in This Package

```
more-service-pages/
├── src/pages/services/
│   ├── DataDashboardsPage.jsx
│   ├── InternalToolsPage.jsx
│   ├── StartupMVPPage.jsx
│   └── PersonalDigitalAssetsPage.jsx
│
├── App.jsx (full updated router - all 7 services)
│   └── Contains routes for ALL 7 pages (Batch 1 + Batch 2)
│
└── Navbar.jsx (full updated - all 7 services in dropdown)
    └── Dropdown now lists all 7 service pages
```

> NOTE: The `App.jsx` and `Navbar.jsx` in this package are complete
> replacements that include BOTH Batch 1 and Batch 2 routes/links.
> You only need to keep one version of each file.

---

## Integration Steps

### Step 1 — Copy the 4 new page files

```bash
cp more-service-pages/src/pages/services/DataDashboardsPage.jsx \
   nexus-studio/client/src/pages/services/

cp more-service-pages/src/pages/services/InternalToolsPage.jsx \
   nexus-studio/client/src/pages/services/

cp more-service-pages/src/pages/services/StartupMVPPage.jsx \
   nexus-studio/client/src/pages/services/

cp more-service-pages/src/pages/services/PersonalDigitalAssetsPage.jsx \
   nexus-studio/client/src/pages/services/
```

### Step 2 — Replace App.jsx (adds 4 new routes, keeps existing 3)

```bash
cp "more-service-pages/App.jsx (full updated router - all 7 services)" \
   nexus-studio/client/src/App.jsx
```

### Step 3 — Replace Navbar.jsx (adds 4 new services to dropdown)

```bash
cp "more-service-pages/Navbar.jsx (full updated - all 7 services in dropdown)" \
   nexus-studio/client/src/components/layout/Navbar.jsx
```

### Step 4 — Confirm the ServicePageLayout is already present

The shared `ServicePageLayout.jsx` from Batch 1 is reused by all Batch 2 pages.
It should already be at:
`nexus-studio/client/src/components/service-pages/ServicePageLayout.jsx`

If not (e.g. fresh setup), copy it from the Batch 1 zip first.

---

## Verify

```bash
npm run dev
```

Visit:
- http://localhost:3000/services/data-dashboards
- http://localhost:3000/services/internal-tools
- http://localhost:3000/services/startup-mvp
- http://localhost:3000/services/personal-digital-assets

The Navbar "Services" dropdown should now show all 7 service pages.

---

## No New Dependencies

All 4 pages use only existing packages:
- `framer-motion` ✓
- `lucide-react` ✓
- `react-router-dom` ✓
- Existing CSS classes and `tailwind.config.js` tokens ✓

No `npm install` required.

---

## Complete Service Page Directory (All 7)

| # | Service | Route |
|---|---------|-------|
| 1 | Web Development | `/services/web-development` |
| 2 | Career Consulting | `/services/career-consulting` |
| 3 | AI Automation | `/services/ai-automation` |
| 4 | Data Dashboards | `/services/data-dashboards` |
| 5 | Internal Tools | `/services/internal-tools` |
| 6 | Startup MVP | `/services/startup-mvp` |
| 7 | Personal Digital Assets | `/services/personal-digital-assets` |
