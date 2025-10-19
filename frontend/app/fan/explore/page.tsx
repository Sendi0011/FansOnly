"use client"

import { useState } from "react"
import { CampaignCard } from "@/components/fan/campaign-card"
import { CampaignFilters } from "@/components/fan/campaign-filters"

export default function FanExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      creator: "Davido",
      name: "Stream & Earn",
      description: "Stream 5 songs to earn $DAVI tokens",
      category: "Music",
      rewardType: "TOKEN",
      rewardAmount: "5 $DAVI",
      fans: 234,
      image: "🎵",
      joined: false,
    },
    {
      id: 2,
      creator: "Wizkid",
      name: "VIP Concert Pass",
      description: "Engage with content to unlock VIP access",
      category: "Music",
      rewardType: "NFT",
      rewardAmount: "VIP Pass",
      fans: 156,
      image: "🎤",
      joined: false,
    },
    {
      id: 3,
      creator: "Tiësto",
      name: "Fan Badge Collection",
      description: "Collect exclusive soulbound badges",
      category: "Music",
      rewardType: "SBT",
      rewardAmount: "Badge",
      fans: 89,
      image: "🏆",
      joined: false,
    },
  ])

  const filteredCampaigns =
    selectedCategory === "all" ? campaigns : campaigns.filter((c) => c.category === selectedCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Explore Campaigns</h1>
          <p className="text-foreground-muted">Discover amazing campaigns and start earning rewards</p>
        </div>

        {/* Filters */}
        <CampaignFilters selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

        {/* Campaigns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCampaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              onJoin={(id) => {
                setCampaigns(campaigns.map((c) => (c.id === id ? { ...c, joined: true } : c)))
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
