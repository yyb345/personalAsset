import discoveryLoop from './discovery-loop.js'
import researchArticles from './research-articles.js'

export const ARTICLE_VARIANTS = [discoveryLoop, ...researchArticles]
export const articleEntries = ARTICLE_VARIANTS.flatMap(Object.entries)

export function articleForPath(path) {
  return articleEntries.find(([, article]) => article.path === path)?.[1]
}

export function articleAlternates(article) {
  return ARTICLE_VARIANTS.find(variants => Object.values(variants).includes(article))
}

export function articleRoutes(component) {
  return articleEntries.map(([, article]) => ({
    path: article.path, name: article.file, component,
    meta: { requiresAuth: false }
  }))
}

export function articleHead(article, origin) {
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const url = origin + article.path
  const variants = articleAlternates(article)
  const structured = {
    '@context': 'https://schema.org', '@type': 'Article', headline: article.title,
    description: article.description, inLanguage: article.lang,
    mainEntityOfPage: url, publisher: { '@type': 'Organization', name: 'X Learning' },
    isBasedOn: article.sources?.[0][1] || 'https://www.youtube.com/watch?v=ooGKNwJWdb8'
  }
  return `<title>${escape(article.title)}</title>
<meta name="description" content="${escape(article.description)}">
<link rel="canonical" href="${escape(url)}">
${[['en', variants['en-US'].path], ['zh-Hans', variants['zh-CN'].path], ['x-default', variants['en-US'].path]].map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${escape(origin + path)}">`).join('\n')}
<meta property="og:type" content="article">
<meta property="og:title" content="${escape(article.title)}">
<meta property="og:description" content="${escape(article.description)}">
<meta property="og:url" content="${escape(url)}">
<meta property="og:locale" content="${article.ogLocale}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${escape(article.title)}">
<meta name="twitter:description" content="${escape(article.description)}">
<script id="article-schema" type="application/ld+json">${JSON.stringify(structured).replaceAll('<', '\\u003c')}</script>`
}
export function applyArticleMetadata(article, doc = globalThis.document) {
  if (!doc) return
  const origin = new URL(doc.querySelector('link[rel="canonical"]')?.href || doc.location.origin).origin
  doc.querySelectorAll('title, meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], link[rel="alternate"][hreflang], script[type="application/ld+json"]').forEach(tag => tag.remove())
  doc.documentElement.lang = article.lang
  doc.head.insertAdjacentHTML('beforeend', articleHead(article, origin))
}
