"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingDown, IndianRupee } from "lucide-react"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts"

const expiryLossData = [
  { month: "Oct", loss: 12400 },
  { month: "Nov", loss: 9800 },
  { month: "Dec", loss: 14200 },
  { month: "Jan", loss: 8100 },
  { month: "Feb", loss: 6900 },
  { month: "Mar", loss: 4200 },
]

export function ExpiryLossPrevention() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-success/10 rounded-lg">
              <TrendingDown className="w-5 h-5 text-success" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">
                Expiry Loss Prevention
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Monthly expiry losses (last 6 months)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-success/10 rounded-lg border border-success/20">
            <IndianRupee className="w-5 h-5 text-success" />
            <div>
              <p className="text-sm text-muted-foreground">Total Saved</p>
              <p className="text-xl font-bold text-success">₹28,600</p>
              <p className="text-xs text-muted-foreground">in 3 months using MediTrack</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={expiryLossData}>
              <XAxis
                dataKey="month"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                cursor={{ fill: "rgba(0, 0, 0, 0.05)" }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
                        <p className="text-sm font-medium">
                          {payload[0].payload.month}
                        </p>
                        <p className="text-sm text-destructive">
                          Loss: ₹{payload[0].value?.toLocaleString("en-IN")}
                        </p>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Bar
                dataKey="loss"
                fill="hsl(var(--destructive))"
                radius={[4, 4, 0, 0]}
                className="fill-destructive"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-center text-sm text-success mt-4 font-medium">
          Losses declining - MediTrack is working!
        </p>
      </CardContent>
    </Card>
  )
}
