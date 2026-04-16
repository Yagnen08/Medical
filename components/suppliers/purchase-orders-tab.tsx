"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Printer } from "lucide-react"

export function PurchaseOrdersTab() {
  const pos = [
    { id: "PO-26-001", supplier: "Sunrise Pharmaceuticals", date: "2026-04-10", expectedDate: "2026-04-14", status: "Draft", items: 4, amount: 15400 },
    { id: "PO-26-002", supplier: "Gujarat Medicos", date: "2026-04-11", expectedDate: "2026-04-13", status: "Sent", items: 12, amount: 48200 },
    { id: "PO-26-003", supplier: "MedPlus Distributors", date: "2026-04-05", expectedDate: "2026-04-06", status: "Completed", items: 6, amount: 24000 },
  ]

  return (
    <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
      <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Purchase Orders (Auto & Manual)
        </CardTitle>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Create PO
        </Button>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="bg-blue-50 border border-blue-200 text-blue-800 p-3 rounded-md text-sm mb-6 flex justify-between items-center">
          <div>
            <strong>Auto-Reorder Alert:</strong> 3 items have fallen below Minimum Stock Level. 
          </div>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white h-7 text-xs">Generate Auto-PO</Button>
        </div>

        <div className="rounded-md border">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted bg-opacity-50 border-b">
              <tr>
                <th className="px-4 py-3 font-medium">PO Number</th>
                <th className="px-4 py-3 font-medium">Supplier</th>
                <th className="px-4 py-3 font-medium">Expected Date</th>
                <th className="px-4 py-3 font-medium text-center">Items</th>
                <th className="px-4 py-3 font-medium text-right">Est. Value</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pos.map(po => (
                <tr key={po.id} className="hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium text-primary">{po.id}</td>
                  <td className="px-4 py-3">{po.supplier}</td>
                  <td className="px-4 py-3">{po.expectedDate}</td>
                  <td className="px-4 py-3 text-center">{po.items}</td>
                  <td className="px-4 py-3 text-right">₹{po.amount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={
                      po.status === 'Sent' ? 'bg-blue-100 text-blue-700 border-blue-200' : 
                      po.status === 'Completed' ? 'bg-green-100 text-green-700 border-green-200' : 
                      'bg-gray-100 text-gray-700 border-gray-200'
                    }>
                      {po.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Button variant="ghost" size="sm" className="h-8 hover:bg-primary/10 hover:text-primary">View</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
