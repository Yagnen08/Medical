"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { Search, MoreHorizontal, Eye, Printer, MessageCircle, Plus } from "lucide-react"

const billHistory = [
  {
    id: "INV-2024-001",
    date: "2026-04-11",
    customer: "Rajesh Kumar",
    phone: "9876543210",
    items: 5,
    total: 1245.6,
    gst: 133.6,
  },
  {
    id: "INV-2024-002",
    date: "2026-04-11",
    customer: "Walk-in",
    phone: "-",
    items: 2,
    total: 380.0,
    gst: 40.68,
  },
  {
    id: "INV-2024-003",
    date: "2026-04-10",
    customer: "Priya Sharma",
    phone: "9123456780",
    items: 8,
    total: 2890.5,
    gst: 309.47,
  },
  {
    id: "INV-2024-004",
    date: "2026-04-10",
    customer: "Amit Patel",
    phone: "9988776655",
    items: 3,
    total: 650.0,
    gst: 69.64,
  },
  {
    id: "INV-2024-005",
    date: "2026-04-09",
    customer: "Walk-in",
    phone: "-",
    items: 1,
    total: 180.0,
    gst: 19.29,
  },
  {
    id: "INV-2024-006",
    date: "2026-04-09",
    customer: "Sunita Devi",
    phone: "9876512340",
    items: 6,
    total: 1560.0,
    gst: 167.14,
  },
  {
    id: "INV-2024-007",
    date: "2026-04-08",
    customer: "Vikram Singh",
    phone: "9012345678",
    items: 4,
    total: 920.0,
    gst: 98.57,
  },
  {
    id: "INV-2024-008",
    date: "2026-04-08",
    customer: "Walk-in",
    phone: "-",
    items: 2,
    total: 245.0,
    gst: 26.25,
  },
]

interface BillHistoryProps {
  onAddNew?: () => void
}

export function BillHistory({ onAddNew }: BillHistoryProps) {
  const [search, setSearch] = useState("")
  const [allBills, setAllBills] = useState<typeof billHistory>(billHistory)

  useEffect(() => {
    const savedBills = JSON.parse(localStorage.getItem('medical_bills') || '[]')
    setAllBills([...savedBills, ...billHistory])
  }, [])

  const filteredBills = allBills.filter(
    (bill) =>
      bill.id.toLowerCase().includes(search.toLowerCase()) ||
      bill.customer.toLowerCase().includes(search.toLowerCase()) ||
      bill.phone.includes(search)
  )

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle className="text-lg">Bill History</CardTitle>
          <div className="flex items-center gap-3">
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            {onAddNew && (
              <Button onClick={onAddNew} size="sm" className="hidden sm:flex">
                <Plus className="w-4 h-4 mr-2" />
                Add New Bill
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bill No</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="hidden lg:table-cell text-right">GST</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>
                    <Badge variant="outline" className="font-mono">
                      {bill.id}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {bill.date}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{bill.customer}</p>
                      <p className="text-xs text-muted-foreground">{bill.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {bill.items} items
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ₹{bill.total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-right text-muted-foreground">
                    ₹{bill.gst.toFixed(2)}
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
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Printer className="w-4 h-4 mr-2" />
                          Print
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Share on WhatsApp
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
