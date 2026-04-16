import { AppLayout } from "@/components/app-layout"
import { ExpiryLossPrevention } from "@/components/cost-center/expiry-loss-prevention"
import { DeadStockAnalysis } from "@/components/cost-center/dead-stock-analysis"
import { SmartBuyingRecommendations } from "@/components/cost-center/smart-buying-recommendations"
import { SupplierReturnTracker } from "@/components/cost-center/supplier-return-tracker"

export default function CostCenterPage() {
  return (
    <AppLayout title="Cost Minimization Center" subtitle="Reduce losses, maximize savings">
      <div className="space-y-6">
        <ExpiryLossPrevention />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DeadStockAnalysis />
          <SmartBuyingRecommendations />
        </div>
        <SupplierReturnTracker />
      </div>
    </AppLayout>
  )
}
