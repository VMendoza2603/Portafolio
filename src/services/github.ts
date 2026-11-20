"use server"

import type { GitHubRepo, GitHubRepoLang, GitHubUser } from "@/types/github"

const GITHUB_USERNAME = "VMendoza2603"
const GITHUB_API = "https://api.github.com"

// Sin token GitHub permite 60 peticiones/hora; con GITHUB_TOKEN sube a 5000.
// Configúralo en .env.local y en las variables de entorno de Vercel.
function githubHeaders(extra?: HeadersInit): HeadersInit {
  const token = process.env.GITHUB_TOKEN
  return {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  }
}

export async function fetchUser(): Promise<GitHubUser | null> {
  try {
    const res = await fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}`, {
      headers: githubHeaders(),
      next: { revalidate: 3600 },
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export async function fetchRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers: githubHeaders(), next: { revalidate: 3600 } }
    )
    if (!res.ok) return []
    const repos: GitHubRepo[] = await res.json()
    return repos.filter((repo) => !repo.fork && !repo.private)
  } catch {
    return []
  }
}

export async function fetchRepoLanguages(owner: string, repo: string): Promise<GitHubRepoLang> {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/languages`, {
      headers: githubHeaders(),
      next: { revalidate: 86400 },
    })
    if (!res.ok) return {}
    return res.json()
  } catch {
    return {}
  }
}

export async function fetchRepoReadme(owner: string, repo: string): Promise<string | null> {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${owner}/${repo}/readme`, {
      headers: githubHeaders({ Accept: "application/vnd.github.raw+json" }),
      next: { revalidate: 86400 },
    })
    if (!res.ok) return null
    return res.text()
  } catch {
    return null
  }
}
