"use client"

interface Campaign {
  id: number
  name: string
  type: "TOKEN" | "NFT" | "SBT"
  status: "active" | "paused" | "ended"
  fans: number
  distributed: number
  image: string
}

export function CampaignsList({ campaigns }: { campaigns: Campaign[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {campaigns.map((campaign) => (
        <div key={campaign.id} className="glass-effect rounded-xl overflow-hidden card-hover group">
          <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-5xl">
            {campaign.image}
          </div>
          <div className="p-6 space-y-4">
            <div>
              <h3 className="text-lg font-bold mb-1">{campaign.name}</h3>
              <div className="flex gap-2">
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{campaign.type}</span>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    campaign.status === "active" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                  }`}
                >
                  {campaign.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-t border-border">
              <div>
                <div className="text-foreground-muted text-xs mb-1">Fans Joined</div>
                <div className="text-xl font-bold">{campaign.fans}</div>
              </div>
              <div>
                <div className="text-foreground-muted text-xs mb-1">Distributed</div>
                <div className="text-xl font-bold">{campaign.distributed}</div>
              </div>
            </div>

            <button className="w-full btn-secondary text-sm">Manage Campaign</button>
          </div>
        </div>
      ))}
    </div>
  )
}
