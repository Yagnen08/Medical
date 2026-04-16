import { inventoryData, type InventoryItem } from "@/components/inventory/inventory-table"
import type { BillItem } from "./billing"

/**
 * Loads the current inventory from localStorage, merging with initial data if necessary.
 */
export function getFullInventory(): InventoryItem[] {
  if (typeof window === 'undefined') return inventoryData
  
  const savedInventory = JSON.parse(localStorage.getItem('medical_inventory') || '[]')
  
  // We need to merge them without duplicating. 
  // If an item with the same ID is in savedInventory, it overrides inventoryData.
  const merged = [...savedInventory]
  
  inventoryData.forEach(item => {
    if (!merged.find(m => m.id === item.id)) {
      merged.push(item)
    }
  })
  
  return merged
}

/**
 * Reduces the stock of items in the inventory based on a completed bill.
 */
export function reduceInventoryStock(billItems: BillItem[]) {
  if (typeof window === 'undefined') return

  const currentInventory = getFullInventory()
  let hasChanges = false

  billItems.forEach(billItem => {
    if (!billItem.inventoryId) return

    const inventoryItem = currentInventory.find(item => item.id === billItem.inventoryId)
    if (inventoryItem) {
      // Calculate reduction amount
      // If loose: deduct billItem.qty directly
      // If pack: deduct billItem.qty * billItem.packSizeNum
      const reduction = billItem.isLoose ? billItem.qty : (billItem.qty * (billItem.packSizeNum || 1))
      
      inventoryItem.qty = Math.max(0, inventoryItem.qty - reduction)
      
      // Update status
      if (inventoryItem.qty === 0) {
        inventoryItem.status = "out"
      } else if (inventoryItem.qty < inventoryItem.minStockLevel) {
        inventoryItem.status = "low"
      }
      
      hasChanges = true
    }
  })

  if (hasChanges) {
    localStorage.setItem('medical_inventory', JSON.stringify(currentInventory))
    window.dispatchEvent(new Event('inventory-updated'))
  }
}
