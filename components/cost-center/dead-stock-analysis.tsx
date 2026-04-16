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
import { Archive } from "lucide-react"

const deadStockData = [
  {
    id: 1,
    name: "Ranitidine 150mg",
    qty: 42,
    value: 1680,
    daysIdle: 92,
    action: "Return to distributor",
  },
  {
    id: 2,
    name: "Aspirin 75mg",
    qty: 72,
    value: 2304,
    daysIdle: 78,
    action: "Bundle & discount",
  },
  {
    id: 3,
    name: "Multivitamin Syrup",
    qty: 18,
    value: 2160,
    daysIdle: 65,
    action: "Transfer to branch",
  },
  {
    id: 4,
    name: "Antacid Gel 170ml",
    qty: 24,
    value: 1440,
    daysIdle: 71,
    action: "Bundle & discount",
  },
]

export function DeadStockAnalysis() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Archive className="w-5 h-5 text-muted-foreground" />
          <CardTitle className="text-lg font-semibold">
            Dead Stock Analysis
          </CardTitle>
        </div>
        <p className="text-sm text-muted-foreground">
          No sales in 60+ days
        </p>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Medicine</TableHead>
                <TableHead className="text-right">Value</TableHead>
                <TableHead className="hidden sm:table-cell">Days Idle</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deadStockData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.qty}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ₹{item.value.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className="border-muted-foreground/30">
                      {item.daysIdle} days
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-xs text-primary h-7">
                      {item.action}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
