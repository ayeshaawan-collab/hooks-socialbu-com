import hooks from '~/src/data/hooks.json'

export type Platform = 'linkedin' | 'twitter' | 'instagram' | 'tiktok'
export type Goal = 'engagement' | 'traffic' | 'follows' | 'dms'
export type HookType = 'curiosity' | 'controversy' | 'story' | 'stat' | 'question' | 'listicle'

export type Hook = {
  id: string
  text: string
  platform: Platform[]
  goal: Goal
  hookType: HookType
  source?: string
}

export const ALL_HOOKS = hooks as Hook[]

export const PLATFORM_LABELS: Record<Platform, string> = {
  linkedin: 'LinkedIn',
  twitter: 'X / Twitter',
  instagram: 'Instagram',
  tiktok: 'TikTok'
}

export const GOAL_LABELS: Record<Goal, string> = {
  engagement: 'Engagement',
  traffic: 'Traffic',
  follows: 'Follows',
  dms: 'DMs'
}

export const TYPE_LABELS: Record<HookType, string> = {
  curiosity: 'Curiosity',
  controversy: 'Controversy',
  story: 'Story',
  stat: 'Stat',
  question: 'Question',
  listicle: 'Listicle'
}

export function filterHooks({
  platform,
  goal,
  hookType,
  q
}: {
  platform?: Platform
  goal?: Goal
  hookType?: HookType
  q?: string
}) {
  const query = (q || '').trim().toLowerCase()

  return ALL_HOOKS.filter((h) => {
    if (platform && !h.platform.includes(platform)) return false
    if (goal && h.goal !== goal) return false
    if (hookType && h.hookType !== hookType) return false
    if (query && !h.text.toLowerCase().includes(query)) return false
    return true
  })
}
