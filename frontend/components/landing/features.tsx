export function LandingFeatures() {
  const features = [
    {
      icon: "🪙",
      title: "Token Rewards",
      description: "Earn loyalty tokens from your favorite creators and use them for exclusive perks.",
    },
    {
      icon: "🎟️",
      title: "NFT Access Passes",
      description: "Unlock VIP experiences and collectible passes through verified engagement.",
    },
    {
      icon: "🏆",
      title: "Soulbound Badges",
      description: "Earn non-transferable achievement badges that prove your fan status.",
    },
    {
      icon: "📊",
      title: "Creator Analytics",
      description: "Track fan engagement, distribution metrics, and campaign performance in real-time.",
    },
    {
      icon: "🔗",
      title: "Social Verification",
      description: "Connect Spotify, YouTube, and Twitter to verify your engagement automatically.",
    },
    {
      icon: "🌍",
      title: "Cross-Fandom Passport",
      description: "Build your fan passport across multiple creators and showcase your loyalty.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-foreground-muted">Everything you need to build fan loyalty</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-effect p-6 rounded-xl card-hover group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-foreground-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
