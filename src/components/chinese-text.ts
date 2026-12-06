import { localeInfo } from "../lib/urls.ts"

const segmenters = new Map<string, Intl.Segmenter>()
/** Text without spaces, Han characters or Chinese punctuation. */
const latin = /^[^\s\p{Script=Han}、。，：；？！（）「」『』]+$/u

// ICU splits words such as 服务器 into 服务 + 器, so single Han characters join the Han word before them.
function pushHan(words: string[], singles: string) {
  const last = words.at(-1)
  if (last !== undefined && /\p{Script=Han}$/u.test(last)) words[words.length - 1] = last + singles
  else words.push(singles)
}

/**
 * Keeps Chinese words and their closing punctuation together without changing copied text.
 * Single Han characters with no Han word before them form one group (叢 + 集).
 */
export function chineseTextSegments(text: string, locale: string): string[] {
  if (localeInfo(locale).han === null || !/\p{Script=Han}/u.test(text)) return [text]
  let segmenter = segmenters.get(locale)
  if (!segmenter) {
    segmenter = new Intl.Segmenter(localeInfo(locale).han === "sc" ? "zh-CN" : "zh-TW", {
      granularity: "word",
    })
    segmenters.set(locale, segmenter)
  }

  const words: string[] = []
  let singleHan = ""
  for (const { segment, isWordLike } of segmenter.segment(text)) {
    if (isWordLike && /^\p{Script=Han}$/u.test(segment)) {
      singleHan += segment
      continue
    }
    // Single characters with no Han word before them start the next word (壞 + 一台), and a
    // negation stays with the word it negates (不 + 中断).
    const hanNext = /^\p{Script=Han}+$/u.test(segment)
    const hanBefore = /\p{Script=Han}$/u.test(words.at(-1) ?? "")
    const neg = !hanNext
      ? 0
      : !hanBefore
        ? singleHan.length
        : /[不沒没未]$/u.test(singleHan)
          ? 1
          : 0
    if (singleHan.length > neg) pushHan(words, singleHan.slice(0, singleHan.length - neg))
    const prefix = singleHan.slice(singleHan.length - neg)
    singleHan = ""
    if (prefix) {
      words.push(prefix + segment)
      continue
    }
    // A file name or version (.dmg, -setup.exe, v0.1.0) stays one word.
    const last = words.at(-1)
    if (last !== undefined && latin.test(last) && latin.test(segment)) {
      words[words.length - 1] = last + segment
    } else {
      words.push(segment)
    }
  }
  if (singleHan) pushHan(words, singleHan)

  // A Latin name such as Claude Code stays one group; HeadingText keeps its spaces from breaking.
  const joined: string[] = []
  for (const word of words) {
    const n = joined.length
    const name = joined[n - 2]
    if (
      name &&
      joined[n - 1] === " " &&
      name.split(" ").every((w) => latin.test(w)) &&
      latin.test(word)
    ) {
      joined.splice(n - 2, 2, `${name} ${word}`)
    } else if (
      // A number stays with its measure word and noun: 2,900 次密碼.
      /\d$/u.test(joined[n - 2] ?? "") &&
      joined[n - 1] === " " &&
      /^\p{Script=Han}/u.test(word)
    ) {
      joined.splice(n - 2, 2, `${joined[n - 2]} ${word}`)
    } else {
      joined.push(word)
    }
  }

  const groups: string[] = []
  let opening = ""
  for (const word of joined) {
    if (/^[\p{Ps}\p{Pi}「『“‘]+$/u.test(word)) {
      opening += word
    } else if (/^[\p{Pe}\p{Pf}、。，．：；？！…—,.;:!?%]+$/u.test(word) && groups.length) {
      groups[groups.length - 1] += opening + word
      opening = ""
    } else {
      groups.push(opening + word)
      opening = ""
    }
  }
  if (opening) groups.push(opening)
  return groups
}
