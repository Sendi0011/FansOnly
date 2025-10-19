"use client"

interface FanScoreBadgeProps {
  score: number
  tier: "Bronze" | "Silver" | "Gold" | "Diamond"
}

export function FanScoreBadge({ score, tier }: FanScoreBadgeProps) {
  const tierColors = {
    Bronze: "from-amber-600 to-amber-700",
    Silver: "from-slate-400 to-slate-500",
    Gold: "from-yellow-400 to-yellow-500",
    Diamond: "from-cyan-400 to-blue-500",
  }

  const tierIcons = {
    Bronze: "🥉",
    Silver: "🥈",
    Gold: "🥇",
    Diamond: "💎",
  }

  return (
    <div
      className={`glass-effect rounded-xl p-6 bg-gradient-to-br ${tierColors[tier]} bg-opacity-10 border border-border`}
    >
      <div className="flex items-center gap-4">
        <div className="text-4xl">{tierIcons[tier]}</div>
        <div>
          <div className="text-sm text-foreground-muted">FanScore Tier</div>
          <div className="text-2xl font-bold">{tier}</div>
          <div className="text-sm text-foreground-muted mt-1">{score} points</div>
        </div>
      </div>
    </div>
  )
}
