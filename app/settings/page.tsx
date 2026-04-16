"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Store, Bell, Users, CreditCard, Trash2, Plus } from "lucide-react"

const staffMembers = [
  { id: 1, name: "Rameshbhai Patel", email: "ramesh@email.com", role: "Owner / Admin" },
  { id: 2, name: "Pooja Desai", email: "pooja@email.com", role: "Pharmacist" },
  { id: 3, name: "Suresh Kumar", email: "suresh@email.com", role: "Helper / Cashier" },
  { id: 4, name: "Audit CA", email: "audit@ca.com", role: "Audit / Read-only" },
]

export default function SettingsPage() {
  return (
    <AppLayout title="Settings" subtitle="Manage your store preferences">
      <div className="max-w-4xl space-y-6">
        {/* Shop Details */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Store className="w-5 h-5 text-primary" />
              <div>
                <CardTitle className="text-lg">Shop Details</CardTitle>
                <CardDescription>Your pharmacy information for GST billing</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="shopName">Pharmacy Name</Label>
                <Input id="shopName" defaultValue="Shree Ram Medical Store" />
              </div>
              <div>
                <Label htmlFor="gstin">GSTIN</Label>
                <Input id="gstin" defaultValue="24ABCDE1234F1Z5" />
              </div>
              <div className="sm:col-span-2 grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="drugLicense">Retail Drug License (Form 20/21)</Label>
                  <Input id="drugLicense" defaultValue="GJ-AHD-123456-20/21" />
                </div>
                <div>
                  <Label htmlFor="dlExpiry">DL Expiry Date</Label>
                  <Input id="dlExpiry" type="date" defaultValue="2027-12-31" />
                </div>
              </div>
              <div className="sm:col-span-2 grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pharmacist">Chief Pharmacist Name</Label>
                  <Input id="pharmacist" defaultValue="Pooja Desai" />
                </div>
                <div>
                  <Label htmlFor="pharmacistReg">Pharmacist Registration No.</Label>
                  <Input id="pharmacistReg" defaultValue="PR-88145" />
                </div>
              </div>
              <div className="sm:col-span-2 grid grid-cols-3 gap-4 border-t pt-4 mt-2">
                <div>
                  <Label htmlFor="invPrefix">Invoice Prefix</Label>
                  <Input id="invPrefix" defaultValue="SRM" />
                </div>
                <div>
                  <Label htmlFor="startNum">Starting Number</Label>
                  <Input id="startNum" defaultValue="0001" />
                </div>
                <div>
                  <Label htmlFor="fyStart">Financial Year Start</Label>
                  <Select defaultValue="april">
                    <SelectTrigger id="fyStart"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="january">January</SelectItem>
                      <SelectItem value="april">April</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">Full Address</Label>
                <Input id="address" defaultValue="Main Market, Road No. 4, City Center, Gujarat-380001" />
              </div>
            </div>
            <Button className="bg-primary hover:bg-primary/90">Save Changes</Button>
          </CardContent>
        </Card>

        {/* Alert Preferences */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <div>
                <CardTitle className="text-lg">Alert Preferences</CardTitle>
                <CardDescription>Configure expiry and stock alerts</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="whatsapp">WhatsApp Number for Alerts</Label>
                <Input id="whatsapp" defaultValue="9876543210" />
              </div>
              <div>
                <Label htmlFor="alertDays">Expiry Warning Badges (Days)</Label>
                <div className="flex gap-2 mt-1">
                  <Input type="number" defaultValue="90" className="w-16 border-yellow-300 bg-yellow-50" title="Yellow Alert" text-center/>
                  <Input type="number" defaultValue="60" className="w-16 border-orange-300 bg-orange-50" title="Orange Alert" text-center/>
                  <Input type="number" defaultValue="30" className="w-16 border-red-300 bg-red-50" title="Red Alert" text-center/>
                </div>
              </div>
              <div>
                <Label htmlFor="lowStockThreshold">Default Minimum Stock Level</Label>
                <Input id="lowStockThreshold" type="number" defaultValue="10" />
                <p className="text-[10px] text-muted-foreground mt-1">Triggers PO auto-generation.</p>
              </div>
              <div>
                <Label htmlFor="refillReminder">Chronic Refill Reminder (Days Before)</Label>
                <Select defaultValue="3">
                  <SelectTrigger id="refillReminder">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Day Prior</SelectItem>
                    <SelectItem value="3">3 Days Prior (Recommended)</SelectItem>
                    <SelectItem value="5">5 Days Prior</SelectItem>
                    <SelectItem value="7">1 Week Prior</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button className="bg-primary hover:bg-primary/90">Save Preferences</Button>
          </CardContent>
        </Card>

        {/* Staff Management */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">Staff Logins</CardTitle>
                  <CardDescription>Manage staff access to MediTrack</CardDescription>
                </div>
              </div>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Add Staff
              </Button>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden sm:table-cell">Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staffMembers.map((staff) => (
                  <TableRow key={staff.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{staff.name}</p>
                        <p className="text-xs text-muted-foreground sm:hidden">{staff.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-muted-foreground">
                      {staff.email}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          staff.role.includes("Owner")
                            ? "border-primary/30 bg-primary/10 text-primary"
                            : staff.role.includes("Pharmacist")
                              ? "border-success/30 bg-success/10 text-success"
                               : staff.role.includes("Audit")
                                ? "border-amber-300 bg-amber-100 text-amber-800"
                              : "border-muted-foreground/30 bg-muted text-muted-foreground"
                        }
                      >
                        {staff.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {staff.role !== "Owner" && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Subscription */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              <div>
                <CardTitle className="text-lg">Subscription</CardTitle>
                <CardDescription>Manage your MediTrack plan</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge className="bg-primary text-primary-foreground">Pro Plan</Badge>
                  <span className="text-2xl font-bold">₹599</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Next billing date: May 11, 2026
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">Change Plan</Button>
                <Button variant="outline" className="text-destructive">
                  Cancel
                </Button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-muted/50 rounded-lg text-center">
                <p className="font-semibold">Unlimited</p>
                <p className="text-xs text-muted-foreground">Inventory Items</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg text-center">
                <p className="font-semibold">5</p>
                <p className="text-xs text-muted-foreground">Staff Accounts</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg text-center">
                <p className="font-semibold">WhatsApp</p>
                <p className="text-xs text-muted-foreground">Alerts Included</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg text-center">
                <p className="font-semibold">Priority</p>
                <p className="text-xs text-muted-foreground">Support</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
