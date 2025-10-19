export function CreatorStats() {
  const stats = [
    { label: "Total Fans", value: "2,450", change: "+12%" },
    { label: "Active Campaigns", value: "5", change: "+2" },
    { label: "Tokens Distributed", value: "45,230", change: "+8,450" },
    { label: "Platform Revenue", value: "$12,340", change: "+$2,100" },
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="glass-effect p-6 rounded-xl">
          <div className="text-foreground-muted text-sm mb-2">{stat.label}</div>
          <div className="flex justify-between items-end">
            <div className="text-3xl font-bold">{stat.value}</div>
            <div className="text-accent text-sm font-semibold">{stat.change}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
