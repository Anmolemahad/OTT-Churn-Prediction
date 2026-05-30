import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  variant?: "default" | "primary" | "success" | "warning" | "destructive"
}

export function KPICard({ title, value, subtitle, icon: Icon, trend, variant = "default" }: KPICardProps) {
  const variantStyles = {
    default: "bg-card/50 border-border/40 hover:border-border/60",
    primary: "bg-gradient-to-br from-primary/8 via-primary/4 to-background/60 border-primary/25 hover:border-primary/40",
    success: "bg-gradient-to-br from-success/8 via-success/4 to-background/60 border-success/25 hover:border-success/40",
    warning: "bg-gradient-to-br from-warning/8 via-warning/4 to-background/60 border-warning/25 hover:border-warning/40",
    destructive: "bg-gradient-to-br from-destructive/8 via-destructive/4 to-background/60 border-destructive/25 hover:border-destructive/40",
  }

  const iconStyles = {
    default: "bg-secondary/70 text-foreground shadow-md shadow-black/5",
    primary: "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/30",
    success: "bg-gradient-to-br from-success to-success/80 text-success-foreground shadow-lg shadow-success/30",
    warning: "bg-gradient-to-br from-warning to-warning/80 text-warning-foreground shadow-lg shadow-warning/30",
    destructive: "bg-gradient-to-br from-destructive to-destructive/80 text-destructive-foreground shadow-lg shadow-destructive/30",
  }

  return (
    <div className={cn(
      "group relative overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:shadow-black/10 hover:scale-105",
      variantStyles[variant]
    )}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative flex items-start justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
          <div className="flex flex-col gap-1.5">
            <p className="text-3xl font-bold tracking-tight text-card-foreground">{value}</p>
            {subtitle && <p className="text-[12px] text-muted-foreground">{subtitle}</p>}
          </div>
          {trend && (
            <div className={cn(
              "inline-flex w-fit items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ring-1 transition-all duration-200",
              trend.isPositive 
                ? "bg-success/10 text-success border-success/30 ring-success/20" 
                : "bg-destructive/10 text-destructive border-destructive/30 ring-destructive/20"
            )}>
              {trend.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {trend.isPositive ? "+" : ""}{trend.value}%
            </div>
          )}
        </div>
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-125 group-hover:rotate-6",
          iconStyles[variant]
        )}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}
