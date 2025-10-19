import { LandingHero } from "@/components/landing/hero"
import { LandingFeatures } from "@/components/landing/features"
import { LandingCTA } from "@/components/landing/cta"
import { Navigation } from "@/components/navigation"
import { LandingFooter } from "@/components/landing/footer"
import { HowItWorks } from "@/components/landing/how-it-works"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <LandingHero />
      <LandingFeatures />
      <HowItWorks />
      <LandingCTA />
      <LandingFooter />
    </main>
  )
}
