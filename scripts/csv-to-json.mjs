#!/usr/bin/env node
/**
 * Convert hooks.csv → hooks.json
 * Run: node scripts/csv-to-json.mjs
 *
 * CSV format:
 *   id,text,platform,goal,hookType
 *   hook_0001,"Some hook text","linkedin;twitter",engagement,curiosity
 *
 * Platform values separated by semicolons.
 */

import { readFileSync, writeFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const csvPath = resolve(__dirname, '../src/data/hooks.csv')
const jsonPath = resolve(__dirname, '../src/data/hooks.json')

const csv = readFileSync(csvPath, 'utf-8').trim()
const lines = []
let current = ''
let inQuotes = false

// Simple CSV parser that handles quoted fields with commas
for (const char of csv) {
  if (char === '"') {
    inQuotes = !inQuotes
    current += char
  } else if (char === '\n' && !inQuotes) {
    lines.push(current)
    current = ''
  } else {
    current += char
  }
}
if (current) lines.push(current)

const header = lines[0].split(',')
const hooks = []

for (let i = 1; i < lines.length; i++) {
  const line = lines[i]
  if (!line.trim()) continue

  // Parse CSV fields respecting quotes
  const fields = []
  let field = ''
  let q = false
  for (const ch of line) {
    if (ch === '"') {
      q = !q
    } else if (ch === ',' && !q) {
      fields.push(field)
      field = ''
    } else {
      field += ch
    }
  }
  fields.push(field)

  const [id, text, platform, goal, hookType] = fields
  hooks.push({
    id: id.trim(),
    text: text.trim(),
    platform: platform.trim().split(';').map(p => p.trim()).filter(Boolean),
    goal: goal.trim(),
    hookType: hookType.trim(),
    source: 'SocialBu internal library'
  })
}

writeFileSync(jsonPath, JSON.stringify(hooks, null, 2) + '\n')
console.log(`✅ Converted ${hooks.length} hooks from CSV → JSON`)
