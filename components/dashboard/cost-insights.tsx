"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingUp, TrendingDown, AlertCircle } from "lucide-react"

const insights = [
  {
    icon: TrendingDown,
    iconColor: "text-destructive",
    title: "Buy Paracetamol in smaller lots",
    description: "You expire 12% every batch",
    saving: "Save ₹280/month",
  },
  {
    icon: TrendingUp,
    iconColor: "text-success",
    title: "Azithromycin sells fastest",
    description: "Increase reorder quantity by 20%",
    saving: "Prevent stockouts",
  },
  {
    icon: AlertCircle,
    iconColor: "text-warning",
    title: "Pending credit notes",
    description: "3 suppliers have ₹4,800 pending",
    saving: "Recover now",
  },
]

export function CostInsights() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-warning" />
          <CardTitle className="text-lg font-semibold">
            Cost Minimization Insights
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border"
          >
            <div className={`mt-0.5 ${insight.iconColor}`}>
              <insight.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {insight.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {insight.description}
              </p>
              <p className="text-xs font-medium text-primary mt-1">
                {insight.saving}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
