"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ConnectKitButton } from "connectkit"

export function FanNav() {
  const pathname = usePathname()

  const navItems = [
    { href: "/fan/explore", label: "Explore", icon: "🔍" },
    { href: "/fan/my-rewards", label: "My Rewards", icon: "🎁" },
    { href: "/fan/marketplace", label: "Marketplace", icon: "🛒" },
    { href: "/fan/leaderboard", label: "Leaderboard", icon: "🏆" },
    { href: "/fan/passport", label: "Passport", icon: "📱" },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/fan/explore" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">⚡</span>
            </div>
            <span className="font-bold text-lg">FansOnly</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  pathname === item.href ? "bg-primary text-white" : "text-foreground-muted hover:text-foreground"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          <ConnectKitButton />
        </div>
      </div>
    </nav>
  )
}
