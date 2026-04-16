"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, TrendingUp } from "lucide-react"

const suggestions = [
  {
    name: "Metformin 500mg",
    currentQty: 8,
    suggestedQty: 100,
    estimatedCost: 2400,
    reason: "High sales velocity",
  },
  {
    name: "Dolo 650",
    currentQty: 0,
    suggestedQty: 150,
    estimatedCost: 4200,
    reason: "Out of stock",
  },
  {
    name: "Diclofenac 50mg",
    currentQty: 5,
    suggestedQty: 60,
    estimatedCost: 1200,
    reason: "Running low",
  },
  {
    name: "Azithromycin 250mg",
    currentQty: 24,
    suggestedQty: 48,
    estimatedCost: 6720,
    reason: "Seasonal demand",
  },
]

export function ReorderSuggestions() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          <CardTitle className="text-lg font-semibold">Smart Reorder</CardTitle>
        </div>
        <p className="text-xs text-muted-foreground">
          Based on your sales velocity
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {suggestions.map((item, index) => (
          <div
            key={index}
            className="p-3 rounded-lg border border-border bg-muted/30"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.reason}</p>
              </div>
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-medium">
                {item.currentQty} left
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">
                  Order: <span className="font-semibold">{item.suggestedQty}</span> units
                </p>
                <p className="text-xs text-muted-foreground">
                  Est. ₹{item.estimatedCost.toLocaleString("en-IN")}
                </p>
              </div>
              <Button size="sm" variant="outline" className="h-7 text-xs">
                <ShoppingCart className="w-3 h-3 mr-1" />
                Add
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
