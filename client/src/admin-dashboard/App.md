/**
 * App.jsx — FINAL COMPLETE VERSION
 * Includes: public site + all service pages + full admin dashboard
 * Replace client/src/App.jsx with this file.
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

// ── Public site ────────────────────────────────────────────────────
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import ScanLine from '@/components/ui/ScanLine'
import ScrollToTop from '@/components/ui/ScrollToTop'
import HomePage from '@/pages/HomePage'

// ── Service pages ─────────────────────────────────────────────────
import WebDevelopmentPage from '@/pages/services/WebDevelopmentPage'
import CareerConsultingPage from '@/pages/services/CareerConsultingPage'
import AIAutomationPage from '@/pages/services/AIAutomationPage'
import DataDashboardsPage from '@/pages/services/DataDashboardsPage'
import InternalToolsPage from '@/pages/services/InternalToolsPage'
import StartupMVPPage from '@/pages/services/StartupMVPPage'
import PersonalDigitalAssetsPage from '@/pages/services/PersonalDigitalAssetsPage'
import GrowthSystemPage from '@/pages/services/GrowthSystemPage'

// ── Admin ─────────────────────────────────────────────────────────
import { AdminAuthProvider } from '@/context/AdminAuthContext'
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute'
import AdminLayout from '@/components/admin/layout/AdminLayout'
import AdminLoginPage from '@/pages/admin/AdminLoginPage'
import AdminOverviewPage from '@/pages/admin/AdminOverviewPage'
import AdminLeadsPage from '@/pages/admin/AdminLeadsPage'
import AdminMessagesPage from '@/pages/admin/AdminMessagesPage'
import AdminAnalyticsPage from '@/pages/admin/AdminAnalyticsPage'
import AdminSettingsPage from '@/pages/admin/AdminSettingsPage'

// ── Public layout wrapper ─────────────────────────────────────────
const PublicLayout = ({ children }) => (
  <div className="relative min-h-screen bg-obsidian noise-overlay">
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
        <Toaster position="bottom-right"
          toastOptions={{ style: { background: '#13131f', color: '#f0f0ff', border: '1px solid #1e1e32', fontFamily: 'DM Sans, sans-serif' } }} />

        <Routes>
          {/* ── Public site ─────────────────────────────── */}
          <Route path="/" element={
            <>
              <CustomCursor />
              <ScanLine />
              <PublicLayout>
                <HomePage />
              </PublicLayout>
            </>
          } />

          {/* Service pages */}
          {[
            ['/services/web-development',        <WebDevelopmentPage />],
            ['/services/career-consulting',       <CareerConsultingPage />],
            ['/services/ai-automation',           <AIAutomationPage />],
            ['/services/data-dashboards',         <DataDashboardsPage />],
            ['/services/internal-tools',          <InternalToolsPage />],
            ['/services/startup-mvp',             <StartupMVPPage />],
            ['/services/personal-digital-assets', <PersonalDigitalAssetsPage />],
            ['/services/growth-system',           <GrowthSystemPage />],
          ].map(([path, element]) => (
            <Route key={path} path={path} element={
              <>
                <CustomCursor />
                <ScanLine />
                <PublicLayout>{element}</PublicLayout>
              </>
            } />
          ))}

          {/* ── Admin ────────────────────────────────────── */}
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route path="/admin/*" element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>   
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminOverviewPage />} />
            <Route path="leads"     element={<AdminLeadsPage />} />
            <Route path="messages"  element={<AdminMessagesPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="settings"  element={<AdminSettingsPage />} />
          </Route>
        </Routes>
      </Router>
    </AdminAuthProvider>
  )
}
