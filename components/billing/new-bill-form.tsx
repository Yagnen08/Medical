"use client"

import { useState, useEffect } from "react"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { calculateItemTotal, type BillItem } from "@/lib/billing"
import { reduceInventoryStock } from "@/lib/inventory"
import { BillItemsTable } from "./bill-items-table"
import { BillSummaryCard } from "./bill-summary-card"

const GST_RATES = [0, 5, 12, 18, 28]

const initialItems: BillItem[] = []

/**
 * NewBillForm Component
 * 
 * Handles the creation of new medical bills, including customer details,
 * itemized medicine list, auto-calculated GST, and payment summaries.
 */
export function NewBillForm() {
  const [items, setItems] = useState<BillItem[]>(initialItems)
  const [customerName, setCustomerName] = useState("")
  const [phone, setPhone] = useState("")
  
  // Rx Details State
  const [docName, setDocName] = useState("")
  const [docReg, setDocReg] = useState("")
  const [rxDate, setRxDate] = useState("")
  const [patientName, setPatientName] = useState("")
  const [patientAge, setPatientAge] = useState("")
  const [patientAddress, setPatientAddress] = useState("")
  const [patientIdProof, setPatientIdProof] = useState("")

  // Payment State
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [paymentMode, setPaymentMode] = useState("cash")
  const [cashReceived, setCashReceived] = useState("")
  const [txnRef, setTxnRef] = useState("")

  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // --- Calculations ---

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.mrp * (1 - item.discount / 100), 0)
  
  const gstAmountByRate = items.reduce((acc, item) => {
    const base = item.qty * item.mrp * (1 - item.discount / 100)
    const tax = base * (item.gst / 100)
    acc[item.gst] = (acc[item.gst] || 0) + tax
    return acc
  }, {} as Record<number, number>)

  const totalGst = Object.values(gstAmountByRate).reduce((a, b) => a + b, 0)
  const grandTotal = subtotal + totalGst

  const requiresRx = items.some(item => 
    item.drugCategory === "Schedule H" || 
    item.drugCategory === "Schedule H1" || 
    item.drugCategory === "Schedule X"
  );
  
  const requiresH1orX = items.some(item => 
    item.drugCategory === "Schedule H1" || 
    item.drugCategory === "Schedule X"
  );

  // --- Handlers ---

  const addItem = (itemDetails?: Partial<BillItem>) => {
    const newItem: BillItem = {
      id: Date.now(),
      medicine: itemDetails?.medicine || "",
      qty: itemDetails?.qty || 1,
      mrp: itemDetails?.mrp || 0,
      discount: itemDetails?.discount || 0,
      isLoose: itemDetails?.isLoose || false,
      packSizeNum: itemDetails?.packSizeNum || 1,
      gst: itemDetails?.gst || 12,
      total: 0,
      // Metadata for inventory tracking and compliance
      inventoryId: itemDetails?.inventoryId,
      batch: itemDetails?.batch || "",
      expiry: itemDetails?.expiry || "",
      hsnCode: itemDetails?.hsnCode || "",
      drugCategory: itemDetails?.drugCategory || "OTC",
      packSizeStr: itemDetails?.packSizeStr || "",
    }
    newItem.total = calculateItemTotal(newItem)
    setItems([...items, newItem])
  }

  const updateItem = (id: number, field: keyof BillItem, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value }
        updatedItem.total = calculateItemTotal(updatedItem)
        return updatedItem
      }
      return item
    }))
  }

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handlePrintRequest = () => {
    if (items.length === 0 || !items.some(i => i.medicine)) {
      toast.error("Add items to bill before printing")
      return
    }
    if (requiresRx) {
      if (!docName || !docReg || !patientName || !rxDate) {
        toast.error("Prescription details are MANDATORY for Schedule H/X drugs.");
        return;
      }
    }
    setShowPaymentModal(true)
  }

  const finalizeAndPrint = () => {
    // Reduce inventory stock
    const validItems = items.filter(i => i.medicine)
    reduceInventoryStock(validItems)

    // Save bill to medical_bills before printing
    saveBillLocally("PRINTED")

    setShowPaymentModal(false)
    setTimeout(() => {
      window.print()
      // Reset form after printing
      resetForm()
    }, 100);
  }

  const resetForm = () => {
    setItems(initialItems)
    setCustomerName("")
    setPhone("")
    setDocName("")
    setDocReg("")
    setRxDate("")
    setPatientName("")
    setPatientAge("")
    setPatientAddress("")
    setPatientIdProof("")
    setCashReceived("")
    setTxnRef("")
  }

  const saveBillLocally = (status: string = "DRAFT") => {
    const validItems = items.filter(i => i.medicine)
    if (validItems.length === 0) return

    const newBill = {
      id: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      customer: customerName || 'Walk-in',
      phone: phone || '-',
      items: validItems.length,
      total: grandTotal,
      gst: totalGst,
      status: status,
      paymentMode: paymentMode,
    }

    const existingBills = JSON.parse(localStorage.getItem('medical_bills') || '[]')
    localStorage.setItem('medical_bills', JSON.stringify([newBill, ...existingBills]))
  }

  const handleWhatsAppShare = () => {
    const billDetails = items
      .filter(item => item.medicine)
      .map(item => `${item.medicine}: ${item.qty} x ₹${item.mrp} = ₹${item.total.toFixed(2)}`)
      .join('%0A')
    
    const message = `*Shree Ram Medical Store Bill*%0A%0ACustomer: ${customerName || 'Walk-in'}%0A%0AItems:%0A${billDetails}%0A%0A*Grand Total: ₹${grandTotal.toFixed(2)}*%0A%0AThank you for your visit!`
    
    window.open(`https://wa.me/${phone ? '91' + phone : ''}?text=${message}`, '_blank')
  }

  const handleSaveDraft = () => {
    if (items.length === 0 || !items.some(i => i.medicine)) {
      toast.error("Please add at least one medicine")
      return
    }

    if (requiresRx) {
      if (!docName || !docReg || !patientName || !rxDate) {
        toast.error("Prescription details are MANDATORY for Schedule H/X drugs.");
        return;
      }
      if (requiresH1orX && (!patientAddress || !patientIdProof)) {
        toast.error("Patient Address & ID Proof are MANDATORY for Schedule H1/X drugs.");
        return;
      }
    }

    // Reduce stock
    const validItems = items.filter(i => i.medicine)
    reduceInventoryStock(validItems)

    // Save bill
    saveBillLocally("DRAFT")

    toast.success("Bill saved successfully and stock updated!")
    
    resetForm()
  }

  return (
    <div>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-bill, #printable-bill * { visibility: visible; }
          #printable-bill { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Module */}
          <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Customer Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="customer" className="text-sm font-medium">Customer Name (Optional)</Label>
                  <Input
                    id="customer"
                    placeholder="Walk-in customer"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">WhatsApp Number</Label>
                  <Input
                    id="phone"
                    placeholder="e.g., 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-background/50"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rx Mandatory Form */}
          {requiresRx && (
            <Card className="border-destructive/30 shadow-premium bg-destructive/5 backdrop-blur-sm">
              <CardHeader className="pb-3 border-b border-destructive/20 relative">
                <div className="absolute right-6 top-5">
                  <span className="text-[10px] font-bold tracking-wider text-destructive border border-destructive px-2 py-1 rounded">Rx REQUIRED</span>
                </div>
                <CardTitle className="text-lg font-semibold text-destructive">
                  Prescription Details
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-destructive">Doctor Name *</Label>
                    <Input value={docName} onChange={e => setDocName(e.target.value)} className="h-8 text-sm" placeholder="Dr. Smith" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-destructive">Registration No. *</Label>
                    <Input value={docReg} onChange={e => setDocReg(e.target.value)} className="h-8 text-sm" placeholder="MCI-1234" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-destructive">Prescription Date *</Label>
                    <Input type="date" value={rxDate} onChange={e => setRxDate(e.target.value)} className="h-8 text-sm" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-destructive">Patient Name *</Label>
                    <Input value={patientName} onChange={e => setPatientName(e.target.value)} className="h-8 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold">Patient Age</Label>
                    <Input value={patientAge} onChange={e => setPatientAge(e.target.value)} className="h-8 text-sm" />
                  </div>
                </div>
                {requiresH1orX && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-destructive/20">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-destructive">Patient Address (H1/X Req) *</Label>
                      <Input value={patientAddress} onChange={e => setPatientAddress(e.target.value)} className="h-8 text-sm" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-destructive">ID Proof Details (H1/X Req) *</Label>
                      <Input value={patientIdProof} onChange={e => setPatientIdProof(e.target.value)} className="h-8 text-sm" placeholder="Aadhar: 1234..." />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Billing Module */}
          <Card className="border-none shadow-premium bg-background/50 backdrop-blur-sm">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="text-lg font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Bill Items
              </CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <BillItemsTable 
                items={items}
                onAddItem={addItem}
                onRemoveItem={removeItem}
                onUpdateItem={updateItem}
                gstRates={GST_RATES}
              />
            </CardContent>
          </Card>
        </div>

        {/* Summary Module */}
        <div className="space-y-6">
          <BillSummaryCard 
            subtotal={subtotal}
            gstAmountByRate={gstAmountByRate}
            grandTotal={grandTotal}
            onPrint={handlePrintRequest}
            onSaveDraft={handleSaveDraft}
            onWhatsAppShare={handleWhatsAppShare}
          />
        </div>
      </div>

      {/* Payment Settlement Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm no-print">
          <div className="bg-background rounded-lg shadow-2xl p-6 w-full max-w-md border border-border">
            <h2 className="text-xl font-bold mb-4">Settle Payment</h2>
            
            <div className="flex bg-muted p-4 rounded-md justify-between items-center mb-6 border">
              <span className="font-medium">Total Payable:</span>
              <span className="text-2xl font-black text-primary">₹{grandTotal.toFixed(2)}</span>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm">Payment Method</Label>
                <div className="flex gap-2 mt-2">
                  {["cash", "upi", "card", "credit"].map((mode) => (
                    <Button 
                      key={mode}
                      variant={paymentMode === mode ? "default" : "outline"}
                      className="flex-1 capitalize"
                      onClick={() => setPaymentMode(mode)}
                    >
                      {mode}
                    </Button>
                  ))}
                </div>
              </div>

              {paymentMode === "cash" && (
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm">Cash Received (₹)</Label>
                    <Input 
                      type="number" 
                      value={cashReceived} 
                      onChange={(e) => setCashReceived(e.target.value)} 
                      placeholder="e.g. 500" 
                      className="text-lg mt-1 h-12"
                    />
                  </div>
                  {Number(cashReceived) > grandTotal && (
                    <div className="bg-success/10 text-success p-3 rounded border border-success/30 flex justify-between">
                      <span className="font-semibold">Change to Return:</span>
                      <span className="font-black">₹{(Number(cashReceived) - grandTotal).toFixed(2)}</span>
                    </div>
                  )}
                </div>
              )}

              {(paymentMode === "upi" || paymentMode === "card") && (
                <div>
                  <Label className="text-sm">Reference / UTR Number</Label>
                  <Input 
                    value={txnRef} 
                    onChange={(e) => setTxnRef(e.target.value)} 
                    placeholder="e.g. UPI Ref #..." 
                    className="mt-1"
                  />
                </div>
              )}

              {paymentMode === "credit" && (
                <div className="bg-amber-500/10 text-amber-600 p-3 rounded border border-amber-500/30 text-sm">
                  This purchase will be recorded as outstanding credit for the customer profile: <strong>{customerName || 'Unknown Customer'}</strong>.
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-8">
              <Button variant="ghost" onClick={() => setShowPaymentModal(false)}>Cancel</Button>
              <Button onClick={finalizeAndPrint} className="bg-primary px-8">Confirm & Print</Button>
            </div>
          </div>
        </div>
      )}

      {/* Fully Compliant GST Invoice Structure for Printing */}
      <div id="printable-bill" className="hidden print:block bg-white text-black p-4 w-full h-full text-[11px] leading-tight font-sans">
        
        {/* Header */}
        <div className="text-center border-b-2 border-black pb-3 mb-3">
          <h1 className="text-xl font-bold uppercase tracking-wide">SHREE RAM MEDICAL STORE</h1>
          <p className="mt-1">Main Market, Road No. 4, City Center, Gujarat-380001</p>
          <p><strong>GSTIN:</strong> 24AABCS1234E1Z5 | <strong>DL No:</strong> GJ-AHD-123456</p>
          <p><strong>Phone:</strong> +91 98765 43210 | <strong>Email:</strong> care@shreerammedical.com</p>
          <div className="mt-2 inline-block border border-black px-4 py-1 font-bold text-sm">ORIGINAL TAX INVOICE</div>
        </div>

        {/* Bill Metadata & Customer Info */}
        <div className="flex justify-between border-b border-black pb-3 mb-3">
          <div className="w-1/2">
            <p><span className="font-semibold">Bill To:</span> {customerName || 'Cash Customer'}</p>
            <p><span className="font-semibold">Contact:</span> {phone || 'N/A'}</p>
            {requiresRx && (
              <div className="mt-2 text-[10px]">
                <p><span className="font-semibold">Prescribed By:</span> {docName} ({docReg})</p>
                <p><span className="font-semibold">Patient:</span> {patientName} {patientAge ? `(${patientAge})` : ''}</p>
              </div>
            )}
          </div>
          <div className="w-1/2 text-right">
            <p><span className="font-semibold">Invoice No:</span> SRM/26-27/{isMounted ? Date.now().toString().slice(-5) : 'XXXX'}</p>
            <p><span className="font-semibold">Date:</span> {isMounted ? new Date().toLocaleDateString() : 'DD/MM/YYYY'} {isMounted ? new Date().toLocaleTimeString() : ''}</p>
            <p><span className="font-semibold">Payment Mode:</span> {paymentMode.toUpperCase()}</p>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full text-left border-collapse border border-black mb-4">
          <thead>
            <tr className="border-b border-black">
              <th className="py-1 px-2 border-r border-black w-8">#</th>
              <th className="py-1 px-2 border-r border-black">Item Name</th>
              <th className="py-1 px-2 border-r border-black">Batch</th>
              <th className="py-1 px-2 border-r border-black">Expiry</th>
              <th className="py-1 px-2 border-r border-black">HSN Code</th>
              <th className="py-1 px-2 border-r border-black text-center">Qty</th>
              <th className="py-1 px-2 border-r border-black text-right">MRP</th>
              <th className="py-1 px-2 border-r border-black text-center">GST%</th>
              <th className="py-1 px-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} className="border-b border-gray-300">
                <td className="py-1 px-2 border-r border-black">{idx + 1}</td>
                <td className="py-1 px-2 border-r border-black font-semibold">
                  {item.medicine || 'Misc Item'}
                  {item.isLoose && item.packSizeStr && <span className="block text-[9px] font-normal text-gray-600">({item.qty} units from {item.packSizeStr})</span>}
                </td>
                <td className="py-1 px-2 border-r border-black font-mono text-[10px]">{item.batch || 'N/A'}</td>
                <td className="py-1 px-2 border-r border-black text-[10px]">{item.expiry || 'N/A'}</td>
                <td className="py-1 px-2 border-r border-black text-[10px]">{item.hsnCode || '3004'}</td>
                <td className="py-1 px-2 border-r border-black text-center">{item.qty} {item.isLoose ? 'u' : 'p'}</td>
                <td className="py-1 px-2 border-r border-black text-right">{(item.mrp || 0).toFixed(2)}</td>
                <td className="py-1 px-2 border-r border-black text-center">{item.gst}%</td>
                <td className="py-1 px-2 text-right">{(item.total || 0).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals & Tax Breakup Calculation */}
        <div className="flex w-full mt-4">
          <div className="w-1/2 pr-4 border-r border-black">
            <h3 className="font-bold border-b border-black pb-1 mb-2">GST BREAKUP (INTRA-STATE)</h3>
            <table className="w-full text-[10px]">
              <thead>
                <tr className="border-b border-gray-400">
                  <th className="text-left pb-1">GST Rate</th>
                  <th className="text-right pb-1">Taxable Amt</th>
                  <th className="text-right pb-1">CGST</th>
                  <th className="text-right pb-1">SGST</th>
                  <th className="text-right pb-1">Total Tax</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(gstAmountByRate).map(([rate, taxAmount]) => {
                  if (taxAmount <= 0) return null;
                  const rateNum = Number(rate);
                  // Calculate reverse taxable amount: TaxAmount / (Rate/100)
                  const taxableAmount = taxAmount / (rateNum / 100);
                  const halfTax = taxAmount / 2;
                  return (
                    <tr key={rate}>
                      <td>{rate}%</td>
                      <td className="text-right">{(taxableAmount).toFixed(2)}</td>
                      <td className="text-right">{(halfTax).toFixed(2)}</td>
                      <td className="text-right">{(halfTax).toFixed(2)}</td>
                      <td className="text-right">{(taxAmount).toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="w-1/2 pl-4">
            <div className="flex justify-between py-1">
              <span>Total Taxable Value:</span>
              <span>₹{(subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Total GST Amount:</span>
              <span>₹{(grandTotal - subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-y-2 border-black font-bold text-lg mt-2">
              <span>NET PAYABLE:</span>
              <span>₹{(grandTotal).toFixed(2)}</span>
            </div>
            {paymentMode === "cash" && Number(cashReceived) > 0 && (
              <div className="text-[10px] mt-2 flex justify-between text-gray-700">
                <span>Cash Received: ₹{Number(cashReceived).toFixed(2)}</span>
                <span>Change: ₹{Math.max(0, Number(cashReceived) - grandTotal).toFixed(2)}</span>
              </div>
            )}
            {(paymentMode === "upi" || paymentMode === "card") && txnRef && (
              <div className="text-[10px] mt-2 text-gray-700">
                Ref No: {txnRef}
              </div>
            )}
          </div>
        </div>

        {/* Footer & Signature */}
        <div className="mt-12 flex justify-between items-end border-t border-black pt-4">
          <div className="w-1/2 text-[10px]">
            <p><strong>Terms & Conditions:</strong></p>
            <ol className="list-decimal pl-4 mt-1">
              <li>Goods once sold will not be taken back or exchanged.</li>
              <li>Schedule H/X drugs are dispensed based on valid prescriptions only.</li>
            </ol>
          </div>
          <div className="w-1/3 text-center">
            <p className="mb-8">For Shree Ram Medical Store</p>
            <div className="border-b border-black w-full mb-1"></div>
            <p className="font-semibold">Authorized Pharmacist Sign</p>
          </div>
        </div>
      </div>
    </div>
  )
}
