"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { RotateCcw, IndianRupee } from "lucide-react"

const returnData = [
  {
    id: 1,
    medicine: "Crocin 500mg",
    batch: "B2140",
    qty: 24,
    supplier: "Sunrise Pharmaceuticals",
    credit: 1200,
    status: "Pending",
  },
  {
    id: 2,
    medicine: "Pantoprazole 40mg",
    batch: "P4320",
    qty: 18,
    supplier: "Gujarat Medicos",
    credit: 1170,
    status: "Pending",
  },
  {
    id: 3,
    medicine: "Metformin 500mg",
    batch: "M8720",
    qty: 60,
    supplier: "Ahmedabad Drug House",
    credit: 1440,
    status: "Received",
  },
  {
    id: 4,
    medicine: "Cetirizine 10mg",
    batch: "C3241",
    qty: 36,
    supplier: "Sunrise Pharmaceuticals",
    credit: 1260,
    status: "Pending",
  },
  {
    id: 5,
    medicine: "Azithromycin 250mg",
    batch: "A1021",
    qty: 12,
    supplier: "Gujarat Medicos",
    credit: 1680,
    status: "Rejected",
  },
  {
    id: 6,
    medicine: "Omeprazole 20mg",
    batch: "O2130",
    qty: 24,
    supplier: "Ahmedabad Drug House",
    credit: 650,
    status: "Pending",
  },
]

const totalPending = returnData
  .filter((r) => r.status === "Pending")
  .reduce((sum, r) => sum + r.credit, 0)

export function SupplierReturnTracker() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return (
          <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning">
            Pending
          </Badge>
        )
      case "Received":
        return (
          <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
            Received
          </Badge>
        )
      case "Rejected":
        return (
          <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">
            Rejected
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg font-semibold">
              Supplier Return Tracker
            </CardTitle>
          </div>
          <div className="flex items-center gap-2 p-3 bg-warning/10 rounded-lg border border-warning/20">
            <IndianRupee className="w-5 h-5 text-warning" />
            <div>
              <p className="text-xs text-muted-foreground">Total Pending Credit</p>
              <p className="text-lg font-bold text-warning">
                ₹{totalPending.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead className="hidden sm:table-cell">Batch</TableHead>
                <TableHead className="hidden md:table-cell">Qty</TableHead>
                <TableHead className="hidden lg:table-cell">Supplier</TableHead>
                <TableHead className="text-right">Credit</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {returnData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{item.medicine}</p>
                      <p className="text-xs text-muted-foreground sm:hidden">
                        {item.batch}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {item.batch}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {item.qty}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">
                    {item.supplier}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ₹{item.credit.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
