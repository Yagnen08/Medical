"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import { MoreHorizontal, Edit, Trash2, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

export interface InventoryItem {
  id: number;
  name: string; // Brand name equivalent
  genericName: string;
  company: string;
  dosageForm: string;
  packSize: string;
  mrp: number;
  purchase: number; // Purchase price
  hsnCode: string;
  gstPercentage: number;
  drugCategory: "OTC" | "Schedule H" | "Schedule H1" | "Schedule X" | "Generic";
  minStockLevel: number;
  rackLocation: string;
  refrigerationRequired: boolean;
  
  // Batch details
  batch: string;
  qty: number;
  expiry: string;
  daysLeft: number;
  status: "critical" | "warning" | "low" | "good" | "slow" | "out";
  mfgDate: string;
  purchaseQty: number;
  supplierName: string;
  purchaseInvoiceNo: string;
  purchaseInvoiceDate: string;
}

export const inventoryData: InventoryItem[] = [
  { id: 1, name: "Crocin 500mg", genericName: "Paracetamol 500mg", company: "GSK", dosageForm: "tablet", packSize: "15 tablets", hsnCode: "30049061", gstPercentage: 12, drugCategory: "OTC", minStockLevel: 20, rackLocation: "A1-1", refrigerationRequired: false, batch: "B2341", mfgDate: "2024-04-01", purchaseQty: 100, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1234", purchaseInvoiceDate: "2024-04-10", qty: 48, mrp: 55, purchase: 42, expiry: "2026-04-14", daysLeft: 3, status: "critical" },
  { id: 2, name: "Azithromycin 250mg", genericName: "Azithromycin 250mg", company: "Cipla", dosageForm: "tablet", packSize: "6 tablets", hsnCode: "30049099", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 10, rackLocation: "B2-3", refrigerationRequired: false, batch: "A1122", mfgDate: "2024-05-01", purchaseQty: 50, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1234", purchaseInvoiceDate: "2024-05-15", qty: 24, mrp: 180, purchase: 140, expiry: "2026-04-29", daysLeft: 18, status: "warning" },
  { id: 3, name: "Pantoprazole 40mg", genericName: "Pantoprazole 40mg", company: "Sun Pharma", dosageForm: "tablet", packSize: "10 tablets", hsnCode: "30049033", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 15, rackLocation: "C1-2", refrigerationRequired: false, batch: "P4521", mfgDate: "2024-01-10", purchaseQty: 200, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5566", purchaseInvoiceDate: "2024-01-20", qty: 36, mrp: 85, purchase: 65, expiry: "2026-04-18", daysLeft: 7, status: "critical" },
  { id: 4, name: "Metformin 500mg", genericName: "Metformin Hydrochloride 500mg", company: "USV", dosageForm: "tablet", packSize: "15 tablets", hsnCode: "30049099", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 20, rackLocation: "A3-1", refrigerationRequired: false, batch: "M8823", mfgDate: "2024-08-01", purchaseQty: 100, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1235", purchaseInvoiceDate: "2024-08-10", qty: 8, mrp: 32, purchase: 24, expiry: "2026-08-15", daysLeft: 126, status: "low" },
  { id: 5, name: "Cetirizine 10mg", genericName: "Cetirizine Hydrochloride 10mg", company: "Dr Reddy", dosageForm: "tablet", packSize: "10 tablets", hsnCode: "30049099", gstPercentage: 12, drugCategory: "OTC", minStockLevel: 20, rackLocation: "A2-3", refrigerationRequired: false, batch: "C3342", mfgDate: "2024-05-01", purchaseQty: 100, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5567", purchaseInvoiceDate: "2024-05-15", qty: 60, mrp: 45, purchase: 35, expiry: "2026-05-01", daysLeft: 20, status: "warning" },
  { id: 6, name: "Amoxicillin 250mg", genericName: "Amoxicillin 250mg", company: "Alkem", dosageForm: "capsule", packSize: "10 capsules", hsnCode: "30041010", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 15, rackLocation: "B1-2", refrigerationRequired: false, batch: "A7765", mfgDate: "2024-05-01", purchaseQty: 100, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1236", purchaseInvoiceDate: "2024-05-10", qty: 36, mrp: 95, purchase: 75, expiry: "2026-05-15", daysLeft: 34, status: "good" },
  { id: 7, name: "Omeprazole 20mg", genericName: "Omeprazole 20mg", company: "Zydus", dosageForm: "capsule", packSize: "15 capsules", hsnCode: "30049033", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 20, rackLocation: "C1-3", refrigerationRequired: false, batch: "O2234", mfgDate: "2024-05-01", purchaseQty: 100, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5568", purchaseInvoiceDate: "2024-05-15", qty: 48, mrp: 72, purchase: 56, expiry: "2026-05-20", daysLeft: 39, status: "good" },
  { id: 8, name: "Atorvastatin 10mg", genericName: "Atorvastatin 10mg", company: "Lupin", dosageForm: "tablet", packSize: "10 tablets", hsnCode: "30049099", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 10, rackLocation: "D1-1", refrigerationRequired: false, batch: "AT1123", mfgDate: "2024-05-01", purchaseQty: 100, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1237", purchaseInvoiceDate: "2024-05-10", qty: 30, mrp: 98, purchase: 78, expiry: "2026-05-25", daysLeft: 44, status: "good" },
  { id: 9, name: "Paracetamol 650mg", genericName: "Paracetamol 650mg", company: "Micro Labs", dosageForm: "tablet", packSize: "15 tablets", hsnCode: "30049061", gstPercentage: 12, drugCategory: "OTC", minStockLevel: 50, rackLocation: "A1-2", refrigerationRequired: false, batch: "P9912", mfgDate: "2025-01-01", purchaseQty: 200, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5569", purchaseInvoiceDate: "2025-01-15", qty: 120, mrp: 35, purchase: 26, expiry: "2027-01-10", daysLeft: 274, status: "good" },
  { id: 10, name: "Dolo 650", genericName: "Paracetamol 650mg", company: "Micro Labs", dosageForm: "tablet", packSize: "15 tablets", hsnCode: "30049061", gstPercentage: 12, drugCategory: "OTC", minStockLevel: 50, rackLocation: "A1-3", refrigerationRequired: false, batch: "D4432", mfgDate: "2024-12-01", purchaseQty: 100, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1238", purchaseInvoiceDate: "2024-12-10", qty: 0, mrp: 38, purchase: 28, expiry: "2026-12-15", daysLeft: 248, status: "out" },
  { id: 11, name: "Ranitidine 150mg", genericName: "Ranitidine 150mg", company: "Mankind", dosageForm: "tablet", packSize: "30 tablets", hsnCode: "30049033", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 20, rackLocation: "C2-1", refrigerationRequired: false, batch: "R2211", mfgDate: "2024-09-01", purchaseQty: 100, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5570", purchaseInvoiceDate: "2024-09-15", qty: 42, mrp: 52, purchase: 40, expiry: "2026-09-20", daysLeft: 162, status: "slow" },
  { id: 12, name: "Diclofenac 50mg", genericName: "Diclofenac Sodium 50mg", company: "Cipla", dosageForm: "tablet", packSize: "10 tablets", hsnCode: "30049064", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 10, rackLocation: "E1-1", refrigerationRequired: false, batch: "D5543", mfgDate: "2024-07-01", purchaseQty: 50, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1239", purchaseInvoiceDate: "2024-07-10", qty: 5, mrp: 28, purchase: 20, expiry: "2026-07-10", daysLeft: 90, status: "low" },
  { id: 13, name: "Aspirin 75mg", genericName: "Aspirin 75mg", company: "Bayer", dosageForm: "tablet", packSize: "14 tablets", hsnCode: "30049062", gstPercentage: 12, drugCategory: "OTC", minStockLevel: 20, rackLocation: "A4-1", refrigerationRequired: false, batch: "A8821", mfgDate: "2024-11-01", purchaseQty: 100, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5571", purchaseInvoiceDate: "2024-11-15", qty: 72, mrp: 42, purchase: 32, expiry: "2026-11-30", daysLeft: 233, status: "slow" },
  { id: 14, name: "Levothyroxine 50mcg", genericName: "Levothyroxine Sodium 50mcg", company: "Abbott", dosageForm: "tablet", packSize: "100 tablets", hsnCode: "30049099", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 5, rackLocation: "F1-1", refrigerationRequired: false, batch: "L3321", mfgDate: "2024-06-01", purchaseQty: 50, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-1240", purchaseInvoiceDate: "2024-06-10", qty: 24, mrp: 125, purchase: 98, expiry: "2026-06-25", daysLeft: 75, status: "good" },
  { id: 15, name: "Amlodipine 5mg", genericName: "Amlodipine 5mg", company: "Torrent", dosageForm: "tablet", packSize: "15 tablets", hsnCode: "30049099", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 15, rackLocation: "D2-2", refrigerationRequired: false, batch: "AM4421", mfgDate: "2024-08-01", purchaseQty: 100, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5572", purchaseInvoiceDate: "2024-08-15", qty: 48, mrp: 65, purchase: 50, expiry: "2026-08-30", daysLeft: 141, status: "good" },
  { id: 16, name: "Crocin 500mg", genericName: "Paracetamol 500mg", company: "GSK", dosageForm: "tablet", packSize: "15 tablets", hsnCode: "30049061", gstPercentage: 12, drugCategory: "OTC", minStockLevel: 20, rackLocation: "A1-1", refrigerationRequired: false, batch: "C9999", mfgDate: "2025-01-01", purchaseQty: 200, supplierName: "Sunrise Pharma", purchaseInvoiceNo: "INV-2000", purchaseInvoiceDate: "2025-01-10", qty: 100, mrp: 55, purchase: 42, expiry: "2027-01-14", daysLeft: 277, status: "good" },
  { id: 17, name: "Pantoprazole 40mg", genericName: "Pantoprazole 40mg", company: "Sun Pharma", dosageForm: "tablet", packSize: "10 tablets", hsnCode: "30049033", gstPercentage: 12, drugCategory: "Schedule H", minStockLevel: 15, rackLocation: "C1-2", refrigerationRequired: false, batch: "P8888", mfgDate: "2024-11-01", purchaseQty: 150, supplierName: "Medicos Hub", purchaseInvoiceNo: "INV-5600", purchaseInvoiceDate: "2024-11-15", qty: 150, mrp: 85, purchase: 65, expiry: "2026-11-18", daysLeft: 221, status: "good" },
]

interface InventoryTableProps {
  filter: string
  search: string
}

export function InventoryTable({ filter, search }: InventoryTableProps) {
  const [allInventory, setAllInventory] = useState(inventoryData)

  const loadInventory = useCallback(() => {
    const savedInventory = JSON.parse(localStorage.getItem('medical_inventory') || '[]')
    
    // Merge without duplication
    const merged = [...savedInventory]
    inventoryData.forEach(item => {
      if (!merged.find(m => m.id === item.id)) {
        merged.push(item)
      }
    })
    
    setAllInventory(merged)
  }, [])

  useEffect(() => {
    loadInventory()
    
    // Listen for updates from AddStockDialog
    window.addEventListener('inventory-updated', loadInventory)
    return () => window.removeEventListener('inventory-updated', loadInventory)
  }, [loadInventory])

  const filteredData = allInventory.filter((item) => {
    const matchesSearch =
      search === "" ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.batch.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === "all" ||
      (filter === "expiring" && (item.status === "critical" || item.status === "warning")) ||
      (filter === "low" && (item.status === "low" || item.qty < 15)) ||
      (filter === "slow" && item.status === "slow") ||
      (filter === "out" && item.status === "out")

    return matchesSearch && matchesFilter
  })

  const getStatusBadges = (item: typeof inventoryData[0]) => {
    const badges = []

    // Expiry rules
    if (item.daysLeft <= 0) {
      badges.push(<Badge key="exp-dead" variant="destructive" className="bg-red-700 text-[10px] py-0 px-1.5 h-4">Expired</Badge>)
    } else if (item.daysLeft <= 30) {
      badges.push(<Badge key="exp-30" variant="destructive" className="bg-red-500 text-[10px] py-0 px-1.5 h-4">Expires &lt;30d</Badge>)
    } else if (item.daysLeft <= 60) {
      badges.push(<Badge key="exp-60" className="bg-orange-500 hover:bg-orange-600 text-white border-transparent text-[10px] py-0 px-1.5 h-4">Expires &lt;60d</Badge>)
    } else if (item.daysLeft <= 90) {
      badges.push(<Badge key="exp-90" className="bg-yellow-400 hover:bg-yellow-500 text-yellow-950 border-transparent text-[10px] py-0 px-1.5 h-4">Expires &lt;90d</Badge>)
    }

    // Stock rules
    if (item.qty <= 0) {
      badges.push(<Badge key="stock-out" className="bg-muted text-muted-foreground border-transparent text-[10px] py-0 px-1.5 h-4">Out of Stock</Badge>)
    } else if (item.qty < item.minStockLevel) {
      badges.push(<Badge key="stock-low" className="bg-blue-500 hover:bg-blue-600 text-white border-transparent text-[10px] py-0 px-1.5 h-4">Low Stock (PO)</Badge>)
    }

    if (badges.length === 0) {
      badges.push(<Badge key="good" variant="outline" className="border-success/30 bg-success/10 text-success text-[10px] py-0 px-1.5 h-4">Good</Badge>)
    }

    return <div className="flex flex-col gap-1 items-start">{badges}</div>
  }

  return (
    <div className="premium-card overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent border-b border-border/50">
              <TableHead className="font-bold text-xs uppercase tracking-wider text-muted-foreground py-4">Medicine</TableHead>
              <TableHead className="hidden md:table-cell font-bold text-xs uppercase tracking-wider text-muted-foreground">Company</TableHead>
              <TableHead className="hidden sm:table-cell font-bold text-xs uppercase tracking-wider text-muted-foreground">Batch</TableHead>
              <TableHead className="text-right font-bold text-xs uppercase tracking-wider text-muted-foreground">Qty</TableHead>
              <TableHead className="hidden lg:table-cell text-right font-bold text-xs uppercase tracking-wider text-muted-foreground">MRP</TableHead>
              <TableHead className="hidden md:table-cell font-bold text-xs uppercase tracking-wider text-muted-foreground text-center">Expiry Status</TableHead>
              <TableHead className="font-bold text-xs uppercase tracking-wider text-muted-foreground">Inventory State</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <Package className="w-8 h-8 opacity-20" />
                    <p className="font-medium">No results found matching your filters</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map((item) => (
                <TableRow key={item.id} className="group hover:bg-primary/5 transition-colors cursor-default border-b border-border/30">
                  <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">{item.name}</p>
                        {item.drugCategory !== "OTC" && item.drugCategory !== "Generic" && (
                          <Badge variant="outline" className="text-[10px] h-4 px-1.5 py-0 border-destructive/30 text-destructive bg-destructive/5 font-bold uppercase transition-all group-hover:scale-105">
                            {item.drugCategory === "Schedule H" ? "Rx" : item.drugCategory}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs font-medium text-muted-foreground/80">{item.genericName}</p>
                        <span className="text-[10px] text-muted-foreground/40">•</span>
                        <p className="text-[10px] uppercase font-bold text-muted-foreground/60 tracking-tight">{item.dosageForm}</p>
                      </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground font-medium text-sm">
                    {item.company}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <code className="bg-muted px-2 py-0.5 rounded text-[11px] font-bold text-muted-foreground">{item.batch}</code>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-black",
                    item.qty === 0 && "text-muted-foreground/40",
                    item.qty > 0 && item.qty < 15 && "text-destructive",
                    item.qty >= 15 && "text-primary/80"
                  )}>
                    {item.qty.toLocaleString()}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-right font-bold text-sm">
                    ₹{item.mrp.toFixed(2)}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="text-center">
                      <p className="text-sm font-bold">{item.expiry}</p>
                      <p className={cn(
                        "text-[10px] font-bold uppercase tracking-tighter mt-0.5",
                        item.daysLeft <= 7 && "text-destructive blink",
                        item.daysLeft > 7 && item.daysLeft <= 30 && "text-warning",
                        item.daysLeft > 30 && "text-muted-foreground/60"
                      )}>
                        {item.daysLeft <= 0 ? "Expired" : `${item.daysLeft} Days left`}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadges(item)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-all">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="glass">
                        <DropdownMenuItem className="font-medium cursor-pointer">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Stock
                        </DropdownMenuItem>
                        <DropdownMenuItem className="font-medium cursor-pointer">
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Returns
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive font-bold cursor-pointer">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Discard
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
