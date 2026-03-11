import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import ScanLine from '@/components/ui/ScanLine'
import HomePage from '@/pages/HomePage'
import ScrollToTop from '@/components/ui/ScrollToTop'

import WebDevelopmentPage from '@/pages/WebDevelopmentPage'
import CareerConsultingPage from '@/pages/CareerConsultingPage'
import AIAutomationPage from '@/pages/AIAutomationPage'

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      <ScanLine />
      <div className="relative min-h-screen bg-obsidian noise-overlay">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
             {/* ── NEW service page routes ───────────────── */}
          <Route path="/services/web-development" element={<WebDevelopmentPage/>} />
          <Route path="/services/career-consulting" element={<CareerConsultingPage />} />
          <Route path="/services/ai-automation" element={<AIAutomationPage />} />
        </Routes>
        <Footer />
      </div>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#13131f',
            color: '#f0f0ff',
            border: '1px solid #1e1e32',
            fontFamily: 'DM Sans, sans-serif',
          },
        }}
      />
    </Router>
  )
}
