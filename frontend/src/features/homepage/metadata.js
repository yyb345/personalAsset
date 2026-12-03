export const HOME_VARIANTS = {
  'en-US': {
    path: '/', lang: 'en', hreflang: 'en', ogLocale: 'en_US', file: 'home.html',
    title: 'X Learning - Learn AI with videos, transcripts, and notes',
    description: 'Explore AI fundamentals, language models, agents, and practical applications with videos, searchable transcripts, and study notes.'
  },
  'zh-CN': {
    path: '/zh/', lang: 'zh-CN', hreflang: 'zh-Hans', ogLocale: 'zh_CN', file: 'home-zh.html',
    title: 'X Learning - 用视频、字幕和笔记学 AI',
    description: '通过视频、可搜索的字幕和学习笔记，探索人工智能基础、大模型、智能体与实际应用。'
  }
}

export function localeForHomePath(path) {
  if (path === '/zh' || path === '/zh/') return 'zh-CN'
  if (path === '/' || path === '/index.html') return 'en-US'
  return null
}

// Keep head metadata aligned when Vue changes language without a document reload.
export function applyHomeMetadata(locale, doc = globalThis.document) {
  if (!doc) return
  const variant = HOME_VARIANTS[locale]
  if (!variant) return
  const canonical = doc.querySelector('link[rel="canonical"]')
  const origin = new URL(canonical?.href || doc.location.origin).origin
  function meta(attribute, name, content) {
    let tag = doc.querySelector(`meta[${attribute}="${name}"]`)
    if (!tag) { tag = doc.createElement('meta'); tag.setAttribute(attribute, name); doc.head.appendChild(tag) }
    tag.setAttribute('content', content)
  }
  doc.documentElement.lang = variant.lang
  doc.title = variant.title
  meta('name', 'description', variant.description)
  for (const prefix of ['og', 'twitter']) {
    const attribute = prefix === 'og' ? 'property' : 'name'
    meta(attribute, `${prefix}:title`, variant.title)
    meta(attribute, `${prefix}:description`, variant.description)
  }
  meta('property', 'og:type', 'website')
  meta('property', 'og:url', origin + variant.path)
  meta('property', 'og:locale', variant.ogLocale)
  if (canonical) canonical.href = origin + variant.path
  else {
    const tag = doc.createElement('link'); tag.rel = 'canonical'; tag.href = origin + variant.path; doc.head.appendChild(tag)
  }
  doc.querySelectorAll('link[rel="alternate"][hreflang]').forEach(tag => tag.remove())
  for (const [language, path] of [['en', '/'], ['zh-Hans', '/zh/'], ['x-default', '/']]) {
    const tag = doc.createElement('link')
    tag.rel = 'alternate'; tag.hreflang = language; tag.href = origin + path; doc.head.appendChild(tag)
  }
}
