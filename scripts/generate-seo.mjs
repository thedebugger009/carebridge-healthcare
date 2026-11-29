import { existsSync, readFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { jobs } from '../src/data/jobs.js'
import { blogs } from '../src/data/blogs.js'

function readEnvSiteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL
  if (existsSync('.env')) {
    const match = readFileSync('.env', 'utf8').match(/^SITE_URL=(.+)$/m)
    if (match?.[1]) return match[1].trim().replace(/^["']|["']$/g, '')
  }
  return 'https://meditalplacement.com'
}

const siteUrl = readEnvSiteUrl().replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: today },
  { path: '/hospitals', priority: '0.9', changefreq: 'weekly', lastmod: today },
  { path: '/doctors', priority: '0.9', changefreq: 'weekly', lastmod: today },
  { path: '/jobs', priority: '0.9', changefreq: 'daily', lastmod: today },
  { path: '/hospital-lease-sale', priority: '0.9', changefreq: 'weekly', lastmod: today },
  { path: '/medical-equipment', priority: '0.9', changefreq: 'weekly', lastmod: today },
  { path: '/blog', priority: '0.9', changefreq: 'weekly', lastmod: today },
  { path: '/consultancy', priority: '0.8', changefreq: 'monthly', lastmod: today },
  { path: '/employers', priority: '0.8', changefreq: 'monthly', lastmod: today },
  { path: '/candidates', priority: '0.8', changefreq: 'monthly', lastmod: today },
  { path: '/about', priority: '0.7', changefreq: 'monthly', lastmod: today },
  { path: '/contact', priority: '0.8', changefreq: 'monthly', lastmod: today },
]

const jobRoutes = jobs.map((job) => ({
  path: `/jobs/${job.id}`,
  priority: '0.8',
  changefreq: 'weekly',
  lastmod: today,
}))

const blogRoutes = blogs.map((post) => ({
  path: `/blog/${post.slug}`,
  priority: '0.8',
  changefreq: 'monthly',
  lastmod: post.publishedAt || today,
}))

const allRoutes = [...staticRoutes, ...jobRoutes, ...blogRoutes]

await mkdir('public', { recursive: true })

await writeFile(
  'public/robots.txt',
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`
)

const urlEntries = allRoutes
  .map(
    (route) => `  <url>
    <loc>${siteUrl}${route.path}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')

await writeFile(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`
)

console.log(`Generated robots.txt and sitemap.xml (${allRoutes.length} URLs) for ${siteUrl}`)
