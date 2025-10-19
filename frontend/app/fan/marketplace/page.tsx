"use client"

import { useState } from "react"
import { MarketplaceFilters } from "@/components/fan/marketplace-filters"
import { MarketplaceListings } from "@/components/fan/marketplace-listings"
import { SellRewardModal } from "@/components/fan/sell-reward-modal"

export default function MarketplacePage() {
  const [showSellModal, setShowSellModal] = useState(false)
  const [selectedType, setSelectedType] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const [listings, setListings] = useState([
    {
      id: 1,
      seller: "Alex Chen",
      rewardName: "VIP Concert Pass",
      creator: "Davido",
      type: "NFT",
      price: "0.5 ETH",
      priceUSD: "$1,250",
      image: "🎟️",
      listed: "2 hours ago",
      views: 234,
    },
    {
      id: 2,
      seller: "Maria Santos",
      rewardName: "Top Fan Badge",
      creator: "Wizkid",
      type: "SBT",
      price: "0.2 ETH",
      priceUSD: "$500",
      image: "🏆",
      listed: "5 hours ago",
      views: 156,
    },
    {
      id: 3,
      seller: "James Wilson",
      rewardName: "$DAVI Tokens (100)",
      creator: "Davido",
      type: "TOKEN",
      price: "0.1 ETH",
      priceUSD: "$250",
      image: "🪙",
      listed: "1 day ago",
      views: 89,
    },
    {
      id: 4,
      seller: "Priya Patel",
      rewardName: "Exclusive Merch",
      creator: "Burna Boy",
      type: "NFT",
      price: "0.3 ETH",
      priceUSD: "$750",
      image: "👕",
      listed: "2 days ago",
      views: 412,
    },
  ])

  const filteredListings = selectedType === "all" ? listings : listings.filter((l) => l.type === selectedType)

  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === "price-low") return Number.parseFloat(a.price) - Number.parseFloat(b.price)
    if (sortBy === "price-high") return Number.parseFloat(b.price) - Number.parseFloat(a.price)
    return 0
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">Reward Marketplace</h1>
            <p className="text-foreground-muted">Buy and sell rewards from other fans</p>
          </div>
          <button onClick={() => setShowSellModal(true)} className="btn-primary">
            + Sell Reward
          </button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="glass-effect p-4 rounded-lg">
            <div className="text-foreground-muted text-sm mb-1">Active Listings</div>
            <div className="text-3xl font-bold text-accent">{listings.length}</div>
          </div>
          <div className="glass-effect p-4 rounded-lg">
            <div className="text-foreground-muted text-sm mb-1">Total Volume</div>
            <div className="text-3xl font-bold text-accent">2.1 ETH</div>
          </div>
          <div className="glass-effect p-4 rounded-lg">
            <div className="text-foreground-muted text-sm mb-1">Floor Price</div>
            <div className="text-3xl font-bold text-accent">0.1 ETH</div>
          </div>
          <div className="glass-effect p-4 rounded-lg">
            <div className="text-foreground-muted text-sm mb-1">24h Volume</div>
            <div className="text-3xl font-bold text-accent">0.8 ETH</div>
          </div>
        </div>

        {/* Filters */}
        <MarketplaceFilters
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Listings */}
        <MarketplaceListings listings={sortedListings} />
      </div>

      {showSellModal && (
        <SellRewardModal
          onClose={() => setShowSellModal(false)}
          onList={(listing) => {
            setListings([listing, ...listings])
            setShowSellModal(false)
          }}
        />
      )}
    </div>
  )
}
