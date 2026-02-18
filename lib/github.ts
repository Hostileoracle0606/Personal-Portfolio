export interface Commit {
  sha: string
  message: string
  repo: string
  branch: string
  date: string
  url: string
}

const BASE = 'https://api.github.com'
const USERNAME = process.env.GITHUB_USERNAME || 'trinabgoswamy'

async function ghFetch(path: string) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github.v3+json',
    },
    next: { revalidate: 60 },
  })
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
  return res.json()
}

export async function getRecentCommits(limit = 20): Promise<Commit[]> {
  const repos = await ghFetch(`/users/${USERNAME}/repos?sort=pushed&per_page=10`)

  const commitPromises = repos.slice(0, 5).map(async (repo: {
    name: string
    default_branch: string
    html_url: string
  }) => {
    try {
      const commits = await ghFetch(
        `/repos/${USERNAME}/${repo.name}/commits?per_page=5&author=${USERNAME}`
      )
      return commits.map((c: {
        sha: string
        commit: { message: string; author: { date: string } }
        html_url: string
      }) => ({
        sha: c.sha.slice(0, 7),
        message: c.commit.message.split('\n')[0].slice(0, 80),
        repo: repo.name,
        branch: repo.default_branch,
        date: c.commit.author.date,
        url: c.html_url,
      }))
    } catch {
      return []
    }
  })

  const all = (await Promise.all(commitPromises)).flat() as Commit[]
  return all
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

export async function getContributionData(): Promise<number[]> {
  const query = `{
    user(login: "${USERNAME}") {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays {
              contributionCount
            }
          }
        }
      }
    }
  }`

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  })

  const json = await res.json()
  const weeks = json.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? []
  return weeks.flatMap((w: { contributionDays: { contributionCount: number }[] }) =>
    w.contributionDays.map((d) => d.contributionCount)
  )
}
