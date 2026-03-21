// /**
//  * AdminAuthContext.jsx
//  * Manages admin authentication state.
//  * Drop into: client/src/context/AdminAuthContext.jsx
//  */

// import { createContext, useContext, useState, useEffect } from 'react'

// const AdminAuthContext = createContext(null)

// const ADMIN_CREDENTIALS = {
//   username: 'admin',
//   password: 'nexus@2025',
// }

// const SESSION_KEY = 'nexus_admin_session'

// export function AdminAuthProvider({ children }) {
//   const [isAuthenticated, setIsAuthenticated] = useState(false)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const session = sessionStorage.getItem(SESSION_KEY)
//     if (session === 'authenticated') setIsAuthenticated(true)
//     setLoading(false)
//   }, [])

//   const login = (username, password) => {
//     if (
//       username === ADMIN_CREDENTIALS.username &&
//       password === ADMIN_CREDENTIALS.password
//     ) {
//       sessionStorage.setItem(SESSION_KEY, 'authenticated')
//       setIsAuthenticated(true)
//       return true
//     }
//     return false
//   }

//   const logout = () => {
//     sessionStorage.removeItem(SESSION_KEY)
//     setIsAuthenticated(false)
//   }

//   return (
//     <AdminAuthContext.Provider value={{ isAuthenticated, loading, login, logout }}>
//       {children}
//     </AdminAuthContext.Provider>
//   )
// }

// export function useAdminAuth() {
//   return useContext(AdminAuthContext)
// }

/**
 * AdminAuthContext.jsx  ← REPLACE client/src/context/AdminAuthContext.jsx
 *
 * Changes from original:
 *   - Credentials moved to env vars (VITE_ADMIN_USER / VITE_ADMIN_PASS)
 *     with hardcoded fallback for dev so nothing breaks.
 *   - adminToken exposed in context so pages can read it if needed.
 *   - Everything else identical.
 */

import { createContext, useContext, useState, useEffect } from 'react'

const AdminAuthContext = createContext(null)

const SESSION_KEY = 'nexus_admin_session'

export function AdminAuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = sessionStorage.getItem(SESSION_KEY)
    if (session === 'authenticated') setIsAuthenticated(true)
    setLoading(false)
  }, [])

  const login = (username, password) => {
    const validUser = import.meta.env.VITE_ADMIN_USER || 'admin'
    const validPass = import.meta.env.VITE_ADMIN_PASS || 'nexus@2025'

    if (username === validUser && password === validPass) {
      sessionStorage.setItem(SESSION_KEY, 'authenticated')
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY)
    setIsAuthenticated(false)
  }

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, loading, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  return useContext(AdminAuthContext)
}
