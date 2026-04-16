"use client"

import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NewBillForm } from "@/components/billing/new-bill-form"
import { BillHistory } from "@/components/billing/bill-history"

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState("new")

  return (
    <AppLayout title="GST Billing" subtitle="Create and manage invoices">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="new">New Bill</TabsTrigger>
          <TabsTrigger value="history">Bill History</TabsTrigger>
        </TabsList>
        <TabsContent value="new">
          <NewBillForm />
        </TabsContent>
        <TabsContent value="history">
          <BillHistory onAddNew={() => setActiveTab("new")} />
        </TabsContent>
      </Tabs>
    </AppLayout>
  )
}
