import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { blogs } from '../data/blogs'
import { jobs } from '../data/jobs'

const pages = {
  '/': {
    title: 'Medital Placement | Doctor Recruitment, Hospital Hiring & Consultancy',
    description:
      'Medital Placement connects specialist doctors, nursing leaders and hospitals across India with trusted recruitment, hospital lease & sale advisory, and medical equipment sourcing.',
    keywords:
      'Medital Placement, doctor recruitment India, hospital hiring, medical jobs India, hospital consultancy',
  },
  '/doctors': {
    title: 'Doctor Jobs & Specialist Opportunities | Medital Placement',
    description:
      'Explore consultant, super-specialist and clinical doctor opportunities across India with confidential advisory from Medital Placement.',
    keywords: 'doctor jobs India, consultant cardiologist jobs, specialist doctor placement',
  },
  '/jobs': {
    title: 'Healthcare Jobs Across India | Medital Placement',
    description:
      'Search healthcare jobs by specialty, city, experience and engagement type across hospitals and diagnostic centres in India.',
    keywords: 'healthcare jobs India, hospital jobs, nursing superintendent jobs, radiology jobs',
  },
  '/hospitals': {
    title: 'Hospital Recruitment & Clinical Hiring | Medital Placement',
    description:
      'Partner with Medital Placement to hire specialist doctors, nursing superintendents, RMOs and hospital operations leaders across India.',
    keywords: 'hire doctors for hospital, hospital staffing India, clinical recruitment partner',
  },
  '/hospital-lease-sale': {
    title: 'Hospital Lease & Sale Advisory | Medital Placement',
    description:
      'Confidential hospital lease, acquisition and healthcare property advisory for hospital owners, operators and investors in India.',
    keywords: 'hospital for lease India, hospital for sale, healthcare property advisory',
  },
  '/medical-equipment': {
    title: 'Medical Equipment Buying & Selling | Medital Placement',
    description:
      'Source or divest imaging, ICU, modular OT and diagnostic medical equipment through a structured Medital Placement enquiry.',
    keywords: 'medical equipment India, buy sell hospital equipment, ICU ventilator CT MRI',
  },
  '/blog': {
    title: 'Healthcare Recruitment & Hospital Operations Blog | Medital Placement',
    description:
      'Practical guides on doctor recruitment, hospital lease vs acquisition, NABH-ready nursing leadership, and medical equipment planning.',
    keywords: 'healthcare recruitment blog, hospital consultancy insights, doctor career advice India',
  },
  '/contact': {
    title: 'Contact Medital Placement | Direct Healthcare Enquiry Desk',
    description:
      'Contact Medital Placement for doctor placements, hospital hiring mandates, confidential hospital lease/sale discussions and equipment enquiries.',
    keywords: 'contact Medital Placement, healthcare recruitment enquiry, Jagvijay, Sahil Ahmad',
  },
  '/about': {
    title: 'About Medital Placement | Healthcare Recruitment & Consultancy',
    description:
      'Learn about Medital Placement’s clinician-first approach to doctor recruitment, hospital hiring and practical healthcare consultancy across India.',
    keywords: 'about Medital Placement, healthcare recruitment agency India',
  },
  '/candidates': {
    title: 'For Doctors & Healthcare Candidates | Medital Placement',
    description:
      'Confidential career advisory for doctors, specialists, nursing leaders and healthcare administrators seeking their next hospital role.',
    keywords: 'doctor career advisory, healthcare candidates India, medical placement support',
  },
  '/employers': {
    title: 'For Healthcare Employers & Promoters | Medital Placement',
    description:
      'Recruit dependable clinical, nursing, operational and hospital leadership talent with Medital Placement.',
    keywords: 'healthcare employers India, hospital talent acquisition, doctor headhunting',
  },
  '/consultancy': {
    title: 'Hospital Consultancy & Expansion Advisory | Medital Placement',
    description:
      'Practical hospital consultancy covering clinical department staffing, NABH readiness, hospital lease/sale and equipment planning.',
    keywords: 'hospital consultancy India, healthcare operations advisory, hospital commissioning',
  },
}

function setMeta(selector, key, name, value) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(key, name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', value)
}

function setCanonical(url) {
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', url)
}

function setJsonLd(data) {
  let script = document.getElementById('medital-jsonld')
  if (!script) {
    script = document.createElement('script')
    script.id = 'medital-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const origin = window.location.origin
    const url = `${origin}${pathname === '/' ? '/' : pathname}`
    const logoUrl = `${origin}/medital-placement-logo.jpeg`

    const organizationSchema = {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'Medital Placement',
      url: origin,
      logo: logoUrl,
      email: 'meditalplacement@gmail.com',
      telephone: '+91-91666-60755',
      areaServed: 'IN',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-91666-60755',
          contactType: 'Recruitment & Advisory (Jagvijay)',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+91-84235-22325',
          contactType: 'Hospital & Asset Advisory (Sahil Ahmad)',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      ],
    }

    let meta = pages[pathname]
    let ogType = 'website'
    let ogImage = logoUrl
    let isNotFound = false
    const graph = [organizationSchema]

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '')
      const post = blogs.find((b) => b.slug === slug)
      if (post) {
        meta = {
          title: `${post.title} | Medital Placement Blog`,
          description: post.excerpt,
          keywords: post.keywords.join(', '),
        }
        ogType = 'article'
        ogImage = post.image
        graph.push({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: post.image,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          author: { '@type': 'Person', name: post.author },
          publisher: { '@id': `${origin}/#organization` },
          mainEntityOfPage: url,
          keywords: post.keywords.join(', '),
        })
      } else {
        isNotFound = true
      }
    } else if (pathname.startsWith('/jobs/')) {
      const id = pathname.replace('/jobs/', '')
      const job = jobs.find((j) => j.id === id)
      if (job) {
        meta = {
          title: `${job.title} in ${job.location} | Medital Placement`,
          description: `${job.title} (${job.specialty}, ${job.experience}, ${job.salary}) at ${job.hospital} in ${job.location}. Apply or enquire via Medital Placement.`,
          keywords: `${job.title}, ${job.specialty} jobs ${job.location}, healthcare jobs India`,
        }
        graph.push({
          '@type': 'JobPosting',
          title: job.title,
          description: job.summary,
          employmentType: job.type.toUpperCase().replace(/\s+/g, '_'),
          hiringOrganization: {
            '@type': 'Organization',
            name: job.hospital,
          },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: job.location,
              addressCountry: 'IN',
            },
          },
        })
      } else {
        isNotFound = true
      }
    } else if (!meta) {
      isNotFound = true
    }

    if (isNotFound || !meta) {
      meta = {
        title: 'Page Not Found | Medital Placement',
        description: 'The requested Medital Placement page could not be found.',
        keywords: 'Medital Placement',
      }
    }

    if (pathname === '/') {
      graph.push({
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: 'Medital Placement',
        publisher: { '@id': `${origin}/#organization` },
      })
    }

    const segments = pathname.split('/').filter(Boolean)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        ...segments.map((seg, i) => ({
          '@type': 'ListItem',
          position: i + 2,
          name: seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
          item: `${origin}/${segments.slice(0, i + 1).join('/')}`,
        })),
      ],
    })

    document.title = meta.title
    setMeta('meta[name="description"]', 'name', 'description', meta.description)
    setMeta('meta[name="keywords"]', 'name', 'keywords', meta.keywords)
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      isNotFound
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    )
    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType)
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage)
    setCanonical(url)
    setJsonLd({ '@context': 'https://schema.org', '@graph': graph })
  }, [pathname])

  return null
}
