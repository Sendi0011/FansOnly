"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { CreatorStats } from "@/components/creator/stats"
import { CreateCampaignModal } from "@/components/creator/create-campaign-modal"
import { CampaignsList } from "@/components/creator/campaigns-list"

export default function CreatorDashboard() {
  const { address } = useAccount()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: "Summer Vibes Campaign",
      type: "TOKEN",
      status: "active",
      fans: 234,
      distributed: 1200,
      image: "🎵",
    },
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">Creator Dashboard</h1>
            <p className="text-foreground-muted">Welcome back! Manage your fan campaigns and rewards.</p>
          </div>
          <button onClick={() => setShowCreateModal(true)} className="btn-primary">
            + Create Campaign
          </button>
        </div>

        {/* Stats */}
        <CreatorStats />

        {/* Campaigns */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Campaigns</h2>
          <CampaignsList campaigns={campaigns} />
        </div>
      </div>

      {showCreateModal && (
        <CreateCampaignModal
          onClose={() => setShowCreateModal(false)}
          onCreate={(campaign) => {
            setCampaigns([...campaigns, campaign])
            setShowCreateModal(false)
          }}
        />
      )}
    </div>
  )
}
