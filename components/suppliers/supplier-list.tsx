"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, IndianRupee } from "lucide-react"
import { cn } from "@/lib/utils"

const suppliers = [
  {
    id: "1",
    name: "Sunrise Pharmaceuticals",
    contact: "9876543210",
    outstanding: 45600,
    creditPending: 2460,
    lastPurchase: "2026-04-08",
  },
  {
    id: "2",
    name: "Gujarat Medicos",
    contact: "9123456789",
    outstanding: 28400,
    creditPending: 2850,
    lastPurchase: "2026-04-05",
  },
  {
    id: "3",
    name: "Ahmedabad Drug House",
    contact: "9988776655",
    outstanding: 67200,
    creditPending: 2090,
    lastPurchase: "2026-04-10",
  },
  {
    id: "4",
    name: "MedPlus Distributors",
    contact: "9012345678",
    outstanding: 12800,
    creditPending: 0,
    lastPurchase: "2026-03-28",
  },
  {
    id: "5",
    name: "Surat Medical Supplies",
    contact: "9876512340",
    outstanding: 34500,
    creditPending: 1200,
    lastPurchase: "2026-04-02",
  },
]

interface SupplierListProps {
  selectedSupplier: string | null
  onSelectSupplier: (id: string) => void
}

export function SupplierList({ selectedSupplier, onSelectSupplier }: SupplierListProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Suppliers</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 p-3">
        {suppliers.map((supplier) => (
          <button
            key={supplier.id}
            onClick={() => onSelectSupplier(supplier.id)}
            className={cn(
              "w-full p-4 rounded-lg border border-border text-left transition-colors",
              selectedSupplier === supplier.id
                ? "bg-primary/5 border-primary"
                : "hover:bg-muted/50"
            )}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-medium text-sm">{supplier.name}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Phone className="w-3 h-3" />
                  {supplier.contact}
                </div>
              </div>
              {supplier.creditPending > 0 && (
                <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-xs">
                  Credit: ₹{supplier.creditPending.toLocaleString("en-IN")}
                </Badge>
              )}
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <IndianRupee className="w-3 h-3" />
                <span>Payable:</span>
              </div>
              <span className="font-semibold text-destructive">
                ₹{supplier.outstanding.toLocaleString("en-IN")}
              </span>
            </div>
          </button>
        ))}
      </CardContent>
    </Card>
  )
}
