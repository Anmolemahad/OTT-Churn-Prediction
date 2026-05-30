"use client"

import { createContext, useContext, useCallback, type ReactNode } from "react"
import { toast } from "sonner"

interface ToastContextType {
  showSuccess: (message: string) => void
  showError: (message: string) => void
  showInfo: (message: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const showSuccess = useCallback((message: string) => {
    toast.success(message, {
      position: "top-right",
      duration: 3000,
    })
  }, [])

  const showError = useCallback((message: string) => {
    toast.error(message, {
      position: "top-right",
      duration: 3000,
    })
  }, [])

  const showInfo = useCallback((message: string) => {
    toast.info(message, {
      position: "top-right",
      duration: 3000,
    })
  }, [])

  return (
    <ToastContext.Provider value={{ showSuccess, showError, showInfo }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}
