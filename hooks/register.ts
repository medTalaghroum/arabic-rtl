import type { Register } from 'claude-code'

// Arabic-script letters (Arabic, Supplement, Extended-A, Presentation Forms A/B).
const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
// U+200F RIGHT-TO-LEFT MARK makes the line's first strong letter right-to-left,
// U+2067 RIGHT-TO-LEFT ISOLATE ... U+2069 POP DIRECTIONAL ISOLATE keeps the
// words in right-to-left order even where the line's base direction is fixed.
const RLM = '\u200F'
const RLI = '\u2067'
const PDI = '\u2069'

// Markdown that must stay at the very start of a line to keep its meaning.
const LEAD = /^(\s*(?:>\s*)*(?:#{1,6}\s+|[-*+]\s+(?:\[[ xX]\]\s+)?|\d+[.)]\s+)?)(.*)$/

function markLine(line: string): string {
  if (!ARABIC.test(line) || line.includes(RLM)) return line
  if (/^\s*\|/.test(line)) {
    // Table row: mark each cell that holds Arabic.
    return line
      .split('|')
      .map(cell => (ARABIC.test(cell) ? ` ${RLM}${RLI}${cell.trim()}${PDI} ` : cell))
      .join('|')
  }
  const m = LEAD.exec(line)
  if (m === null) return line
  const [, lead, rest] = m
  const tail = /\s+$/.exec(rest)?.[0] ?? '' // keep a trailing hard break outside
  const body = rest.slice(0, rest.length - tail.length)
  if (body === '') return line
  return `${lead}${RLM}${RLI}${body}${PDI}${tail}`
}

export function markArabic(text: string): string {
  if (!ARABIC.test(text)) return text
  let inFence = false
  return text
    .split('\n')
    .map(line => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence
        return line
      }
      return inFence ? line : markLine(line)
    })
    .join('\n')
}

export const register: Register = on => {
  on('ui.render', { component: 'AssistantMessage' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'vscode') return next(e)
    const text = markArabic(e.props.text)
    return text === e.props.text ? next(e) : next({ ...e, props: { ...e.props, text } })
  })

  on('ui.render', { component: 'UserMessage' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'vscode') return next(e)
    const text = markArabic(e.props.text)
    return text === e.props.text ? next(e) : next({ ...e, props: { ...e.props, text } })
  })
}
