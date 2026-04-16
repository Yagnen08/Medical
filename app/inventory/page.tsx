"use client"

import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { InventoryTable } from "@/components/inventory/inventory-table"
import { InventoryFilters } from "@/components/inventory/inventory-filters"
import { ReorderSuggestions } from "@/components/inventory/reorder-suggestions"
import { AddStockDialog } from "@/components/inventory/add-stock-dialog"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function InventoryPage() {
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <AppLayout title="Inventory" subtitle="Manage your medicine stock">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <InventoryFilters
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
          />
          <Button onClick={() => setDialogOpen(true)} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add New Stock
          </Button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3">
            <InventoryTable filter={filter} search={search} />
          </div>
          <div>
            <ReorderSuggestions />
          </div>
        </div>
      </div>

      <AddStockDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </AppLayout>
  )
}
