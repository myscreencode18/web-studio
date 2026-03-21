

import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
const AdminAuthContext = createContext(null)
const SESSION_KEY = 'nexus_admin_session'
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export function AdminAuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) setIsAuthenticated(true)
    setLoading(false)
  }, [])


const login = async (username, password) => {
  try {
    const res = await axios.post(`${API}/api/auth/login`, {
      username,
      password,
    })

    const token = res.data.token

    localStorage.setItem('token', token)
    setIsAuthenticated(true)

    return true
  } catch (err) {
    console.error(err)
    return false
  }
}


  const logout = () => {
    localStorage.removeItem('token')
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
