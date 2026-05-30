"use client"

import { useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "./sidebar"
import { useAuth } from "@/lib/auth-context"

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-[260px] flex-1">
        {children}
      </main>
    </div>
  )
}
