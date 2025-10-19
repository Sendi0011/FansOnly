"use client"

import type React from "react"
import { useState } from "react"

interface SellRewardModalProps {
  onClose: () => void
  onList: (listing: any) => void
}

export function SellRewardModal({ onClose, onList }: SellRewardModalProps) {
  const [formData, setFormData] = useState({
    reward: "",
    price: "",
    description: "",
  })

  const rewards = [
    { id: 1, name: "VIP Concert Pass", type: "NFT", creator: "Davido" },
    { id: 2, name: "Top Fan Badge", type: "SBT", creator: "Wizkid" },
    { id: 3, name: "$DAVI Tokens (100)", type: "TOKEN", creator: "Davido" },
    { id: 4, name: "Exclusive Merch", type: "NFT", creator: "Burna Boy" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedReward = rewards.find((r) => r.id === Number.parseInt(formData.reward))
    if (selectedReward) {
      onList({
        id: Date.now(),
        seller: "You",
        rewardName: selectedReward.name,
        creator: selectedReward.creator,
        type: selectedReward.type,
        price: formData.price + " ETH",
        priceUSD: "$" + (Number.parseFloat(formData.price) * 2500).toFixed(0),
        image: selectedReward.type === "NFT" ? "🎟️" : selectedReward.type === "SBT" ? "🏆" : "🪙",
        listed: "just now",
        views: 0,
      })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-effect rounded-2xl max-w-2xl w-full p-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Sell Your Reward</h2>
          <button onClick={onClose} className="text-foreground-muted hover:text-foreground text-2xl">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Select Reward</label>
            <select
              value={formData.reward}
              onChange={(e) => setFormData({ ...formData, reward: e.target.value })}
              className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary"
            >
              <option value="">Choose a reward to sell...</option>
              {rewards.map((reward) => (
                <option key={reward.id} value={reward.id}>
                  {reward.name} ({reward.type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Price (ETH)</label>
            <input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="e.g., 0.5"
              className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary"
            />
            {formData.price && (
              <div className="text-xs text-foreground-muted mt-2">
                ≈ ${(Number.parseFloat(formData.price) * 2500).toFixed(2)} USD
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Add details about your reward..."
              rows={3}
              className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary"
            />
          </div>

          <div className="glass-effect p-4 rounded-lg border border-border">
            <div className="text-sm text-foreground-muted mb-2">Listing Summary</div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Price:</span>
                <span className="font-semibold">{formData.price || "0"} ETH</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Fee (2%):</span>
                <span className="font-semibold">
                  {(Number.parseFloat(formData.price || "0") * 0.02).toFixed(4)} ETH
                </span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 mt-2">
                <span>You Receive:</span>
                <span className="font-semibold text-accent">
                  {(Number.parseFloat(formData.price || "0") * 0.98).toFixed(4)} ETH
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1">
              List for Sale
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
