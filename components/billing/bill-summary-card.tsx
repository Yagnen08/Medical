"use client"

import { Printer, MessageCircle, Save, Receipt } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BillSummaryCardProps {
  subtotal: number
  gstAmountByRate: Record<number, number>
  grandTotal: number
  onPrint: () => void
  onWhatsAppShare: () => void
  onSaveDraft: () => void
}

export function BillSummaryCard({
  subtotal,
  gstAmountByRate,
  grandTotal,
  onPrint,
  onWhatsAppShare,
  onSaveDraft,
}: BillSummaryCardProps) {
  return (
    <div className="premium-card overflow-hidden sticky top-24 animate-in fade-in slide-in-from-right-8 duration-700 fill-mode-both hover:-translate-y-1 transition-transform">
      <div className="bg-primary/5 p-6 border-b border-primary/10">
        <h3 className="text-lg font-bold text-primary flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          Bill Summary
        </h3>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm font-medium text-muted-foreground">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          
          <div className="space-y-2">
            {Object.entries(gstAmountByRate).map(([rate, amount]) => amount > 0 && (
              <div key={rate} className="flex justify-between items-center text-[13px] text-muted-foreground/80">
                <span>GST ({rate}%)</span>
                <span>₹{amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-dashed border-border flex justify-between items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground opacity-60">Payable Amount</p>
              <p className="text-sm font-bold text-foreground">Grand Total</p>
            </div>
            <p className="text-3xl font-black text-primary tracking-tight">
              ₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <Button
            onClick={onPrint}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-12 text-base font-bold rounded-xl"
          >
            <Printer className="w-5 h-5 mr-2" />
            Confirm & Print
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={onWhatsAppShare}
              variant="outline"
              className="border-success/30 text-success hover:bg-success/5 h-10 rounded-xl text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4 mr-1.5" />
              WhatsApp
            </Button>
            <Button
              onClick={onSaveDraft}
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/5 h-10 rounded-xl text-xs font-bold"
            >
              <Save className="w-4 h-4 mr-1.5" />
              Save Bill
            </Button>
          </div>
        </div>

        <div className="bg-muted/30 rounded-xl p-3 border border-border/50">
          <p className="text-[10px] leading-relaxed text-muted-foreground text-center">
            By confirming, you agree to the auto-generated GST compliance rules and inventory deduction.
          </p>
        </div>
      </div>
    </div>
  )
}
