"use client"

import { RewardsTabs } from "@/components/fan/rewards-tabs"

export default function MyRewardsPage() {
  const rewards = {
    tokens: [
      { creator: "Davido", symbol: "$DAVI", amount: 250, value: "$125" },
      { creator: "Wizkid", symbol: "$WIZ", amount: 150, value: "$75" },
    ],
    nfts: [
      { creator: "Tiësto", name: "VIP Concert Pass", image: "🎟️" },
      { creator: "Burna Boy", name: "Exclusive Merch", image: "👕" },
    ],
    badges: [
      { creator: "Davido", name: "Top Fan", image: "🏆" },
      { creator: "Wizkid", name: "Loyal Supporter", image: "⭐" },
    ],
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">My Rewards</h1>
          <p className="text-foreground-muted">View and manage all your earned rewards</p>
        </div>

        <RewardsTabs rewards={rewards} />
      </div>
    </div>
  )
}
