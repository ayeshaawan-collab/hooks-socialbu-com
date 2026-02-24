import fs from 'node:fs'
import path from 'node:path'

const repoRoot = path.resolve(process.cwd())
const sourcePath = path.resolve(repoRoot, '..', 'socialbu-500-hooks.md')
const outPath = path.resolve(repoRoot, 'src/data/hooks.json')

const PLATFORMS = ['linkedin', 'twitter', 'instagram', 'tiktok']
const GOALS = ['engagement', 'traffic', 'follows', 'dms']
const TYPES = ['curiosity', 'controversy', 'story', 'stat', 'question', 'listicle']

function pickPlatforms(hook) {
  const s = hook.toLowerCase()
  const platforms = new Set()
  // Heuristics: keep it multi-platform but lean to the "right" vibe
  if (s.includes('pov') || s.includes('reel') || s.includes('capcut') || s.includes('trending audio')) {
    platforms.add('tiktok')
    platforms.add('instagram')
  }
  if (s.includes('hot take') || s.includes('unpopular') || s.includes('stop ') || s.includes('cancelled')) {
    platforms.add('twitter')
    platforms.add('linkedin')
  }
  if (s.includes('client') || s.includes('agency') || s.includes('ceo')) {
    platforms.add('linkedin')
    platforms.add('instagram')
  }
  if (hook.includes('?')) {
    platforms.add('linkedin')
    platforms.add('twitter')
  }
  if (platforms.size === 0) platforms.add('linkedin')
  // Cap at 2 to keep filtering clean
  return [...platforms].slice(0, 2)
}

function classifyGoal(hook) {
  const s = hook.toLowerCase()
  if (s.includes('dm') || s.includes('message me') || s.includes('inbox')) return 'dms'
  if (s.includes('link') || s.includes('download') || s.includes('template') || s.includes('freebie')) return 'traffic'
  if (s.includes('follow') || s.includes('subscribe')) return 'follows'
  return 'engagement'
}

function classifyType(hook) {
  const s = hook.toLowerCase()
  if (hook.includes('?')) return 'question'
  if (/\b(unpopular opinion|hot take|controversial|stop doing)\b/.test(s)) return 'controversy'
  if (/\b\d+\b/.test(s) && /\b(tips|ways|mistakes|rules|steps|framework)\b/.test(s)) return 'listicle'
  if (/\b\d+(?:\.\d+)?x\b|\b\d+%\b|\b(stat|data)\b/.test(s)) return 'stat'
  if (/\b(last week|today|yesterday|i was|i just|i learned|i tested|pov:)\b/.test(s)) return 'story'
  return 'curiosity'
}

function normalizeHook(line) {
  return line
    .replace(/^\d+\.\s*/, '')
    .replace(/\*Best with:.*\*$/i, '')
    .trim()
}

const md = fs.readFileSync(sourcePath, 'utf8')
const lines = md.split(/\r?\n/)

const hooks = []
for (const line of lines) {
  if (!/^\d+\./.test(line.trim())) continue
  const hook = normalizeHook(line)
  if (!hook) continue

  hooks.push(hook)
}

// Build 240 hooks from the library (more than requested)
const selected = hooks.slice(0, 260)

const out = selected.map((text, idx) => {
  const platforms = pickPlatforms(text)
  const goal = classifyGoal(text)
  const hookType = classifyType(text)

  return {
    id: `hook_${String(idx + 1).padStart(4, '0')}`,
    text,
    platform: platforms,
    goal,
    hookType,
    source: 'SocialBu internal library'
  }
})

fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n')

console.log(`Wrote ${out.length} hooks to ${path.relative(repoRoot, outPath)}`)
