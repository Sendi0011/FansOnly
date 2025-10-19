"use client"

import { useState } from "react"
import { FanScoreBadge } from "./fan-score-badge"

export function RewardsTabs({ rewards, fanScore }: any) {
  const [activeTab, setActiveTab] = useState("tokens")

  const tabs = [
    { id: "tokens", label: "Tokens", icon: "🪙", count: rewards.tokens.length },
    { id: "nfts", label: "NFTs", icon: "🎟️", count: rewards.nfts.length },
    { id: "badges", label: "Badges", icon: "🏆", count: rewards.badges.length },
  ]

  return (
    <div className="space-y-6">
      {fanScore && <FanScoreBadge score={fanScore.score} tier={fanScore.tier} />}

      <div className="flex gap-2 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-semibold transition-colors border-b-2 ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-foreground-muted hover:text-foreground"
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeTab === "tokens" &&
          rewards.tokens.map((token: any, idx: number) => (
            <div key={idx} className="glass-effect p-6 rounded-xl">
              <div className="text-foreground-muted text-sm mb-2">{token.creator}</div>
              <div className="flex justify-between items-end mb-4">
                <div>
                  <div className="text-3xl font-bold">{token.amount}</div>
                  <div className="text-accent font-semibold">{token.symbol}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-foreground-muted">Value</div>
                  <div className="text-lg font-bold">{token.value}</div>
                </div>
              </div>
              <button className="w-full btn-secondary text-sm">Redeem</button>
            </div>
          ))}

        {activeTab === "nfts" &&
          rewards.nfts.map((nft: any, idx: number) => (
            <div key={idx} className="glass-effect rounded-xl overflow-hidden card-hover">
              <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-5xl">
                {nft.image}
              </div>
              <div className="p-6">
                <div className="text-foreground-muted text-sm mb-2">{nft.creator}</div>
                <h3 className="text-lg font-bold mb-4">{nft.name}</h3>
                <button className="w-full btn-secondary text-sm">View Details</button>
              </div>
            </div>
          ))}

        {activeTab === "badges" &&
          rewards.badges.map((badge: any, idx: number) => (
            <div key={idx} className="glass-effect p-6 rounded-xl text-center">
              <div className="text-5xl mb-4">{badge.image}</div>
              <div className="text-foreground-muted text-sm mb-2">{badge.creator}</div>
              <h3 className="text-lg font-bold">{badge.name}</h3>
              <p className="text-xs text-foreground-muted mt-2">Soulbound Badge</p>
            </div>
          ))}
      </div>
    </div>
  )
}
