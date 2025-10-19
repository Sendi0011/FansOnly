"use client"

import { useAccount } from "wagmi"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export function LandingCTA() {
  const { isConnected } = useAccount()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="glass-effect rounded-2xl p-12 text-center space-y-6">
          <h2 className="text-4xl font-bold">Ready to Get Started?</h2>
          <p className="text-xl text-foreground-muted">
            Join thousands of fans and creators building real loyalty on the blockchain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => router.push(isConnected ? "/fan/explore" : "/")}
              disabled={!mounted}
              className="btn-primary"
            >
              Explore Campaigns
            </button>
            <button
              onClick={() => router.push(isConnected ? "/creator/dashboard" : "/")}
              disabled={!mounted}
              className="btn-secondary"
            >
              Create Campaign
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
