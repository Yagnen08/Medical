"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { X, MessageCircle, IndianRupee } from "lucide-react"

const supplierData: Record<string, {
  name: string
  contact: string
  outstanding: number
  creditPending: number
  purchases: { date: string; invoice: string; amount: number; status: string }[]
  credits: { medicine: string; batch: string; amount: number; status: string }[]
}> = {
  "1": {
    name: "Sunrise Pharmaceuticals",
    contact: "9876543210",
    outstanding: 45600,
    creditPending: 2460,
    purchases: [
      { date: "2026-04-08", invoice: "SP-2024-0892", amount: 18500, status: "Due" },
      { date: "2026-04-02", invoice: "SP-2024-0845", amount: 12400, status: "Due" },
      { date: "2026-03-25", invoice: "SP-2024-0798", amount: 14700, status: "Overdue" },
    ],
    credits: [
      { medicine: "Crocin 500mg", batch: "B2140", amount: 1200, status: "Pending" },
      { medicine: "Cetirizine 10mg", batch: "C3241", amount: 1260, status: "Pending" },
    ],
  },
  "2": {
    name: "Gujarat Medicos",
    contact: "9123456789",
    outstanding: 28400,
    creditPending: 2850,
    purchases: [
      { date: "2026-04-05", invoice: "GM-2024-0456", amount: 15200, status: "Due" },
      { date: "2026-03-28", invoice: "GM-2024-0412", amount: 13200, status: "Due" },
    ],
    credits: [
      { medicine: "Pantoprazole 40mg", batch: "P4320", amount: 1170, status: "Pending" },
      { medicine: "Azithromycin 250mg", batch: "A1021", amount: 1680, status: "Rejected" },
    ],
  },
  "3": {
    name: "Ahmedabad Drug House",
    contact: "9988776655",
    outstanding: 67200,
    creditPending: 2090,
    purchases: [
      { date: "2026-04-10", invoice: "ADH-2024-1102", amount: 32400, status: "Due" },
      { date: "2026-04-01", invoice: "ADH-2024-1056", amount: 22800, status: "Due" },
      { date: "2026-03-20", invoice: "ADH-2024-0998", amount: 12000, status: "Overdue" },
    ],
    credits: [
      { medicine: "Metformin 500mg", batch: "M8720", amount: 1440, status: "Received" },
      { medicine: "Omeprazole 20mg", batch: "O2130", amount: 650, status: "Pending" },
    ],
  },
}

interface SupplierDetailsProps {
  supplierId: string
  onClose: () => void
}

export function SupplierDetails({ supplierId, onClose }: SupplierDetailsProps) {
  const supplier = supplierData[supplierId] || supplierData["1"]
  const netPayable = supplier.outstanding - supplier.creditPending

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Due":
        return <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning">Due</Badge>
      case "Overdue":
        return <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">Overdue</Badge>
      case "Paid":
        return <Badge variant="outline" className="border-success/30 bg-success/10 text-success">Paid</Badge>
      case "Pending":
        return <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning">Pending</Badge>
      case "Received":
        return <Badge variant="outline" className="border-success/30 bg-success/10 text-success">Received</Badge>
      case "Rejected":
        return <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">Rejected</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{supplier.name}</CardTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground">Outstanding</p>
              <p className="text-lg font-bold text-destructive">
                ₹{supplier.outstanding.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground">Credits Pending</p>
              <p className="text-lg font-bold text-warning">
                ₹{supplier.creditPending.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground">Net Payable</p>
              <p className="text-lg font-bold text-foreground">
                ₹{netPayable.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
          <Button className="w-full">
            <MessageCircle className="w-4 h-4 mr-2" />
            Send Credit Recovery Message
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Purchase History</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {supplier.purchases.map((purchase, index) => (
                <TableRow key={index}>
                  <TableCell className="text-sm">{purchase.date}</TableCell>
                  <TableCell className="font-mono text-sm">{purchase.invoice}</TableCell>
                  <TableCell className="text-right font-medium">
                    ₹{purchase.amount.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>{getStatusBadge(purchase.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Credit Notes</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead className="hidden sm:table-cell">Batch</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {supplier.credits.map((credit, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium text-sm">{credit.medicine}</TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {credit.batch}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ₹{credit.amount.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>{getStatusBadge(credit.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
