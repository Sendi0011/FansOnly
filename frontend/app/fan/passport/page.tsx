"use client"

export default function PassportPage() {
  const passportData = {
    name: "Your Fan Passport",
    totalCampaigns: 12,
    totalRewards: 45,
    creatorsList: [
      { name: "Davido", campaigns: 3, rewards: 15 },
      { name: "Wizkid", campaigns: 2, rewards: 12 },
      { name: "Tiësto", campaigns: 1, rewards: 8 },
    ],
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Fan Passport</h1>
          <p className="text-foreground-muted">Your cross-fandom loyalty proof</p>
        </div>

        {/* Passport Card */}
        <div className="glass-effect rounded-2xl p-8 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">{passportData.name}</h2>
              <p className="text-foreground-muted">Dynamic NFT • Shareable • Always Updating</p>
            </div>
            <button className="btn-primary">Share Passport</button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 py-6 border-t border-b border-border">
            <div>
              <div className="text-foreground-muted text-sm mb-2">Total Campaigns</div>
              <div className="text-4xl font-bold text-accent">{passportData.totalCampaigns}</div>
            </div>
            <div>
              <div className="text-foreground-muted text-sm mb-2">Total Rewards Earned</div>
              <div className="text-4xl font-bold text-accent">{passportData.totalRewards}</div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Creator Breakdown</h3>
            <div className="space-y-3">
              {passportData.creatorsList.map((creator, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-surface/50 rounded-lg">
                  <div>
                    <div className="font-semibold">{creator.name}</div>
                    <div className="text-sm text-foreground-muted">
                      {creator.campaigns} campaigns • {creator.rewards} rewards
                    </div>
                  </div>
                  <div className="text-accent font-bold">{creator.rewards}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
