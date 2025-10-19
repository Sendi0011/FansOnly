"use client"
import { useAccount } from "wagmi"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export function LandingHero() {
  const { isConnected } = useAccount()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleGetStarted = (role: "creator" | "fan") => {
    if (isConnected) {
      router.push(role === "creator" ? "/creator/dashboard" : "/fan/explore")
    }
  }

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight">
                Turn Fan <span className="gradient-text">Loyalty</span> Into Real Rewards
              </h1>
              <p className="text-xl text-foreground-muted leading-relaxed">
                Connect with your favorite creators, earn verified rewards, and unlock exclusive experiences through
                blockchain-powered loyalty.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => handleGetStarted("fan")} disabled={!mounted} className="btn-primary text-center">
                I'm a Fan
              </button>
              <button
                onClick={() => handleGetStarted("creator")}
                disabled={!mounted}
                className="btn-secondary text-center"
              >
                I'm a Creator
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-accent">10K+</div>
                <div className="text-sm text-foreground-muted">Active Fans</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">50+</div>
                <div className="text-sm text-foreground-muted">Campaigns</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">$2M+</div>
                <div className="text-sm text-foreground-muted">Rewards Distributed</div>
              </div>
            </div>
          </div>

          {/* Right side - Visual */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
            <div className="relative glass-effect rounded-2xl p-8 h-full flex flex-col justify-center items-center">
              <div className="text-center space-y-4">
                <div className="inline-block p-4 bg-primary/20 rounded-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                    <span className="text-3xl">🎵</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold">Verified Engagement</h3>
                <p className="text-foreground-muted">Stream, engage, and earn rewards instantly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
