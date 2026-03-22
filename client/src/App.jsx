

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

// Layout + UI
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import ScanLine from '@/components/ui/ScanLine'
import ScrollToTop from '@/components/ui/ScrollToTop'

// Pages
import HomePage from '@/pages/HomePage'

import WebDevelopmentPage from '@/pages/WebDevelopmentPage'
import CareerConsultingPage from '@/pages/CareerConsultingPage'
import AIAutomationPage from '@/pages/AIAutomationPage'

import DataDashboardsPage from '@/pages/DataDashboardsPage'
import InternalToolsPage from '@/pages/InternalToolsPage'
import StartupMVPPage from '@/pages/StartupMVPPage'
import PersonalDigitalAssetsPage from '@/pages/PersonalDigitalAssetsPage'
import GrowthSystemPage from '@/pages/GrowthSystemPage'

// Admin
import { AdminAuthProvider } from '@/context/AdminAuthContext'
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute'
import AdminLayout from '@/components/admin/layout/AdminLayout'
import AdminLoginPage from '@/pages/admin/AdminLoginPage'
import AdminOverviewPage from '@/pages/admin/AdminOverviewPage'
import AdminLeadsPage from '@/pages/admin/AdminLeadsPage'
import AdminMessagesPage from '@/pages/admin/AdminMessagesPage'
import AdminAnalyticsPage from '@/pages/admin/AdminAnalyticsPage'
import AdminSettingsPage from '@/pages/admin/AdminSettingsPage'

// Optional 404 page (create if not exists)
import NotFoundPage from '@/pages/NotFoundPage'

// ── Public Layout ─────────────────────────────
const PublicLayout = ({ children }) => (
  <div className="relative min-h-screen bg-obsidian noise-overlay">
    <CustomCursor />
    <ScanLine />
    <Navbar />
    {children}
    <Footer />
  </div>
)

export default function App() {
  return (
    <AdminAuthProvider>
      <Router>
        <ScrollToTop />

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#13131f',
              color: '#f0f0ff',
              border: '1px solid #1e1e32',
              fontFamily: 'DM Sans, sans-serif'
            }
          }}
        />

        <Routes>
          {/* ── Public Routes ───────────────────────── */}

          <Route
            path="/"
            element={
              <PublicLayout>
                <HomePage />
              </PublicLayout>
            }
          />

          {/* Service Pages */}
          {[
            ['/services/web-development', <WebDevelopmentPage />],
            
            ['/services/ai-automation', <AIAutomationPage />],
            ['/services/data-dashboards', <DataDashboardsPage />],
            ['/services/internal-tools', <InternalToolsPage />],
            ['/services/startup-mvp', <StartupMVPPage />],
            ['/services/personal-digital-assets', <PersonalDigitalAssetsPage />],
            ['/services/growth-system', <GrowthSystemPage />],
          ].map(([path, element]) => (
            <Route
              key={path}
              path={path}
              element={<PublicLayout>{element}</PublicLayout>}
            />
          ))}

          {/* ── Admin Routes ───────────────────────── */}

          {/* Redirect /admin → /admin/login */}
         

         

          {/* Protected Admin */}
          <Route
            path="/dndadmin/*"
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dndadmin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminOverviewPage />} />
            <Route path="leads" element={<AdminLeadsPage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

 {/* Login */}
          <Route path="/dndadmin/login" element={<AdminLoginPage />} />

          {/* ── 404 Fallback ───────────────────────── */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </AdminAuthProvider>
  )
}