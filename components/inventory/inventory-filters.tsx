"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const filters = [
  { value: "all", label: "All" },
  { value: "expiring", label: "Expiring Soon" },
  { value: "low", label: "Low Stock" },
  { value: "slow", label: "Slow Moving" },
  { value: "out", label: "Out of Stock" },
]

interface InventoryFiltersProps {
  filter: string
  setFilter: (filter: string) => void
  search: string
  setSearch: (search: string) => void
}

export function InventoryFilters({
  filter,
  setFilter,
  search,
  setSearch,
}: InventoryFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 flex-1">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search medicine by name, batch, or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-lg transition-colors",
              filter === f.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}
