"use client"

import type React from "react"

import { useAccount } from "wagmi"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { CreatorNav } from "@/components/creator/nav"
import { SharedFooter } from "@/components/shared-footer"

export default function CreatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isConnected } = useAccount()
  const router = useRouter()

  useEffect(() => {
    if (!isConnected) {
      router.push("/")
    }
  }, [isConnected, router])

  if (!isConnected) {
    return null
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <CreatorNav />
      <main className="pt-20 flex-1">{children}</main>
      <SharedFooter />
    </div>
  )
}
