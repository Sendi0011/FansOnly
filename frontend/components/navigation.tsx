"use client"

import Link from "next/link"
import { ConnectKitButton } from "connectkit"
import { useAccount } from "wagmi"
import { useRouter } from "next/navigation"

export function Navigation() {
  const { isConnected } = useAccount()
  const router = useRouter()

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">⚡</span>
            </div>
            <span className="font-bold text-lg text-foreground">FansOnly</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-foreground-muted hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-foreground-muted hover:text-foreground transition-colors">
              How It Works
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <ConnectKitButton />
          </div>
        </div>
      </div>
    </nav>
  )
}
