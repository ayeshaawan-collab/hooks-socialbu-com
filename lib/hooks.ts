import hooks from '~/src/data/hooks.json'

export type Platform = 'linkedin' | 'twitter' | 'instagram' | 'tiktok'
export type Goal = 'engagement' | 'traffic' | 'follows' | 'dms'
export type HookType =
  | 'curiosity'
  | 'contrarian'
  | 'mistake'
  | 'howto'
  | 'story'
  | 'authority'
  | 'fomo'
  | 'question'
  | 'listicle'
  | 'timebased'
  | 'beginner'
  | 'advanced'
  | 'mythbust'
  | 'painpoint'
  | 'opportunity'
  | 'salespage'
  | 'emailsubject'
  | 'shortvideo'
  | 'patterninterrupt'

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
  contrarian: 'Contrarian',
  mistake: 'Mistake / Warning',
  howto: 'How-To / Value',
  story: 'Story',
  authority: 'Authority / Proof',
  fomo: 'FOMO',
  question: 'Question',
  listicle: 'List Hooks',
  timebased: 'Time-Based',
  beginner: 'Beginner',
  advanced: 'Advanced / Insider',
  mythbust: 'Myth-Busting',
  painpoint: 'Pain-Point',
  opportunity: 'Opportunity / Growth',
  salespage: 'Sales Page',
  emailsubject: 'Email Subject',
  shortvideo: 'Short Video Openers',
  patterninterrupt: 'Pattern Interrupts'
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
