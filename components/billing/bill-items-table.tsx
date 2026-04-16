"use client"

import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { InventorySelectorDialog } from "./inventory-selector-dialog"

interface BillItem {
  id: number
  medicine: string
  qty: number
  mrp: number
  discount: number
  gst: number
  total: number
  isLoose?: boolean
  packSizeStr?: string
  packSizeNum?: number
}

interface BillItemsTableProps {
  items: BillItem[]
  onAddItem: (itemDetails?: Partial<BillItem>) => void
  onUpdateItem: (id: number, field: keyof BillItem, value: any) => void
  onRemoveItem: (id: number) => void
  gstRates: number[]
}

export function BillItemsTable({ 
  items, 
  onAddItem, 
  onUpdateItem, 
  onRemoveItem, 
  gstRates 
}: BillItemsTableProps) {
  return (
    <div className="space-y-4">
      <div className="px-4 pt-4 text-right">
        <InventorySelectorDialog 
          onSelectItem={onAddItem}
          onAddManual={() => onAddItem()}
          triggerNode={
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full sm:w-auto border-dashed border-2 hover:border-primary hover:text-primary transition-all duration-300"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          }
        />
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-none">
              <TableHead className="min-w-[180px] text-muted-foreground font-medium">Medicine</TableHead>
              <TableHead className="w-[80px] text-muted-foreground font-medium text-center">Qty</TableHead>
              <TableHead className="w-[100px] text-muted-foreground font-medium text-center">MRP</TableHead>
              <TableHead className="w-[80px] text-muted-foreground font-medium text-center">Disc %</TableHead>
              <TableHead className="w-[100px] text-muted-foreground font-medium text-center">GST %</TableHead>
              <TableHead className="text-right w-[110px] text-muted-foreground font-medium">Total</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No items added. Click "Add Item" to start.
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow key={item.id} className="hover:bg-primary/5 transition-colors">
                  <TableCell>
                    <div className="flex flex-col max-w-[200px]">
                      <Input
                        placeholder="Medicine name..."
                        value={item.medicine}
                        onChange={(e) => onUpdateItem(item.id, "medicine", e.target.value)}
                        className="h-9 w-full bg-transparent border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                      />
                      {item.isLoose && item.packSizeStr && (
                        <div className="text-[10px] text-muted-foreground ml-3 mt-0.5 italic">
                          ({item.qty} units from {item.packSizeStr})
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col items-center gap-1 mt-1">
                      <Input
                        type="number"
                        value={item.qty}
                        onChange={(e) => onUpdateItem(item.id, "qty", parseInt(e.target.value) || 0)}
                        className="h-8 w-16 mx-auto bg-transparent text-center border focus-visible:ring-1 focus-visible:ring-primary/20"
                        min={1}
                      />
                      {item.packSizeNum && item.packSizeNum > 1 && (
                        <Select
                          value={item.isLoose ? "loose" : "pack"}
                          onValueChange={(val) => onUpdateItem(item.id, "isLoose", val === "loose")}
                        >
                          <SelectTrigger className="h-6 text-[10px] w-20 px-1 mx-auto bg-transparent border-none shadow-none focus:ring-0">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pack" className="text-xs">Pack(s)</SelectItem>
                            <SelectItem value="loose" className="text-xs">Unit(s)</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="relative pt-1 flex flex-col items-center">
                      <div className="relative w-full">
                        <span className="absolute left-1 top-1.5 text-muted-foreground text-xs font-medium">₹</span>
                        <Input
                          type="number"
                          value={item.mrp}
                          onChange={(e) => onUpdateItem(item.id, "mrp", parseFloat(e.target.value) || 0)}
                          className="h-8 w-24 pl-4 mx-auto bg-transparent text-center border focus-visible:ring-1 focus-visible:ring-primary/20"
                        />
                      </div>
                      {item.isLoose && item.packSizeNum && (
                        <div className="text-[9px] text-muted-foreground mt-1 absolute -bottom-4">
                          ₹{(item.mrp / item.packSizeNum).toFixed(2)} / unit
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={item.discount}
                      onChange={(e) => onUpdateItem(item.id, "discount", parseFloat(e.target.value) || 0)}
                      className="h-9 w-16 mx-auto bg-transparent text-center border-none focus-visible:ring-1 focus-visible:ring-primary/20"
                      min={0}
                      max={100}
                    />
                  </TableCell>
                  <TableCell>
                    <Select
                      value={item.gst.toString()}
                      onValueChange={(val) => onUpdateItem(item.id, "gst", parseInt(val))}
                    >
                      <SelectTrigger className="h-9 w-[80px] mx-auto bg-transparent border-none focus:ring-1 focus:ring-primary/20">
                        <SelectValue placeholder="GST" />
                      </SelectTrigger>
                      <SelectContent>
                        {gstRates.map(rate => (
                          <SelectItem key={rate} value={rate.toString()}>{rate}%</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right font-semibold text-primary">
                    ₹{item.total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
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
