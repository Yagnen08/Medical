"use client"

import { AppHeader } from "@/components/app-header"

interface AppLayoutProps {
  children: React.ReactNode
  title: string
  subtitle?: string
}

export function AppLayout({ children, title, subtitle }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader title={title} subtitle={subtitle} />
      <main className="p-4 lg:p-6 mx-auto w-full max-w-7xl">{children}</main>
    </div>
  )
}
