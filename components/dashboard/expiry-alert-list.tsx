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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, RotateCcw, Tag, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

const expiryData = [
  {
    id: 1,
    name: "Crocin 500mg",
    batch: "B2341",
    qty: 48,
    expiry: "2026-04-14",
    daysLeft: 3,
    value: 2400,
    status: "critical",
  },
  {
    id: 2,
    name: "Azithromycin 250mg",
    batch: "A1122",
    qty: 24,
    expiry: "2026-04-29",
    daysLeft: 18,
    value: 3100,
    status: "warning",
  },
  {
    id: 3,
    name: "Pantoprazole 40mg",
    batch: "P4521",
    qty: 36,
    expiry: "2026-04-18",
    daysLeft: 7,
    value: 1800,
    status: "critical",
  },
  {
    id: 4,
    name: "Metformin 500mg",
    batch: "M8823",
    qty: 120,
    expiry: "2026-04-25",
    daysLeft: 14,
    value: 2880,
    status: "warning",
  },
  {
    id: 5,
    name: "Cetirizine 10mg",
    batch: "C3342",
    qty: 60,
    expiry: "2026-05-01",
    daysLeft: 20,
    value: 1200,
    status: "warning",
  },
  {
    id: 6,
    name: "Amoxicillin 250mg",
    batch: "A7765",
    qty: 36,
    expiry: "2026-05-15",
    daysLeft: 34,
    value: 2160,
    status: "good",
  },
  {
    id: 7,
    name: "Omeprazole 20mg",
    batch: "O2234",
    qty: 48,
    expiry: "2026-05-20",
    daysLeft: 39,
    value: 2880,
    status: "good",
  },
  {
    id: 8,
    name: "Atorvastatin 10mg",
    batch: "AT1123",
    qty: 30,
    expiry: "2026-05-25",
    daysLeft: 44,
    value: 2100,
    status: "good",
  },
]

export function ExpiryAlertList() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Expiry Alerts</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">
              3 Critical
            </Badge>
            <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning">
              3 Warning
            </Badge>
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
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="hidden md:table-cell">Expiry</TableHead>
                <TableHead className="text-right">Value at Risk</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expiryData.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    item.status === "critical" && "bg-destructive/5",
                    item.status === "warning" && "bg-warning/5"
                  )}
                >
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full",
                          item.status === "critical" && "bg-destructive",
                          item.status === "warning" && "bg-warning",
                          item.status === "good" && "bg-success"
                        )}
                      />
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground sm:hidden">
                          {item.batch}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {item.batch}
                  </TableCell>
                  <TableCell className="text-right">{item.qty}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div>
                      <p className="text-sm">{item.expiry}</p>
                      <p
                        className={cn(
                          "text-xs",
                          item.status === "critical" && "text-destructive",
                          item.status === "warning" && "text-warning",
                          item.status === "good" && "text-muted-foreground"
                        )}
                      >
                        {item.daysLeft} days left
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ₹{item.value.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Return to Supplier
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Tag className="w-4 h-4 mr-2" />
                          Apply Discount
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Mark Disposed
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
