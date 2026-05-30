"use client"

import { Bell, Search, User, ChevronDown, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"

interface NavbarProps {
  title: string
  subtitle?: string
}

export function Navbar({ title, subtitle }: NavbarProps) {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-border/40 bg-card/40 px-8 shadow-sm shadow-black/5 backdrop-blur-xl transition-all duration-300">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-xl font-bold tracking-tight text-card-foreground">{title}</h1>
        {subtitle && <p className="text-[12px] text-muted-foreground">{subtitle}</p>}
      </div>
      
      <div className="flex items-center gap-3">
        <div className="relative hidden lg:block">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
          <input
            type="text"
            placeholder="Search anything..."
            className="h-10 w-72 rounded-xl border border-border/40 bg-background/60 pl-10 pr-4 text-[13px] text-foreground placeholder:text-muted-foreground/60 transition-all duration-200 focus:border-primary/50 focus:bg-background/80 focus:outline-none focus:ring-2 focus:ring-primary/20 hover:border-border/60 hover:bg-background/70 backdrop-blur-sm"
          />
        </div>
        
        <button className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-border/40 bg-background/50 text-muted-foreground/70 transition-all duration-200 hover:border-border/60 hover:bg-background/60 hover:text-foreground hover:shadow-md hover:shadow-black/5 backdrop-blur-sm">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute -right-0.5 -top-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground ring-2 ring-card shadow-lg shadow-primary/25">
            3
          </span>
        </button>

        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="group flex h-10 w-10 items-center justify-center rounded-xl border border-border/40 bg-background/50 text-muted-foreground/70 transition-all duration-200 hover:border-border/60 hover:bg-background/60 hover:text-foreground hover:shadow-md hover:shadow-black/5 backdrop-blur-sm"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-[18px] w-[18px] transition-transform duration-200 group-hover:rotate-180" />
            ) : (
              <Moon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:rotate-180" />
            )}
          </button>
        )}
        
        <div className="h-6 w-px bg-border/40" />
        
        <button className="group flex items-center gap-2.5 rounded-xl border border-border/40 bg-background/50 py-1.5 pl-1.5 pr-3 transition-all duration-200 hover:border-border/60 hover:bg-background/60 hover:shadow-md hover:shadow-black/5 backdrop-blur-sm">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 shadow-md shadow-primary/25">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="hidden flex-col items-start md:flex gap-0.5">
            <span className="text-[12px] font-semibold text-foreground">{user?.email?.split('@')[0] || "User"}</span>
            <span className="text-[10px] text-muted-foreground">Admin</span>
          </div>
          <ChevronDown className="ml-1 h-4 w-4 text-muted-foreground/60 transition-transform duration-200 group-hover:text-foreground group-hover:rotate-180" />
        </button>
      </div>
    </header>
  )
}
