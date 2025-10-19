import { type NextRequest, NextResponse } from "next/server"

// GET /api/campaigns - Fetch all campaigns
export async function GET(request: NextRequest) {
  try {
    // TODO: Connect to database to fetch campaigns
    const campaigns = [
      {
        id: "1",
        name: "Summer Tour 2024",
        creator: "Artist Name",
        description: "Join our summer tour rewards program",
        rewardType: "TOKEN",
        totalRewards: 10000,
        participants: 1250,
        image: "/vibrant-concert-stage.png",
      },
    ]
    return NextResponse.json(campaigns)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch campaigns" }, { status: 500 })
  }
}

// POST /api/campaigns - Create a new campaign
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // TODO: Validate and save campaign to database
    const newCampaign = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date(),
    }
    return NextResponse.json(newCampaign, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create campaign" }, { status: 500 })
  }
}
