import { useState, useEffect } from 'react'

interface GitHubReleaseAsset {
  name: string
  browser_download_url: string
  size: number
}

interface GitHubReleaseResponse {
  tag_name?: string
  published_at?: string
  html_url?: string
  assets?: GitHubReleaseAsset[]
}

export interface ReleaseInfo {
  tagName: string
  downloadUrl: string
  releaseUrl: string
  fileSizeMb: string | null
  loading: boolean
}

export function useGitHubRelease(
  repo: string,
  fallbackDownloadUrl: string,
  fallbackReleaseUrl: string,
  defaultVersion: string
): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>({
    tagName: defaultVersion,
    downloadUrl: fallbackDownloadUrl,
    releaseUrl: fallbackReleaseUrl,
    fileSizeMb: null,
    loading: true,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function fetchLatestRelease() {
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
          signal: controller.signal,
          headers: {
            Accept: 'application/vnd.github+json',
          },
        })
        if (!res.ok) {
          throw new Error(`GitHub API ${res.status}`)
        }
        const data: GitHubReleaseResponse = await res.json()
        const apkAsset = data.assets?.find((asset) =>
          asset.name.toLowerCase().endsWith('.apk')
        )

        setRelease({
          tagName: data.tag_name || defaultVersion,
          downloadUrl: apkAsset?.browser_download_url || fallbackDownloadUrl,
          releaseUrl: data.html_url || fallbackReleaseUrl,
          fileSizeMb: apkAsset ? `${(apkAsset.size / (1024 * 1024)).toFixed(1)} MB` : null,
          loading: false,
        })
      } catch {
        if (!controller.signal.aborted) {
          setRelease((prev) => ({ ...prev, loading: false }))
        }
      }
    }

    fetchLatestRelease()
    return () => controller.abort()
  }, [repo, fallbackDownloadUrl, fallbackReleaseUrl, defaultVersion])

  return release
}
