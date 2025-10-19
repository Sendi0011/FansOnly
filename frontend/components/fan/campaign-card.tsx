"use client"

import { useState } from "react"
import { Clock, AlertCircle } from "lucide-react"

interface Campaign {
  id: number
  creator: string
  name: string
  description: string
  category: string
  rewardType: "TOKEN" | "NFT" | "SBT"
  rewardAmount: string
  fans: number
  image: string
  joined: boolean
  expiresAt?: Date // Added expiry date
  isPaused?: boolean // Added pause status
}

export function CampaignCard({
  campaign,
  onJoin,
}: {
  campaign: Campaign
  onJoin: (id: number) => void
}) {
  const [isJoining, setIsJoining] = useState(false)

  const handleJoin = async () => {
    setIsJoining(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    onJoin(campaign.id)
    setIsJoining(false)
  }

  const isExpired = campaign.expiresAt && new Date() > campaign.expiresAt
  const daysLeft = campaign.expiresAt
    ? Math.ceil((campaign.expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null

  return (
    <div className="glass-effect rounded-xl overflow-hidden card-hover group">
      <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl relative">
        {campaign.image}
        {isExpired && (
          <div className="absolute top-2 right-2 bg-red-500/90 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Expired
          </div>
        )}
        {campaign.isPaused && (
          <div className="absolute top-2 right-2 bg-yellow-500/90 text-white text-xs px-2 py-1 rounded-full">
            Paused
          </div>
        )}
      </div>

      <div className="p-6 space-y-4">
        <div>
          <div className="text-sm text-accent font-semibold mb-1">{campaign.creator}</div>
          <h3 className="text-lg font-bold">{campaign.name}</h3>
          <p className="text-sm text-foreground-muted mt-2">{campaign.description}</p>
        </div>

        <div className="flex gap-2">
          <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{campaign.rewardType}</span>
          <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">{campaign.category}</span>
        </div>

        {daysLeft !== null && !isExpired && (
          <div className="flex items-center gap-2 text-xs text-foreground-muted bg-surface/50 px-3 py-2 rounded-lg">
            <Clock className="w-3 h-3" />
            {daysLeft} days left
          </div>
        )}

        <div className="py-3 border-t border-border">
          <div className="text-sm text-foreground-muted mb-1">Reward</div>
          <div className="text-lg font-bold text-accent">{campaign.rewardAmount}</div>
        </div>

        <div className="text-xs text-foreground-muted">{campaign.fans} fans already joined</div>

        <button
          onClick={handleJoin}
          disabled={campaign.joined || isJoining || isExpired || campaign.isPaused}
          className={`w-full py-2 rounded-lg font-semibold transition-all ${
            campaign.joined
              ? "bg-success/20 text-success cursor-default"
              : isExpired || campaign.isPaused
                ? "bg-surface text-foreground-muted cursor-not-allowed"
                : "btn-primary"
          }`}
        >
          {campaign.joined
            ? "✓ Joined"
            : isExpired
              ? "Campaign Expired"
              : campaign.isPaused
                ? "Campaign Paused"
                : isJoining
                  ? "Joining..."
                  : "Join Campaign"}
        </button>
      </div>
    </div>
  )
}
