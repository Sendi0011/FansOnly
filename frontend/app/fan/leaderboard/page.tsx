"use client"

import { LeaderboardTable } from "@/components/fan/leaderboard-table"

export default function LeaderboardPage() {
  const leaderboardData = [
    { rank: 1, name: "Alex Chen", fanscore: 9850, level: "Diamond", badges: 12 },
    { rank: 2, name: "Maria Santos", fanscore: 8920, level: "Gold", badges: 10 },
    { rank: 3, name: "James Wilson", fanscore: 8450, level: "Gold", badges: 9 },
    { rank: 4, name: "Priya Patel", fanscore: 7890, level: "Silver", badges: 7 },
    { rank: 5, name: "You", fanscore: 5420, level: "Silver", badges: 5 },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Leaderboard</h1>
          <p className="text-foreground-muted">See how you rank among all fans</p>
        </div>

        <LeaderboardTable data={leaderboardData} />
      </div>
    </div>
  )
}
