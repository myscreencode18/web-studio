

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Eye, EyeOff, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const Section = ({ title, children }) => (
  <div className="p-6 rounded-sm" style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
    <h3 className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-6">{title}</h3>
    {children}
  </div>
)

const Field = ({ label, hint, children }) => (
  <div className="mb-5 last:mb-0">
    <label className="block font-mono text-xs tracking-[0.15em] text-text-muted uppercase mb-2">{label}</label>
    {children}
    {hint && <p className="text-xs text-text-muted mt-1.5 font-light">{hint}</p>}
  </div>
)

const inputStyle = {
  background: 'rgba(9,9,15,0.8)',
  border: '1px solid rgba(30,30,50,0.9)',
  borderRadius: '2px',
  color: '#f0f0ff',
  outline: 'none',
}

export default function AdminSettingsPage() {
  const [showPass, setShowPass] = useState(false)
  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState({ name: 'Nexus Studio', email: 'hello@nexusstudio.io', phone: '+91 98765 43210', tagline: 'Building Intelligent Digital Systems' })
  const [notif, setNotif] = useState({ emailNew: true, emailWon: true, dailySummary: false, weeklySummary: true })
  const [creds, setCreds] = useState({ username: 'admin', password: 'nexus@2025' })

  const handleSave = () => {
    setSaved(true)
    toast.success('Settings saved successfully.')
    setTimeout(() => setSaved(false), 3000)
  }

  const ToggleSwitch = ({ value, onChange }) => (
    <button
      onClick={() => onChange(!value)}
      className="relative w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0"
      style={{ background: value ? 'linear-gradient(135deg, #4f46e5, #00b8d4)' : 'rgba(30,30,50,0.9)' }}
    >
      <div
        className="absolute w-4 h-4 bg-white rounded-full top-1 transition-all duration-300"
        style={{ left: value ? '24px' : '4px' }}
      />
    </button>
  )

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Agency Profile */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Section title="Agency Profile">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Agency Name">
              <input type="text" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                className="w-full px-4 py-3 text-sm font-body" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'} />
            </Field>
            <Field label="Contact Email">
              <input type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                className="w-full px-4 py-3 text-sm font-body" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'} />
            </Field>
            <Field label="Phone">
              <input type="text" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                className="w-full px-4 py-3 text-sm font-body" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'} />
            </Field>
            <Field label="Tagline">
              <input type="text" value={profile.tagline} onChange={e => setProfile(p => ({ ...p, tagline: e.target.value }))}
                className="w-full px-4 py-3 text-sm font-body" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'} />
            </Field>
          </div>
        </Section>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Section title="Notifications">
          <div className="space-y-4">
            {[
              { key: 'emailNew', label: 'Email on new lead', desc: 'Get notified immediately when a new lead submits a form' },
              { key: 'emailWon', label: 'Email on won project', desc: 'Notification when a lead status is marked as Won' },
              { key: 'dailySummary', label: 'Daily summary email', desc: 'Receive a daily digest of leads and activity' },
              { key: 'weeklySummary', label: 'Weekly report email', desc: 'Weekly summary of pipeline and revenue performance' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between gap-4 p-4 rounded-sm"
                style={{ background: 'rgba(9,9,15,0.5)', border: '1px solid rgba(30,30,50,0.6)' }}>
                <div>
                  <p className="text-sm text-text-primary font-medium">{item.label}</p>
                  <p className="text-xs text-text-muted font-light mt-0.5">{item.desc}</p>
                </div>
                <ToggleSwitch value={notif[item.key]} onChange={v => setNotif(p => ({ ...p, [item.key]: v }))} />
              </div>
            ))}
          </div>
        </Section>
      </motion.div>

      {/* Admin Credentials */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Section title="Admin Credentials">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Username" hint="Used to log into the admin dashboard">
              <input type="text" value={creds.username} onChange={e => setCreds(p => ({ ...p, username: e.target.value }))}
                className="w-full px-4 py-3 text-sm font-body" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'} />
            </Field>
            <Field label="Password" hint="Minimum 8 characters recommended">
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={creds.password}
                  onChange={e => setCreds(p => ({ ...p, password: e.target.value }))}
                  className="w-full px-4 py-3 pr-11 text-sm font-body" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'} />
                <button onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </Field>
          </div>
          <p className="text-xs text-text-muted mt-3 font-mono">
            Note: In production, store credentials securely on the server with hashed passwords.
          </p>
        </Section>
      </motion.div>

      {/* Save button */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
          style={{ background: saved ? 'rgba(16,185,129,0.2)' : 'linear-gradient(135deg, #4f46e5, #00b8d4)', color: saved ? '#10b981' : '#ffffff', border: saved ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(0,229,255,0.2)', borderRadius: '2px' }}>
          {saved ? <><CheckCircle size={15} /> Saved</> : <><Save size={15} /> Save Settings</>}
        </button>
      </motion.div>
    </div>
  )
}
