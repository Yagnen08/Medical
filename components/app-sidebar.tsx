"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Package,
  IndianRupee,
  Receipt,
  Truck,
  BarChart3,
  Settings,
  Pill,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/cost-center", label: "Cost Center", icon: IndianRupee, highlight: true },
  { href: "/billing", label: "GST Billing", icon: Receipt },
  { href: "/suppliers", label: "Suppliers", icon: Truck },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-sidebar text-sidebar-foreground">
        {/* Logo */}
        <div className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary">
            <Pill className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-lg tracking-tight">MediTrack</h1>
            <p className="text-xs text-sidebar-muted">Stock Management</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
                  item.highlight && !isActive && "text-primary"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
                {item.highlight && (
                  <span className="ml-auto text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-semibold">
                    NEW
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Savings Footer */}
        <div className="px-4 py-4 mx-3 mb-4 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-xs text-primary font-medium">This month you saved</p>
          <p className="text-lg font-bold text-primary">₹6,240</p>
          <p className="text-[10px] text-sidebar-muted">from expiry prevention</p>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-sidebar border-t border-sidebar-border z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.slice(0, 5).map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-xs transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-sidebar-muted"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label.split(" ")[0]}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
