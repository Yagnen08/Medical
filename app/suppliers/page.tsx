"use client"

import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PurchaseOrdersTab } from "@/components/suppliers/purchase-orders-tab"
import { GoodsReceiptsTab } from "@/components/suppliers/goods-receipts-tab"
import { SupplierLedgerTab } from "@/components/suppliers/supplier-ledger-tab"

export default function SuppliersPage() {
  const [activeTab, setActiveTab] = useState("po")

  return (
    <AppLayout title="Purchase & Supplier Management" subtitle="Manage purchase orders, goods receipts, and financial ledgers">
      <div className="space-y-6 max-w-7xl mx-auto pb-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-white border w-full justify-start h-auto p-1.5 overflow-x-auto shrink-0 flex-nowrap rounded-lg shadow-sm">
            <TabsTrigger value="po" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all">
              Purchase Orders (PO)
            </TabsTrigger>
            <TabsTrigger value="grn" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all">
              Goods Receipts (GRN & Returns)
            </TabsTrigger>
            <TabsTrigger value="ledger" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all">
              Supplier Ledger & Payables
            </TabsTrigger>
          </TabsList>

          <TabsContent value="po" className="m-0 focus-visible:outline-none">
            <PurchaseOrdersTab />
          </TabsContent>
          <TabsContent value="grn" className="m-0 focus-visible:outline-none">
            <GoodsReceiptsTab />
          </TabsContent>
          <TabsContent value="ledger" className="m-0 focus-visible:outline-none">
            <SupplierLedgerTab />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
