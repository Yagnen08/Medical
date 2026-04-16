"use client"

import { Package, AlertTriangle, Clock, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type MetricBadgeVariant = "destructive" | "warning" | "success"

interface Metric {
  label: string
  value: string
  icon: any
  change?: string | null
  badge?: {
    text: string
    variant: MetricBadgeVariant
  }
}

const metrics: Metric[] = [
  {
    label: "Total Stock Value",
    value: "₹4,82,300",
    icon: Package,
    change: null,
  },
  {
    label: "Expiry Risk (30 days)",
    value: "₹18,500",
    icon: AlertTriangle,
    badge: { text: "8 items", variant: "destructive" },
  },
  {
    label: "Slow Moving (90+ days)",
    value: "₹31,200",
    icon: Clock,
    badge: { text: "12 items", variant: "warning" },
  },
  {
    label: "Monthly Savings",
    value: "₹6,240",
    icon: TrendingUp,
    badge: { text: "+18%", variant: "success" },
  },
]

export function MetricCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div 
          key={metric.label} 
          className={cn(
            "premium-card p-5 lg:p-6 group cursor-default animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both",
            index === 0 && "delay-100",
            index === 1 && "delay-200",
            index === 2 && "delay-300",
            index === 3 && "delay-400"
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary/10 rounded-2xl group-hover:bg-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <metric.icon className="w-5 h-5 lg:w-6 lg:h-6 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            {metric.badge && (
              <Badge
                variant="outline"
                className={cn(
                  "px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider border-none",
                  metric.badge.variant === "destructive"
                    ? "bg-destructive/10 text-destructive"
                    : metric.badge.variant === "warning"
                      ? "bg-warning/10 text-warning"
                      : "bg-success/10 text-success"
                )}
              >
                {metric.badge.text}
              </Badge>
            )}
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl lg:text-3xl font-black tracking-tight text-foreground">
                {metric.value}
              </p>
              {metric.change && (
                <span className="text-[11px] font-bold text-success flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" />
                  {metric.change}
                </span>
              )}
            </div>
            <p className="text-xs lg:text-sm font-semibold text-muted-foreground mt-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
              {metric.label}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-border/50 hidden lg:block overflow-hidden">
            <div className="w-full h-1 bg-muted rounded-full">
              <div className="w-[70%] h-full bg-primary rounded-full animate-in slide-in-from-left duration-1000" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
