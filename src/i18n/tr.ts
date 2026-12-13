import {createHash} from 'node:crypto'

// Localizes data that lives in module constants, seed JSON, static HTML and JSON-LD.
// Keys are content hashes of the English source (same scheme as PolyglotOS extraction), so the data
// files stay the English source of truth and any string without an approved translation stays English.
type Translator = {(key: string): string; has: (key: string) => boolean}

const hash = (s: string) => 's' + createHash('sha1').update(s).digest('hex').slice(0, 8)
const esc = (s: string) =>
  s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function makeTr(t: Translator) {
  const str = (s: string): string => {
    const raw = s.trim()
    if (raw.length < 3) return s
    for (const k of [hash(raw), hash(raw.replace(/\s+/g, ' '))]) {
      if (t.has(k)) return t(k)
    }
    return s
  }
  function L<V>(v: V): V {
    if (typeof v === 'string') return str(v) as V
    if (Array.isArray(v)) return v.map((x) => L(x)) as V
    if (v && typeof v === 'object') {
      return Object.fromEntries(Object.entries(v as object).map(([k, x]) => [k, L(x)])) as V
    }
    return v
  }
  L.html = (src: string): string =>
    src.replace(/>([^<>]{8,}?)</g, (m, txt: string) => {
      const core = txt.trim()
      const out = str(core.replace(/\s+/g, ' '))
      if (out === core.replace(/\s+/g, ' ')) return m
      return '>' + txt.match(/^\s*/)![0] + esc(out) + txt.match(/\s*$/)![0] + '<'
    })
  return L
}
