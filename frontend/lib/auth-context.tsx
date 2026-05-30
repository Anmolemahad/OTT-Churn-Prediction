"use client"

import { createContext, useContext, useState } from "react"

const AuthContext = createContext<any>(null)

export function AuthProvider({ children }: any) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    typeof window !== "undefined" &&
    localStorage.getItem("loggedIn") === "true"
  )

  const login = async (email: string, password: string) => {
    // SIMPLE LOGIN (NO BACKEND)
    if (email && password) {
      localStorage.setItem("loggedIn", "true")
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem("loggedIn")
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}