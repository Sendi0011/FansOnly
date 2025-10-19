import { type NextRequest, NextResponse } from "next/server"

// GET /api/leaderboard - Fetch leaderboard rankings
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get("limit") || "100"
    const offset = searchParams.get("offset") || "0"

    // TODO: Connect to database to fetch leaderboard data
    const leaderboard = [
      {
        rank: 1,
        address: "0x1234...5678",
        username: "TopFan",
        fanScore: 5000,
        level: "Platinum",
        totalRewards: 2500,
      },
    ]
    return NextResponse.json(leaderboard)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch leaderboard" }, { status: 500 })
  }
}
