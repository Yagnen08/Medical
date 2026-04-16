"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, AlertTriangle, FileInput } from "lucide-react"

export function GoodsReceiptsTab() {
  const grns = [
    { id: "GRN-26-089", poId: "PO-26-002", supplier: "Gujarat Medicos", date: "2026-04-12", status: "Pending Verification", items: 12, invoiceNo: "INV-88992" },
    { id: "GRN-26-088", poId: "PO-26-003", supplier: "MedPlus Distributors", date: "2026-04-06", status: "Stock Updated", items: 6, invoiceNo: "MP-4451" },
  ]

  return (
    <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
      <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Goods Receipt Notes (Inward)
        </CardTitle>
        <Button size="sm" className="bg-primary text-white">
          <FileInput className="w-4 h-4 mr-2" />
          New Receipt (GRN)
        </Button>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-md text-sm mb-6 flex items-start gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Missing Items Warning:</strong> GRN-26-089 (Gujarat Medicos) has a quantity mismatch from PO-26-002. Supplier invoiced for 100 units of Azithromycin, but only 90 arrived. Awaiting approval or short-supply credit note.
          </div>
        </div>

        <div className="rounded-md border">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted bg-opacity-50 border-b">
              <tr>
                <th className="px-4 py-3 font-medium">GRN No</th>
                <th className="px-4 py-3 font-medium">Against PO</th>
                <th className="px-4 py-3 font-medium">Supplier</th>
                <th className="px-4 py-3 font-medium">Invoice No</th>
                <th className="px-4 py-3 font-medium">Date Received</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {grns.map(grn => (
                <tr key={grn.id} className="hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium text-primary">{grn.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{grn.poId || 'Direct'}</td>
                  <td className="px-4 py-3">{grn.supplier}</td>
                  <td className="px-4 py-3 font-medium">{grn.invoiceNo}</td>
                  <td className="px-4 py-3">{grn.date}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={
                      grn.status === 'Stock Updated' ? 'bg-green-100 text-green-700 border-green-200' : 
                      'bg-amber-100 text-amber-700 border-amber-200'
                    }>
                      {grn.status === 'Stock Updated' ? <CheckCircle2 className="w-3 h-3 mr-1" /> : null}
                      {grn.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Button variant="ghost" size="sm" className="h-8 hover:bg-primary/10 hover:text-primary">Process</Button>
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
