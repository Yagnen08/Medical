import { z } from "zod"

/**
 * Zod Schema for validation and type inference
 */
export const billItemSchema = z.object({
  id: z.number(),
  medicine: z.string().min(1, "Medicine name is required"),
  
  // Loose Billing Support
  isLoose: z.boolean().default(false),
  packSizeStr: z.string().optional(), // e.g. "10 tablets"
  packSizeNum: z.number().default(1),

  // Rx Compliance
  drugCategory: z.string().optional(),

  // Invoice Metadata
  batch: z.string().optional(),
  expiry: z.string().optional(),
  hsnCode: z.string().optional(),

  // Inventory Tracking
  inventoryId: z.number().optional(),

  qty: z.number().min(1, "Minimum quantity is 1"),
  mrp: z.number().nonnegative("MRP cannot be negative"), // Pack MRP
  discount: z.number().min(0).max(100),
  gst: z.number().nonnegative(),
  total: z.number().nonnegative(),
})

export type BillItem = z.infer<typeof billItemSchema>

export const billingFormSchema = z.object({
  customerName: z.string().optional(),
  phone: z.string().regex(/^\d{10}$/, "Phone number must be 10 digits").or(z.literal("")),
  items: z.array(billItemSchema).min(1, "At least one item is required"),
})

export type BillingFormValues = z.infer<typeof billingFormSchema>

export const getUnitPrice = (mrp: number, isLoose: boolean, packSizeNum: number): number => {
  return isLoose ? (mrp / (packSizeNum || 1)) : mrp;
}

/**
 * Calculates the total for a single bill item including GST and discount.
 */
export const calculateItemTotal = (item: Partial<BillItem>): number => {
  const qty = item.qty || 0
  const mrp = item.mrp || 0
  const discount = item.discount || 0
  const gst = item.gst || 0
  const isLoose = item.isLoose || false
  const packSizeNum = item.packSizeNum || 1
  
  const unitPrice = getUnitPrice(mrp, isLoose, packSizeNum)
  
  const base = qty * unitPrice * (1 - discount / 100)
  return base * (1 + gst / 100)
}

/**
 * Formats a number as Indian Rupee currency.
 */
export const formatCurrency = (amount: number): string => {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
