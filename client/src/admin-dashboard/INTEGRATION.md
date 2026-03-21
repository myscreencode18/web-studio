# Admin Dashboard — Integration Guide

Complete admin dashboard with 5 pages, protected auth, and full lead/message management.

---

## What's Included

| File | Location | Purpose |
|------|----------|---------|
| `AdminAuthContext.jsx` | `src/context/` | Login state with sessionStorage |
| `adminData.js` | `src/utils/` | Realistic mock data (replace with API calls) |
| `AdminLoginPage.jsx` | `src/pages/admin/` | Login screen — demo: admin / nexus@2025 |
| `AdminOverviewPage.jsx` | `src/pages/admin/` | Stats, revenue chart, recent leads, activity |
| `AdminLeadsPage.jsx` | `src/pages/admin/` | Full CRM with pipeline, filters, status drawer |
| `AdminMessagesPage.jsx` | `src/pages/admin/` | Contact form inbox with read/star/reply |
| `AdminAnalyticsPage.jsx` | `src/pages/admin/` | Donut charts, funnel, trend line, source breakdown |
| `AdminSettingsPage.jsx` | `src/pages/admin/` | Profile, notifications, credentials |
| `AdminLayout.jsx` | `src/components/admin/layout/` | Main dashboard wrapper with sidebar + topbar |
| `AdminSidebar.jsx` | `src/components/admin/layout/` | Navigation with badges, mobile-responsive |
| `AdminTopbar.jsx` | `src/components/admin/layout/` | Header with notifications dropdown |
| `AdminProtectedRoute.jsx` | `src/components/admin/` | Redirects to login if not authenticated |
| `App.jsx` | `src/` | Complete App.jsx with all routes wired |
| `server/routes/admin.js` | `server/routes/` | Express API for real MongoDB data |

---

## Integration Steps

### Step 1 — Copy all files

```bash
# Context
cp admin-dashboard/src/context/AdminAuthContext.jsx \
   nexus-studio/client/src/context/

# Utils
cp admin-dashboard/src/utils/adminData.js \
   nexus-studio/client/src/utils/

# Pages
cp admin-dashboard/src/pages/admin/*.jsx \
   nexus-studio/client/src/pages/admin/

# Layout components
mkdir -p nexus-studio/client/src/components/admin/layout
cp admin-dashboard/src/components/admin/layout/*.jsx \
   nexus-studio/client/src/components/admin/layout/

cp admin-dashboard/src/components/admin/AdminProtectedRoute.jsx \
   nexus-studio/client/src/components/admin/

# Replace App.jsx (complete version with admin routes)
cp admin-dashboard/App.jsx \
   nexus-studio/client/src/App.jsx

# Server route (optional — for real MongoDB data)
cp admin-dashboard/server/routes/admin.js \
   nexus-studio/server/routes/
```

### Step 2 — Add server route (optional)

In `server/index.js`, add:
```js
import adminRoutes from './routes/admin.js'
app.use('/api/admin', adminRoutes)
```

Add to `server/.env`:
```
ADMIN_SECRET=nexus-admin-secret
```

---

## Admin URLs

| URL | Page |
|-----|------|
| `/admin` | Login screen |
| `/admin/dashboard` | Overview — stats, revenue, leads |
| `/admin/leads` | Lead pipeline with CRM drawer |
| `/admin/messages` | Contact form inbox |
| `/admin/analytics` | Charts and performance |
| `/admin/settings` | Profile and config |

**Demo credentials:** `admin` / `nexus@2025`
(Change in `AdminAuthContext.jsx` → `ADMIN_CREDENTIALS`)

---

## Dashboard Features

### Overview Page
- 4 stat cards (leads, new, conversion, revenue)
- Animated revenue bar chart (8 months)
- Lead breakdown by service (horizontal bars)
- Recent leads mini-list (click → leads page)
- Live activity feed

### Leads Page
- Pipeline status strip (count by stage)
- Search by name, email, company, service
- Filter by status and priority
- Click any lead → side drawer opens with:
  - Full contact details and message
  - Status update buttons (6 stages)
  - One-click reply via email

### Messages Page
- Unread count badge
- Filter: All / Unread / Starred
- Click message → drawer with full body
- Toggle read/unread, star/unstar
- Direct mailto reply button

### Analytics Page
- Revenue trend line (SVG animated)
- Leads by service donut chart
- Conversion funnel (all 6 stages)
- Lead source breakdown

### Settings Page
- Agency profile (name, email, phone, tagline)
- Notification toggles (new lead, won, daily, weekly)
- Admin credentials (username/password)

---

## Replacing Mock Data with Real API

In each page, replace the imports from `@/utils/adminData` with `useEffect` + `axios` calls:

```js
// Example: AdminLeadsPage.jsx
import axios from 'axios'

useEffect(() => {
  axios.get('/api/admin/contacts', {
    headers: { 'x-admin-token': 'nexus-admin-secret' }
  }).then(res => setLeadsData(res.data.contacts))
}, [])
```

---

## Security Note

The current auth uses `sessionStorage` with hardcoded credentials — suitable for personal use.

For production, implement:
1. JWT tokens stored in httpOnly cookies
2. Bcrypt password hashing on the server
3. Rate limiting on the login endpoint
4. HTTPS only
