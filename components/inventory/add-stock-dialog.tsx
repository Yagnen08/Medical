"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { Package, Calendar, Tag, Factory, BadgePercent, Search } from "lucide-react"
import { getFullInventory } from "@/lib/inventory"
import { useEffect, useMemo } from "react"

interface AddStockDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const initialForm = {
  name: "",
  company: "",
  batch: "",
  qty: "",
  purchase: "",
  mrp: "",
  expiry: "",
  supplier: "",
  hsn: ""
}

export function AddStockDialog({ open, onOpenChange }: AddStockDialogProps) {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load existing inventory for auto-fill suggestions
  const inventory = useMemo(() => {
    if (typeof window === 'undefined') return []
    return getFullInventory()
  }, [open]) // Re-load when dialog opens

  // Group by name for unique medicine details
  const uniqueMedicines = useMemo(() => {
    const map = new Map()
    inventory.forEach(item => {
      if (!map.has(item.name.toLowerCase())) {
        map.set(item.name.toLowerCase(), item)
      }
    })
    return Array.from(map.values())
  }, [inventory])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    
    // Auto-fill logic
    if (id === "name") {
      const match = uniqueMedicines.find(m => m.name.toLowerCase() === value.toLowerCase())
      if (match) {
        setFormData(prev => ({
          ...prev,
          name: value,
          company: match.company || prev.company,
          hsn: match.hsnCode || prev.hsn,
          mrp: match.mrp?.toString() || prev.mrp,
          supplier: match.supplierName || prev.supplier,
        }))
        toast.info(`Auto-filled details for ${match.name}`, { duration: 2000 })
        return
      }
    }

    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.qty || !formData.batch) {
      toast.error("Please fill in the required fields (Name, Batch, Quantity)")
      return
    }

    setIsSubmitting(true)

    try {
      const expiryDate = new Date(formData.expiry)
      const today = new Date()
      const diffTime = Math.abs(expiryDate.getTime() - today.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      
      let status = "good"
      if (diffDays <= 7) status = "critical"
      else if (diffDays <= 30) status = "warning"
      
      const newStock = {
        id: Date.now(),
        name: formData.name,
        company: formData.company,
        batch: formData.batch,
        qty: parseInt(formData.qty),
        purchase: parseFloat(formData.purchase),
        mrp: parseFloat(formData.mrp),
        expiry: formData.expiry,
        supplierName: formData.supplier,
        hsnCode: formData.hsn,
        daysLeft: diffDays,
        status: parseInt(formData.qty) === 0 ? "out" : status as any,
        // Add defaults for missing required fields
        genericName: formData.name, // Fallback to name
        dosageForm: "tablet",
        packSize: "10 tablets",
        gstPercentage: 12,
        drugCategory: "OTC",
        minStockLevel: 10,
        rackLocation: "Unassigned",
        refrigerationRequired: false,
        mfgDate: new Date().toISOString().split('T')[0],
        purchaseQty: parseInt(formData.qty),
        purchaseInvoiceNo: "MANUAL-" + Date.now().toString().slice(-4),
        purchaseInvoiceDate: new Date().toISOString().split('T')[0],
      }

      // Save to localStorage
      const existingStock = JSON.parse(localStorage.getItem('medical_inventory') || '[]')
      localStorage.setItem('medical_inventory', JSON.stringify([newStock, ...existingStock]))

      toast.success(`${formData.name} added to inventory!`)
      setFormData(initialForm)
      onOpenChange(false)
      
      // Trigger a window event to notify InventoryTable to refresh
      window.dispatchEvent(new Event('inventory-updated'))
    } catch (err) {
      toast.error("Failed to add stock. Please check your inputs.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl border-none shadow-premium backdrop-blur-md bg-background/95">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <Package className="w-5 h-5 text-primary" />
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Add New Stock
            </DialogTitle>
          </div>
          <DialogDescription>
            Enter the details of the new medicine batch to add to your inventory.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-2">
              <Label htmlFor="name" className="text-sm font-medium flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" /> Medicine Name *
              </Label>
              <Input 
                id="name" 
                list="existing-medicines"
                placeholder="e.g., Crocin 500mg" 
                value={formData.name}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50 transition-colors"
                autoComplete="off"
              />
              <datalist id="existing-medicines">
                {uniqueMedicines.map(m => (
                  <option key={m.id} value={m.name}>
                    {m.company ? `${m.name} (${m.company})` : m.name}
                  </option>
                ))}
              </datalist>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="company" className="text-sm font-medium flex items-center gap-1.5">
                <Factory className="w-3.5 h-3.5" /> Company / Brand
              </Label>
              <Input 
                id="company" 
                placeholder="e.g., GSK" 
                value={formData.company}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="batch" className="text-sm font-medium flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" /> Batch Number *
              </Label>
              <Input 
                id="batch" 
                placeholder="e.g., B2341" 
                value={formData.batch}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="qty" className="text-sm font-medium">Quantity Purchased *</Label>
              <Input 
                id="qty" 
                type="number" 
                placeholder="e.g., 100" 
                value={formData.qty}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="purchase" className="text-sm font-medium">Purchase Price (per unit)</Label>
              <Input 
                id="purchase" 
                type="number" 
                placeholder="₹ 0.00" 
                value={formData.purchase}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="mrp" className="text-sm font-medium">MRP (per unit)</Label>
              <Input 
                id="mrp" 
                type="number" 
                placeholder="₹ 0.00" 
                value={formData.mrp}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="expiry" className="text-sm font-medium flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Expiry Date
              </Label>
              <Input 
                id="expiry" 
                type="date" 
                value={formData.expiry}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="supplier" className="text-sm font-medium">Supplier Name</Label>
              <Input 
                id="supplier" 
                placeholder="e.g., Sunrise Pharma" 
                value={formData.supplier}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="hsn" className="text-sm font-medium flex items-center gap-1.5">
                <BadgePercent className="w-3.5 h-3.5" /> HSN Code
              </Label>
              <Input 
                id="hsn" 
                placeholder="e.g., 3004" 
                value={formData.hsn}
                onChange={handleChange}
                className="bg-background/50 border-input/50 focus:border-primary/50"
              />
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-2">
            <Button 
              type="button" 
              variant="ghost" 
              onClick={() => onOpenChange(false)}
              className="hover:bg-accent/50"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="bg-primary hover:bg-primary/90 shadow-md min-w-[120px]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Adding..." : "Add Stock"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
