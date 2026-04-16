"use client"

import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Package,
  IndianRupee,
  FileSpreadsheet,
  Download
} from "lucide-react"

const purchaseVsSales = [
  { name: "Week 1", purchase: 45000, sales: 52000 },
  { name: "Week 2", purchase: 38000, sales: 48000 },
  { name: "Week 3", purchase: 52000, sales: 55000 },
  { name: "Week 4", purchase: 41000, sales: 49000 },
]

const categoryExpense = [
  { name: "Antibiotics", value: 85000, color: "#1D9E75" },
  { name: "OTC", value: 62000, color: "#3B82F6" },
  { name: "Chronic", value: 48000, color: "#F59E0B" },
  { name: "Vitamins", value: 28000, color: "#8B5CF6" },
]

const profitableItems = [
  { name: "Azithromycin 250mg", margin: 28.5, sales: 156 },
  { name: "Crocin 500mg", margin: 23.6, sales: 342 },
  { name: "Pantoprazole 40mg", margin: 23.5, sales: 198 },
  { name: "Amoxicillin 250mg", margin: 21.1, sales: 124 },
  { name: "Omeprazole 20mg", margin: 22.2, sales: 178 },
]

const leastProfitable = [
  { name: "Ranitidine 150mg", margin: 8.2, sales: 12 },
  { name: "Antacid Gel", margin: 10.5, sales: 24 },
  { name: "Aspirin 75mg", margin: 11.2, sales: 18 },
  { name: "Multivitamin Syrup", margin: 12.8, sales: 8 },
  { name: "Cetrizine 10mg", margin: 14.3, sales: 86 },
]

export default function ReportsPage() {
  const [period, setPeriod] = useState("this-month")
  const [activeTab, setActiveTab] = useState("dashboard")

  const reportFiles = [
    { category: "Daily Reports", items: ["Daily Sales Summary", "Cash-in-hand Reconciliation"] },
    { category: "Inventory Reports", items: ["Expiry Alert (30/60/90 days)", "Low / Out of Stock", "Slow Moving Stock", "Current Stock Valuation", "Batch-wise Stock"] },
    { category: "Sales Reports", items: ["Item-wise Sales", "Customer-wise Sales", "Prescription-wise Sales", "Category-wise (OTC/Rx)"] },
    { category: "Financial Reports", items: ["Gross Profit / Margin", "Supplier-wise Purchase", "Outstanding Payables", "Outstanding Receivables"] },
    { category: "GST Reports", items: ["GSTR-1 (Outward Supply)", "HSN-wise Summary", "Input Tax Credit (ITC)", "GST Payable Calculation"] },
  ]

  return (
    <AppLayout title="Reports & Analytics" subtitle="Track your business performance">
      <div className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-white border w-full justify-start h-auto p-1.5 overflow-x-auto shrink-0 flex-nowrap rounded-lg shadow-sm">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all">
              Performance Dashboard
            </TabsTrigger>
            <TabsTrigger value="exports" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all">
              Data Exports & CSV
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="m-0 space-y-6 focus-visible:outline-none">
            <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Business Overview</h2>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* P&L Summary */}
        <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Monthly P&L Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 bg-background rounded-lg border">
                <p className="text-xs text-muted-foreground">Total Sales</p>
                <p className="text-xl font-bold text-foreground">₹2,84,500</p>
              </div>
              <div className="p-4 bg-background rounded-lg border">
                <p className="text-xs text-muted-foreground">Cost of Goods</p>
                <p className="text-xl font-bold text-foreground">₹2,21,800</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-destructive/20">
                <p className="text-xs text-muted-foreground">Expiry Loss</p>
                <p className="text-xl font-bold text-destructive">₹4,200</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-success/20">
                <p className="text-xs text-muted-foreground">Gross Profit</p>
                <p className="text-xl font-bold text-success">₹58,500</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-primary/20">
                <p className="text-xs text-muted-foreground">Profit Margin</p>
                <p className="text-xl font-bold text-primary">20.6%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Purchase vs Sales */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
                <CardTitle className="text-base">Purchase vs Sales</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={purchaseVsSales}>
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-background border rounded-lg p-3 shadow-lg">
                              <p className="font-medium">{payload[0].payload.name}</p>
                              <p className="text-sm text-warning">
                                Purchase: ₹{payload[0].value?.toLocaleString("en-IN")}
                              </p>
                              <p className="text-sm text-success">
                                Sales: ₹{payload[1].value?.toLocaleString("en-IN")}
                              </p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="purchase" fill="hsl(var(--warning))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="sales" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-warning" />
                  <span className="text-sm text-muted-foreground">Purchase</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-success" />
                  <span className="text-sm text-muted-foreground">Sales</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Category Expense */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                <CardTitle className="text-base">Category-wise Expense</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryExpense}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {categoryExpense.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-background border rounded-lg p-3 shadow-lg">
                              <p className="font-medium">{payload[0].payload.name}</p>
                              <p className="text-sm">
                                ₹{payload[0].value?.toLocaleString("en-IN")}
                              </p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
                {categoryExpense.map((cat) => (
                  <div key={cat.name} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-sm text-muted-foreground">{cat.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Most Profitable */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-success" />
                <CardTitle className="text-base">Most Profitable Items</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medicine</TableHead>
                    <TableHead className="text-right">Margin</TableHead>
                    <TableHead className="text-right">Sales</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {profitableItems.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium text-sm">{item.name}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
                          {item.margin}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {item.sales}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Least Profitable */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-destructive" />
                <CardTitle className="text-base">Least Profitable Items</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medicine</TableHead>
                    <TableHead className="text-right">Margin</TableHead>
                    <TableHead className="text-right">Sales</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leastProfitable.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium text-sm">{item.name}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive">
                          {item.margin}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {item.sales}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        </TabsContent>

        <TabsContent value="exports" className="m-0 space-y-6 focus-visible:outline-none">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportFiles.map((group, i) => (
              <Card key={i} className="border-none shadow-premium bg-background/50 backdrop-blur-sm flex flex-col">
                <CardHeader className="pb-3 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-primary" />
                    <CardTitle className="text-[15px] font-semibold">{group.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-4 flex-1 flex flex-col justify-between">
                  <ul className="space-y-2 mb-6">
                    {group.items.map((item, j) => (
                      <li key={j} className="flex items-center text-sm text-muted-foreground before:content-['•'] before:mr-2 before:text-primary">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <Button variant="outline" className="w-full flex-1 text-xs h-8">
                      View
                    </Button>
                    <Button className="w-full flex-1 text-xs h-8">
                      <Download className="w-3 h-3 mr-1" />
                      Export CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
