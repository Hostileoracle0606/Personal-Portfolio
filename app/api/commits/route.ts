import { NextResponse } from 'next/server'
import { getRecentCommits, getContributionData } from '@/lib/github'

export async function GET() {
  try {
    const [commits, contributions] = await Promise.all([
      getRecentCommits(20),
      getContributionData(),
    ])
    return NextResponse.json({ commits, contributions })
  } catch (error) {
    console.error('GitHub API error:', error)
    return NextResponse.json({ error: 'Failed to fetch GitHub data' }, { status: 500 })
  }
}
