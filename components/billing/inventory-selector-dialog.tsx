"use client"

import { useState, useEffect } from "react"
import { Search, Plus } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { inventoryData } from "@/components/inventory/inventory-table"
import type { BillItem } from "@/lib/billing"
import { cn } from "@/lib/utils"

interface InventorySelectorDialogProps {
  onSelectItem: (item: Partial<BillItem>) => void
  onAddManual: () => void
  triggerNode: React.ReactNode
}

export function InventorySelectorDialog({ onSelectItem, onAddManual, triggerNode }: InventorySelectorDialogProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [inventory, setInventory] = useState(inventoryData)

  useEffect(() => {
    if (open) {
      const savedInventory = JSON.parse(localStorage.getItem('medical_inventory') || '[]')
      const merged = [...savedInventory]
      inventoryData.forEach(item => {
        if (!merged.find(m => m.id === item.id)) {
          merged.push(item)
        }
      })
      setInventory(merged)
      setSearch("")
    }
  }, [open])

  const filtered = inventory
    .filter(item => 
      item.name.toLowerCase().includes(search.toLowerCase()) || 
      item.company.toLowerCase().includes(search.toLowerCase()) ||
      item.genericName.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => a.daysLeft - b.daysLeft) // FIFO Principle

  const handleSelect = (item: any) => {
    // Extract numbers from something like "15 tablets", fallback to 1
    const packSizeMatch = item.packSize ? item.packSize.match(/\d+/) : null;
    const packSizeNum = packSizeMatch ? parseInt(packSizeMatch[0], 10) : 1;

    onSelectItem({
      medicine: item.name,
      mrp: item.mrp,
      qty: 1,
      discount: 0,
      gst: item.gstPercentage,
      packSizeStr: item.packSize,
      packSizeNum: packSizeNum,
      isLoose: false,
      drugCategory: item.drugCategory,
      batch: item.batch,
      expiry: item.expiry,
      hsnCode: item.hsnCode,
      inventoryId: item.id,
    })
    setOpen(false)
  }

  const handleManual = () => {
    onAddManual()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {triggerNode}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-background">
        <DialogHeader>
          <DialogTitle>Add Medicine to Bill</DialogTitle>
          <DialogDescription className="sr-only">Search and select items from your inventory to add to the bill.</DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col sm:flex-row items-center gap-2 mt-2">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by brand, generic salt, or company..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              autoFocus
            />
          </div>
          <Button variant="outline" onClick={handleManual} className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Add Manual
          </Button>
        </div>

        <ScrollArea className="h-[400px] mt-4 border rounded-md">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground flex flex-col items-center justify-center h-full">
              <p>No medicines found in inventory.</p>
              <Button variant="link" onClick={handleManual} className="mt-2">
                Add manually instead
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {(() => {
                const seenMedicineWithStock = new Set<string>();
                
                return filtered.map(item => {
                  let isLockedByFIFO = false;
                  const medIdentifier = `${item.name}-${item.company}`;
                  
                  if (item.qty > 0) {
                    if (seenMedicineWithStock.has(medIdentifier)) {
                      isLockedByFIFO = true;
                    } else {
                      seenMedicineWithStock.add(medIdentifier);
                    }
                  }

                  const isExpired = item.daysLeft <= 0;
                  const isDisabled = item.qty <= 0 || isLockedByFIFO || isExpired;
                  
                  let buttonText = "Select";
                  if (item.qty <= 0) buttonText = "Out of Stock";
                  else if (isExpired) buttonText = "Expired";
                  else if (isLockedByFIFO) buttonText = "Use Older Batch";

                  return (
                    <div key={item.id} className="border-b border-border last:border-0">
                      <div className={cn("p-3 flex items-center justify-between transition-colors", isDisabled ? "opacity-70 bg-muted/20" : "hover:bg-muted/50")}>
                        <div className="flex-1 pr-4">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-sm">{item.name}</h4>
                            {item.drugCategory !== "OTC" && item.drugCategory !== "Generic" && (
                              <Badge variant="outline" className="text-[9px] h-4 px-1 py-0 border-destructive text-destructive uppercase">
                                {item.drugCategory === "Schedule H" ? "Rx" : item.drugCategory}
                              </Badge>
                            )}
                            {isExpired && (
                              <Badge variant="destructive" className="text-[9px] h-4 px-1 py-0">EXPIRED</Badge>
                            )}
                          </div>
                          <p className="text-[11px] text-muted-foreground mt-0.5">
                            {item.genericName} • {item.dosageForm} • {item.packSize}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {item.company} &bull; Batch: <span className="font-medium text-foreground">{item.batch}</span> &bull; 
                            Exp: <span className={cn("font-medium", isExpired ? "text-destructive" : "text-foreground")}>{item.expiry}</span>
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="outline" className="text-[10px] py-0 font-medium bg-muted/30">MRP ₹{item.mrp}</Badge>
                            <Badge variant="outline" className={cn("text-[10px] py-0 font-medium", item.qty > 0 ? "text-primary bg-primary/5" : "text-destructive bg-destructive/5")}>
                              Stock: {item.qty}
                            </Badge>
                            {isLockedByFIFO && (
                              <Badge variant="secondary" className="text-[9px] py-0 text-amber-600 bg-amber-50">FIFO Locked</Badge>
                            )}
                          </div>
                        </div>
                        <Button size="sm" variant={isLockedByFIFO || isExpired ? "secondary" : "default"} onClick={() => handleSelect(item)} disabled={isDisabled}>
                          {buttonText}
                        </Button>
                      </div>

                      {/* Out of Stock Alternative Suggestion */}
                      {item.qty <= 0 && (() => {
                        const alternatives = inventory.filter(alt => 
                          alt.genericName === item.genericName && 
                          alt.name !== item.name && 
                          alt.qty > 0 &&
                          alt.daysLeft > 0
                        );
                        
                        if (alternatives.length === 0) return null;
                        
                        return (
                          <div className="mx-3 mb-3 p-3 bg-blue-50 border border-blue-200 rounded-md">
                            <div className="flex items-center gap-1.5 mb-2 text-blue-800">
                              <span className="text-[10px] font-bold uppercase tracking-wider">Pharmacist Suggestion Tool (Same Salt)</span>
                            </div>
                            <div className="space-y-2">
                              {alternatives.slice(0, 2).map(alt => (
                                <div key={`alt-${alt.id}`} className="flex justify-between items-center bg-white p-2 rounded border border-blue-100">
                                  <div>
                                    <p className="text-xs font-semibold text-gray-900">{alt.name} <span className="text-[10px] font-normal text-muted-foreground">({alt.company})</span></p>
                                    <p className="text-[10px] text-muted-foreground mt-0.5">
                                      Stock: <span className="font-medium text-primary">{alt.qty}</span> • 
                                      MRP: <span className="font-medium">₹{alt.mrp}</span> •  
                                      Margin: <span className="text-success font-medium">₹{(alt.mrp - alt.purchase).toFixed(2)}</span>
                                    </p>
                                  </div>
                                  <Button 
                                    size="sm" 
                                    className="h-7 text-[10px] bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                                    onClick={() => handleSelect(alt)}
                                  >
                                    Substitute
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  );
                });
              })()}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
