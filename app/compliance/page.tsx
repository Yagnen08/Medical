"use client"

import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Printer, Download, AlertTriangle, ShieldCheck, ThermometerSnowflake, UserCheck } from "lucide-react"

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState("registers")
  const [registerType, setRegisterType] = useState("A")

  return (
    <AppLayout title="Drug Law Compliance" subtitle="Mandatory digital registers and regulatory tracking">
      <div className="space-y-6 max-w-7xl mx-auto pb-8">
        
        {/* Drug License Banner */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Retail Drug License (Form 20/21)</h3>
              <p className="text-xs text-muted-foreground">DL No: GJ-AHD-123456-20/21 | Valid until 31-Dec-2027</p>
            </div>
          </div>
          <Badge variant="outline" className="bg-success/10 text-success border-success/30 px-3 py-1">
            Active (628 Days Remaining)
          </Badge>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-white border w-full justify-start h-auto p-1.5 overflow-x-auto shrink-0 flex-nowrap rounded-lg shadow-sm">
            <TabsTrigger value="registers" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all flex items-center">
              <ShieldCheck className="w-4 h-4 mr-2" />
              Schedule Registers
            </TabsTrigger>
            <TabsTrigger value="pharmacist" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all flex items-center">
              <UserCheck className="w-4 h-4 mr-2" />
              Pharmacist Shift Log
            </TabsTrigger>
            <TabsTrigger value="coldchain" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-md transition-all flex items-center">
              <ThermometerSnowflake className="w-4 h-4 mr-2" />
              Cold Chain Log
            </TabsTrigger>
          </TabsList>

          <TabsContent value="registers" className="m-0 space-y-4 focus-visible:outline-none">
            <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
              <CardHeader className="pb-3 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Mandatory Drug Registers
                  </CardTitle>
                  <CardDescription>Digitized logs compliant with Drugs & Cosmetics Act.</CardDescription>
                </div>
                <div className="flex gap-2 items-center">
                  <Select value={registerType} onValueChange={setRegisterType}>
                    <SelectTrigger className="w-[200px] h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">Register A (Schedule H)</SelectItem>
                      <SelectItem value="B">Register B (Schedule H1)</SelectItem>
                      <SelectItem value="C">Register C (NDPS/Sch X)</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="icon" className="h-9 w-9"><Download className="w-4 h-4" /></Button>
                  <Button variant="outline" size="icon" className="h-9 w-9"><Printer className="w-4 h-4" /></Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                {registerType === "A" && (
                  <div className="rounded-md border overflow-x-auto">
                    <table className="w-full text-sm text-left whitespace-nowrap">
                      <thead className="bg-muted bg-opacity-50 border-b">
                        <tr>
                          <th className="px-4 py-3 font-medium">Date</th>
                          <th className="px-4 py-3 font-medium">Patient Name</th>
                          <th className="px-4 py-3 font-medium">Age</th>
                          <th className="px-4 py-3 font-medium">Doctor</th>
                          <th className="px-4 py-3 font-medium">Reg. No.</th>
                          <th className="px-4 py-3 font-medium">Medicine Dispensed</th>
                          <th className="px-4 py-3 font-medium">Qty</th>
                          <th className="px-4 py-3 font-medium">Batch</th>
                          <th className="px-4 py-3 font-medium">Expiry</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr className="hover:bg-muted/50">
                          <td className="px-4 py-3">12-Apr-2026</td>
                          <td className="px-4 py-3">Rahul Sharma</td>
                          <td className="px-4 py-3">45</td>
                          <td className="px-4 py-3">Dr. Anjali Desai</td>
                          <td className="px-4 py-3">MCI-18293</td>
                          <td className="px-4 py-3">Azithromycin 250mg</td>
                          <td className="px-4 py-3">6 Tablets</td>
                          <td className="px-4 py-3 font-mono text-xs">A1122</td>
                          <td className="px-4 py-3">04/2026</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
                {registerType === "B" && (
                  <div className="rounded-md border overflow-x-auto">
                    <div className="bg-amber-50 p-2 border-b border-amber-200 text-amber-800 text-xs font-semibold flex items-center justify-center">
                      SCHEDULE H1 REGISTER REQUIRES STRICT RETENTION OF PATIENT ADDRESS & ID PROOF.
                    </div>
                    <table className="w-full text-sm text-left whitespace-nowrap">
                      <thead className="bg-muted bg-opacity-50 border-b">
                        <tr>
                          <th className="px-4 py-3 font-medium">Date</th>
                          <th className="px-4 py-3 font-medium">Patient Details</th>
                          <th className="px-4 py-3 font-medium">Address & ID</th>
                          <th className="px-4 py-3 font-medium">Prescriber</th>
                          <th className="px-4 py-3 font-medium">H1 Medicine</th>
                          <th className="px-4 py-3 font-medium">Qty</th>
                          <th className="px-4 py-3 font-medium">Pharmacist</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr className="hover:bg-muted/50">
                          <td className="px-4 py-3">10-Apr-2026</td>
                          <td className="px-4 py-3">
                            <span className="font-medium">Amit Patel</span> (32)<br/>
                            <span className="text-[10px] text-muted-foreground">+91 9876543210</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs">4A Vihar Society, Surat</span><br/>
                            <span className="text-[10px] font-mono text-primary">Aadhar: 4567-8901</span>
                          </td>
                          <td className="px-4 py-3 text-xs">
                            Dr. P. Shah<br/>Reg: G-3490
                          </td>
                          <td className="px-4 py-3 text-destructive font-medium">Alprazolam 0.25mg (Batch Z9)</td>
                          <td className="px-4 py-3">10 Tabs</td>
                          <td className="px-4 py-3 italic">Pooja (PR-881)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
                {registerType === "C" && (
                  <div className="rounded-md border overflow-x-auto">
                    <div className="bg-destructive/10 p-2 border-b border-destructive/20 text-destructive text-xs font-bold flex flex-col items-center justify-center text-center">
                      <span>NDPS / SCHEDULE X DRUG REGISTER (BOUND BOOK EQUIVALENT)</span>
                      <span className="text-[9px] font-normal">Physical Drug Inspector signature required quarterly.</span>
                    </div>
                    <table className="w-full text-sm text-left whitespace-nowrap">
                      <thead className="bg-muted bg-opacity-50 border-b">
                        <tr>
                          <th className="px-4 py-3 font-medium">Date</th>
                          <th className="px-4 py-3 font-medium">Opening Bal.</th>
                          <th className="px-4 py-3 font-medium">Qty Received (Supplier)</th>
                          <th className="px-4 py-3 font-medium">Qty Dispensed (Patient ID)</th>
                          <th className="px-4 py-3 font-medium">Closing Bal.</th>
                          <th className="px-4 py-3 font-medium">Inspector Sign</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        <tr className="hover:bg-muted/50">
                          <td className="px-4 py-3">01-Apr-2026</td>
                          <td className="px-4 py-3 font-semibold">0</td>
                          <td className="px-4 py-3 text-success">
                            +50 Amps<br/>
                            <span className="text-[10px] text-muted-foreground">From: Sunrise Pharma (INV-919)</span>
                          </td>
                          <td className="px-4 py-3 text-destructive">0</td>
                          <td className="px-4 py-3 font-bold">50 Amps</td>
                          <td className="px-4 py-3"></td>
                        </tr>
                        <tr className="hover:bg-muted/50">
                          <td className="px-4 py-3">11-Apr-2026</td>
                          <td className="px-4 py-3 font-semibold">50 Amps</td>
                          <td className="px-4 py-3 text-success">0</td>
                          <td className="px-4 py-3 text-destructive">
                            -5 Amps<br/>
                            <span className="text-[10px] text-muted-foreground">To: Hospital Wing (Req #44)</span>
                          </td>
                          <td className="px-4 py-3 font-bold">45 Amps</td>
                          <td className="px-4 py-3"></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pharmacist" className="m-0 space-y-4 focus-visible:outline-none">
            <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
              <CardHeader className="pb-3 border-b border-border/50">
                <CardTitle className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Pharmacist on Duty (Shift Log)
                </CardTitle>
                <CardDescription>Mandatory tracking of active dispenser per shift.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex gap-4 items-end mb-6 bg-muted/30 p-4 border rounded-md">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold">Pharmacist Name</label>
                    <Input defaultValue="Pooja" className="w-[200px]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold">Reg. Number</label>
                    <Input defaultValue="PR-88145" className="w-[150px]" />
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">Start Shift Verification</Button>
                </div>
                
                <h3 className="font-semibold text-sm mb-3">Shift History</h3>
                <div className="rounded-md border">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted bg-opacity-50 border-b">
                      <tr>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Shift Window</th>
                        <th className="px-4 py-3 font-medium">Pharmacist Name</th>
                        <th className="px-4 py-3 font-medium">Registration No.</th>
                        <th className="px-4 py-3 font-medium">Rx Bills Authorized</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr className="hover:bg-muted/50">
                        <td className="px-4 py-3">Today</td>
                        <td className="px-4 py-3">09:00 AM - ongoing</td>
                        <td className="px-4 py-3 font-semibold text-primary">Pooja</td>
                        <td className="px-4 py-3 text-muted-foreground">PR-88145</td>
                        <td className="px-4 py-3 font-bold">14 Bills</td>
                      </tr>
                      <tr className="hover:bg-muted/50">
                        <td className="px-4 py-3">11-Apr-2026</td>
                        <td className="px-4 py-3">09:00 AM - 08:30 PM</td>
                        <td className="px-4 py-3 font-semibold text-primary">Pooja</td>
                        <td className="px-4 py-3 text-muted-foreground">PR-88145</td>
                        <td className="px-4 py-3 font-bold">32 Bills</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="coldchain" className="m-0 space-y-4 focus-visible:outline-none">
            <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
              <CardHeader className="pb-3 border-b border-border/50">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-lg font-semibold text-blue-600">
                      Cold Chain Ledger
                    </CardTitle>
                    <CardDescription>Bi-daily temperature charting for refrigerated stock (2°C - 8°C limit).</CardDescription>
                  </div>
                  <div className="bg-green-100 border border-green-200 text-green-800 px-3 py-1 rounded text-sm font-semibold flex items-center">
                    <ThermometerSnowflake className="w-4 h-4 mr-2" />
                    Current: 4.2°C (Safe)
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <Input type="date" className="h-9" />
                  <Input type="number" placeholder="Temperature °C" className="h-9" />
                  <Select>
                    <SelectTrigger className="h-9"><SelectValue placeholder="Reading Time" /></SelectTrigger>
                    <SelectContent><SelectItem value="am">Morning (09:00 AM)</SelectItem><SelectItem value="pm">Evening (08:00 PM)</SelectItem></SelectContent>
                  </Select>
                  <Button className="h-9 bg-blue-600 hover:bg-blue-700">Log Temperature</Button>
                </div>

                <div className="rounded-md border">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted bg-opacity-50 border-b">
                      <tr>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Morning Log</th>
                        <th className="px-4 py-3 font-medium">Evening Log</th>
                        <th className="px-4 py-3 font-medium">Daily Status</th>
                        <th className="px-4 py-3 font-medium">Logger Initials</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr className="hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium">12-Apr-2026</td>
                        <td className="px-4 py-3 font-mono text-success tracking-wider bg-success/5">4.2 °C</td>
                        <td className="px-4 py-3 italic text-muted-foreground">- pending -</td>
                        <td className="px-4 py-3"><Badge className="bg-success/20 text-success border-success/30 hover:bg-success/30">Stable</Badge></td>
                        <td className="px-4 py-3">PD</td>
                      </tr>
                      <tr className="hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium">11-Apr-2026</td>
                        <td className="px-4 py-3 font-mono text-success tracking-wider">3.8 °C</td>
                        <td className="px-4 py-3 font-mono text-success tracking-wider">4.1 °C</td>
                        <td className="px-4 py-3"><Badge className="bg-success/20 text-success border-success/30 hover:bg-success/30">Stable</Badge></td>
                        <td className="px-4 py-3">PD</td>
                      </tr>
                      <tr className="hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium">10-Apr-2026</td>
                        <td className="px-4 py-3 font-mono text-warning tracking-wider bg-warning/10">7.8 °C <AlertTriangle className="w-3 h-3 inline text-warning"/></td>
                        <td className="px-4 py-3 font-mono text-success tracking-wider">5.2 °C</td>
                        <td className="px-4 py-3"><Badge className="bg-warning/20 text-warning border-warning/30 hover:bg-warning/30">Warning Near Limit</Badge></td>
                        <td className="px-4 py-3">PD</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
