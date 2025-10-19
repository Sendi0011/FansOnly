"use client"

export function MarketplaceFilters({
  selectedType,
  onTypeChange,
  sortBy,
  onSortChange,
}: {
  selectedType: string
  onTypeChange: (type: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
}) {
  const types = ["all", "TOKEN", "NFT", "SBT"]
  const sortOptions = [
    { value: "newest", label: "Newest" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
  ]

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold mb-3">Reward Type</label>
        <div className="flex gap-2 flex-wrap">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => onTypeChange(type)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedType === type
                  ? "bg-primary text-white"
                  : "glass-effect text-foreground-muted hover:text-foreground"
              }`}
            >
              {type === "all" ? "All Types" : type}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-3">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full md:w-48 bg-surface border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
