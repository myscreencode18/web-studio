/**
 * AdminLayout.jsx
 * Drop into: client/src/components/admin/layout/AdminLayout.jsx
 */

import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminTopbar from './AdminTopbar'

const pageTitles = {
  '/admin/dashboard': { title: 'Overview',   subtitle: 'Agency performance at a glance' },
  '/admin/leads':     { title: 'Leads',       subtitle: 'All project inquiries and pipeline' },
  '/admin/messages':  { title: 'Messages',    subtitle: 'Contact form submissions' },
  '/admin/analytics': { title: 'Analytics',   subtitle: 'Traffic, services & conversion data' },
  '/admin/settings':  { title: 'Settings',    subtitle: 'Dashboard configuration' },
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const page = pageTitles[pathname] || { title: 'Admin', subtitle: '' }

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: '#060608', fontFamily: "'DM Sans', sans-serif" }}
    >
      <AdminSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminTopbar
          title={page.title}
          subtitle={page.subtitle}
          onMenuOpen={() => setMobileOpen(true)}
        />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
