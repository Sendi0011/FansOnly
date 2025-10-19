export function LeaderboardTable({ data }: any) {
  const levelColors: Record<string, string> = {
    Diamond: "text-blue-400",
    Gold: "text-yellow-400",
    Silver: "text-gray-400",
    Bronze: "text-orange-400",
  }

  return (
    <div className="glass-effect rounded-xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground-muted">Rank</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground-muted">Name</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground-muted">FanScore</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground-muted">Level</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground-muted">Badges</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row: any, idx: number) => (
            <tr
              key={idx}
              className={`border-b border-border transition-colors ${
                row.name === "You" ? "bg-primary/10" : "hover:bg-surface/50"
              }`}
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-sm">
                    {row.rank}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 font-semibold">{row.name}</td>
              <td className="px-6 py-4 text-accent font-bold">{row.fanscore.toLocaleString()}</td>
              <td className={`px-6 py-4 font-semibold ${levelColors[row.level]}`}>{row.level}</td>
              <td className="px-6 py-4">{row.badges}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
