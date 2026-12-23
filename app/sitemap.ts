import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://rangkaiweb.com'
  const pages: [string, number][] = [
    ['', 1],
    ['/jasa-pembuatan-website', 0.9],
    ['/undangan-digital', 0.9],
    ['/jasa-desain-logo', 0.9],
    ['/tema-undangan', 0.7],
    ['/portfolio/rental-mobil', 0.5],
  ]

  return pages.map(([path, priority]) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority,
  }))
}
