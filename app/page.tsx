import { AppLayout } from "@/components/app-layout"
import { SavingsSummary } from "@/components/dashboard/savings-summary"
import { MetricCards } from "@/components/dashboard/metric-cards"
import { ExpiryAlertList } from "@/components/dashboard/expiry-alert-list"
import { CostInsights } from "@/components/dashboard/cost-insights"
import { FloatingActions } from "@/components/dashboard/floating-actions"

export default function DashboardPage() {
  return (
    <AppLayout title="Dashboard" subtitle="Overview of your store's performance">
      <div className="space-y-6">
        <SavingsSummary />
        <MetricCards />
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ExpiryAlertList />
          </div>
          <div>
            <CostInsights />
          </div>
        </div>
      </div>
      <FloatingActions />
    </AppLayout>
  )
}
