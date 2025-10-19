"use client"

import { CheckCircle2, Zap, Trophy, Gift } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Creators Launch Campaigns",
      description:
        "Celebrities and creators set up fan engagement campaigns with TOKEN, NFT, or SBT rewards. Campaigns can have duration limits and max redemption caps.",
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Fans Earn Rewards",
      description:
        "Fans join campaigns and earn rewards through engagement. Each interaction is tracked on their FanPassport, building their cross-fandom profile.",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Build Your FanScore",
      description:
        "Accumulate FanScore across campaigns and unlock tiers: Bronze → Silver → Gold → Diamond. Your tier reflects your loyalty and engagement.",
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "Redeem & Trade",
      description:
        "Redeem tokens for exclusive access passes, trade rewards on the marketplace, or hold soulbound badges as proof of your fandom.",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">How FansOnly Works</h2>
          <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
            A complete ecosystem connecting creators with their most loyal fans through rewards, engagement, and
            community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="glass-effect p-8 rounded-2xl border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  {step.icon}
                </div>
                <div className="flex-shrink-0 text-2xl font-bold text-foreground-muted/50">
                  {String(idx + 1).padStart(2, "0")}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-foreground-muted">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 glass-effect p-8 rounded-2xl border border-border">
          <h3 className="text-2xl font-bold mb-6">Key Features</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-sm font-semibold text-accent mb-2">CAMPAIGN MANAGEMENT</div>
              <ul className="space-y-2 text-sm text-foreground-muted">
                <li>✓ Set campaign duration & expiry</li>
                <li>✓ Cap max redemptions</li>
                <li>✓ Emergency pause feature</li>
                <li>✓ Multiple reward types</li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold text-accent mb-2">FAN ENGAGEMENT</div>
              <ul className="space-y-2 text-sm text-foreground-muted">
                <li>✓ Cross-campaign tracking</li>
                <li>✓ FanScore & tier system</li>
                <li>✓ Engagement rewards</li>
                <li>✓ Leaderboard rankings</li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold text-accent mb-2">REWARDS & TRADING</div>
              <ul className="space-y-2 text-sm text-foreground-muted">
                <li>✓ Token rewards</li>
                <li>✓ NFT access passes</li>
                <li>✓ Soulbound badges</li>
                <li>✓ Marketplace trading</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
