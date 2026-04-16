"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingDown, ArrowRightLeft, XCircle } from "lucide-react"

const recommendations = [
  {
    icon: TrendingDown,
    iconBg: "bg-warning/10",
    iconColor: "text-warning",
    title: "Buy Crocin in quantities of 2 strips max",
    description: "You expire 18% each cycle",
    saving: "SAVE ₹320/month",
  },
  {
    icon: ArrowRightLeft,
    iconBg: "bg-success/10",
    iconColor: "text-success",
    title: "Switch Azithromycin supplier to MedPlus Distributor",
    description: "₹4/strip cheaper than current supplier",
    saving: "SAVE ₹1,200/month",
  },
  {
    icon: XCircle,
    iconBg: "bg-destructive/10",
    iconColor: "text-destructive",
    title: "Stop stocking Ranitidine 150mg",
    description: "Only 2 sales in 90 days, ₹1,800 at expiry risk",
    saving: "AVOID ₹1,800 loss",
  },
]

export function SmartBuyingRecommendations() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-warning" />
          <CardTitle className="text-lg font-semibold">
            Smart Buying Recommendations
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {recommendations.map((rec, index) => (
          <div
            key={index}
            className="p-4 rounded-lg border border-border bg-muted/30"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${rec.iconBg}`}>
                <rec.icon className={`w-4 h-4 ${rec.iconColor}`} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">
                  {rec.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {rec.description}
                </p>
                <p className="text-xs font-bold text-primary mt-2">
                  {rec.saving}
                </p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
