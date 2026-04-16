"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { IndianRupee, ArrowDownRight, ArrowUpRight } from "lucide-react"

export function SupplierLedgerTab() {
  const ledgers = [
    { supplier: "Sunrise Pharmaceuticals", outstanding: 45600, overdue90: 0, creditNotePending: 2460, lastPayment: "2026-04-01", status: "Active" },
    { supplier: "Gujarat Medicos", outstanding: 28400, overdue90: 12000, creditNotePending: 2850, lastPayment: "2026-03-15", status: "Warning" },
    { supplier: "Ahmedabad Drug House", outstanding: 67200, overdue90: 0, creditNotePending: 2090, lastPayment: "2026-04-05", status: "Active" },
    { supplier: "MedPlus Distributors", outstanding: 12800, overdue90: 12800, creditNotePending: 0, lastPayment: "2026-02-10", status: "Critical" },
  ]

  return (
    <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
      <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Supplier Ledger & Accounts Payable
          </CardTitle>
          <CardDescription>Monitor outstanding balances, ageing, and credit notes.</CardDescription>
        </div>
        <Button size="sm" variant="outline">
          <IndianRupee className="w-4 h-4 mr-2" />
          Record Payment
        </Button>
      </CardHeader>
      <CardContent className="pt-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-destructive/5 border-destructive/20 shadow-none">
            <CardContent className="p-4 flex flex-col justify-center">
              <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4 text-destructive" /> Total Payable Amount
              </span>
              <span className="text-2xl font-bold text-destructive mt-1">₹1,54,000</span>
            </CardContent>
          </Card>
          <Card className="bg-warning/5 border-warning/20 shadow-none">
            <CardContent className="p-4 flex flex-col justify-center">
              <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4 text-warning" /> Overdue (90+ Days)
              </span>
              <span className="text-2xl font-bold text-warning mt-1">₹24,800</span>
            </CardContent>
          </Card>
          <Card className="bg-success/5 border-success/20 shadow-none">
            <CardContent className="p-4 flex flex-col justify-center">
              <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <ArrowDownRight className="w-4 h-4 text-success" /> Pending Credit Notes (Returns)
              </span>
              <span className="text-2xl font-bold text-success mt-1">₹7,400</span>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-md border">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted bg-opacity-50 border-b">
              <tr>
                <th className="px-4 py-3 font-medium">Supplier</th>
                <th className="px-4 py-3 font-medium text-right">Net Payable</th>
                <th className="px-4 py-3 font-medium text-right">Credit (Return Note)</th>
                <th className="px-4 py-3 font-medium text-right">90+ Days Overdue</th>
                <th className="px-4 py-3 font-medium">Last Payment Date</th>
                <th className="px-4 py-3 font-medium">Account Health</th>
                <th className="px-4 py-3 font-medium text-center">Ledger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ledgers.map((l, i) => (
                <tr key={i} className="hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium">{l.supplier}</td>
                  <td className="px-4 py-3 text-right font-medium text-destructive">₹{l.outstanding.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-success">
                    {l.creditNotePending > 0 ? `₹${l.creditNotePending.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-4 py-3 text-right text-warning">
                    {l.overdue90 > 0 ? `₹${l.overdue90.toLocaleString()}` : '-'}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{l.lastPayment}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={
                      l.status === 'Warning' ? 'bg-warning/10 text-warning border-warning/30' : 
                      l.status === 'Critical' ? 'bg-destructive/10 text-destructive border-destructive/30' : 
                      'bg-success/10 text-success border-success/30'
                    }>
                      {l.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Button variant="ghost" size="sm" className="h-8 hover:bg-primary/10 hover:text-primary">View Statement</Button>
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
