"use client"

import { useState } from "react"

interface Listing {
  id: number
  seller: string
  rewardName: string
  creator: string
  type: "TOKEN" | "NFT" | "SBT"
  price: string
  priceUSD: string
  image: string
  listed: string
  views: number
}

export function MarketplaceListings({ listings }: { listings: Listing[] }) {
  const [selectedListing, setSelectedListing] = useState<number | null>(null)

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {listings.map((listing) => (
        <div
          key={listing.id}
          className="glass-effect rounded-xl overflow-hidden card-hover group cursor-pointer"
          onClick={() => setSelectedListing(listing.id)}
        >
          <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl relative">
            {listing.image}
            <div className="absolute top-3 right-3 bg-black/50 backdrop-blur px-2 py-1 rounded text-xs text-foreground-muted">
              {listing.views} views
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <div className="text-xs text-accent font-semibold mb-1">by {listing.creator}</div>
              <h3 className="text-lg font-bold">{listing.rewardName}</h3>
              <p className="text-xs text-foreground-muted mt-1">Listed {listing.listed}</p>
            </div>

            <div className="flex gap-2">
              <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{listing.type}</span>
              <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Seller: {listing.seller}</span>
            </div>

            <div className="py-3 border-t border-border">
              <div className="text-sm text-foreground-muted mb-1">Price</div>
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-xl font-bold">{listing.price}</div>
                  <div className="text-xs text-foreground-muted">{listing.priceUSD}</div>
                </div>
              </div>
            </div>

            <button className="w-full btn-primary text-sm">Buy Now</button>
          </div>
        </div>
      ))}
    </div>
  )
}
