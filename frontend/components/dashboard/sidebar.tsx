"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Brain, History, LogOut, Activity, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/lib/toast-context"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/prediction", label: "Prediction", icon: Brain },
  { href: "/history", label: "History", icon: History },
]

export function Sidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()
  const { showInfo } = useToast()

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-sidebar-bg">
      
      {/* Logo Section */}
      <div className="flex h-[72px] items-center gap-3 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/25">
          <Activity className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="text-[15px] font-semibold tracking-tight text-sidebar-foreground">ChurnLens</span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-sidebar-muted">Analytics</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 px-4 py-6">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">Menu</p>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-300",
                  isActive
                    ? "bg-gradient-to-r from-sidebar-accent to-sidebar-accent/70 text-sidebar-primary shadow-lg shadow-sidebar-primary/25 scale-105"
                    : "text-sidebar-muted hover:bg-sidebar-accent/50 hover:text-sidebar-foreground hover:scale-102"
                )}
              >
                <item.icon
                  className={cn(
                    "h-[18px] w-[18px] transition-all duration-300",
                    isActive ? "scale-125" : "group-hover:scale-110"
                  )}
                />
                {item.label}

                {isActive && (
                  <div className="ml-auto h-2 w-2 rounded-full bg-sidebar-primary shadow-lg shadow-sidebar-primary/50 animate-pulse" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="my-6 h-px bg-sidebar-border" />

        {/* Support Section */}
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">Support</p>

        <div className="flex flex-col gap-1">
          <button
            onClick={() =>
              showInfo("📧 shaminsaleesha067@gmail.com | 📞 +91 90373 33067")
            }
            className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-sidebar-muted transition-all duration-200 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          >
            <HelpCircle className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
            Help & Support
          </button>
        </div>
      </div>

      {/* User Section */}
      <div className="border-t border-sidebar-border p-4">
        <button
          onClick={logout}
          className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-sidebar-muted transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}