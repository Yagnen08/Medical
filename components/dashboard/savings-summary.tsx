"use client"

import { TrendingUp, AlertTriangle, Package } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function SavingsSummary() {
  return (
    <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Cost Savings Summary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3 p-4 bg-background rounded-lg border border-success/20">
            <div className="p-2 bg-success/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-success">₹6,240</p>
              <p className="text-sm text-muted-foreground">
                Saved this month by acting on expiry alerts
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-background rounded-lg border border-destructive/20">
            <div className="p-2 bg-destructive/10 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold text-destructive">₹18,500</p>
              <p className="text-sm text-muted-foreground">
                Worth of medicine expiring in next 30 days
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-background rounded-lg border border-warning/20">
            <div className="p-2 bg-warning/10 rounded-lg">
              <Package className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-warning">3</p>
              <p className="text-sm text-muted-foreground">
                Medicines critically low - risk of stockout loss
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
