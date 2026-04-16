"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Bell,
  MapPin,
  FileText,
  ShoppingCart,
  User,
  ChevronDown,
  LayoutDashboard,
  Package,
  IndianRupee,
  Receipt,
  Truck,
  BarChart3,
  Settings,
  Pill,
  ShieldCheck,
  Menu,
  Smartphone
} from "lucide-react"
import { MobileAppLink } from "@/components/mobile-app-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const notifications = [
  {
    id: 1,
    type: "critical",
    title: "Crocin 500mg batch B2341 expires in 3 days",
    subtitle: "₹2,400 at risk",
    time: "2 hours ago",
  },
  {
    id: 2,
    type: "warning",
    title: "Metformin 500mg stock low",
    subtitle: "Only 8 strips left",
    time: "4 hours ago",
  },
]

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/cost-center", label: "Cost Center", icon: IndianRupee, highlight: true },
  { href: "/billing", label: "GST Billing", icon: Receipt },
  { href: "/suppliers", label: "Suppliers", icon: Truck },
  { href: "/compliance", label: "Compliance Logs", icon: ShieldCheck },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
]

interface AppHeaderProps {
  title: string
  subtitle?: string
}

export function AppHeader({ title, subtitle }: AppHeaderProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-border/50">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 lg:px-8 py-3 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
        
        {/* Left Section: Logo & Branding */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/20">
            <Pill className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="hidden sm:block leading-tight">
            <h1 className="font-bold text-xl tracking-tight gradient-text">MediTrack</h1>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold opacity-70">Unified Management</p>
          </div>
        </div>

        {/* Center Section: Contextual Actions */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-6">
          <div className="flex items-center gap-2 bg-muted/30 px-5 py-2 rounded-full border border-border/50 hover:bg-muted/50 transition-all cursor-pointer group">
            <MapPin className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm font-semibold">Surat Branch</span>
            <ChevronDown className="w-3 h-3 text-muted-foreground opacity-50" />
          </div>
          <Button variant="outline" className="rounded-full bg-primary/5 border-primary/20 h-10 hover:bg-primary/10 hover:border-primary/40 text-primary font-medium px-6">
            <FileText className="w-4 h-4 mr-2" />
            Upload Bill
          </Button>
        </div>

        {/* Right Section: Profile & Alerts */}
        <div className="flex items-center gap-3 lg:gap-6">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-muted/50 transition-colors cursor-pointer text-muted-foreground hover:text-primary">
            <ShoppingCart className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-semibold">Cart</span>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative hover:bg-primary/5 group">
                <Bell className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background animate-pulse" />
              </Button>
            </SheetTrigger>
            <SheetContent className="glass border-l border-border/50">
              <SheetHeader>
                <SheetTitle className="text-xl font-bold">Notifications</SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-4">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      "p-4 rounded-xl border transition-all hover:scale-[1.02]",
                      notification.type === "critical" && "bg-destructive/5 border-destructive/20",
                      notification.type === "warning" && "bg-warning/10 border-warning/20",
                      notification.type === "success" && "bg-success/10 border-success/20"
                    )}
                  >
                    <p className="font-bold text-sm">{notification.title}</p>
                    <p className={cn("text-xs font-medium mt-1 uppercase tracking-wider", notification.type === "critical" && "text-destructive", notification.type === "warning" && "text-warning")}>
                      {notification.subtitle}
                    </p>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-[10px] text-muted-foreground font-medium">{notification.time}</span>
                      <Button variant="ghost" size="sm" className="h-6 text-[10px] py-0 hover:bg-background">View</Button>
                    </div>
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>

          <div className="flex items-center gap-3 px-1.5 py-1.5 rounded-full border border-border/50 hover:bg-muted/50 transition-all cursor-pointer bg-background/50">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="hidden md:block pr-2">
              <span className="text-xs font-bold block uppercase opacity-50">Account</span>
              <span className="text-sm font-semibold">Administrator</span>
            </div>
          </div>
          
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Secondary Nav Bar */}
      <nav className="hidden lg:flex items-center justify-center gap-2 py-2.5 border-t border-border/30 px-8 animate-in slide-in-from-top-4 duration-500 delay-200 fill-mode-both">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" 
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-primary-foreground" : "text-primary/70")} />
              {item.label}
              {item.highlight && !isActive && (
                <span className="flex h-2 w-2 rounded-full bg-warning animate-bounce ml-1" />
              )}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
