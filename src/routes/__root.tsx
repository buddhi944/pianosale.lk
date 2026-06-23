import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Pianosale.lk - Kyle & Kylie Pianoforte",
  "description": "Sri Lanka's premier piano showroom offering premium upright pianos, grand pianos, digital pianos and flexible rental plans. Trusted by 500+ happy customers across Sri Lanka.",
  "url": "https://pianosale.lk",
  "telephone": "+94718661068",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Panadura",
    "addressCountry": "LK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 6.7144,
    "longitude": 79.9027
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "priceRange": "LKR 150,000 - 2,000,000+",
  "image": "https://pianosale.lk/assets/pianosale-logo.png",
  "sameAs": [
    "https://www.facebook.com/kyleandkylieofficial/",
    "https://www.instagram.com/kyle.andkylie/",
    "https://www.tiktok.com/@kyle.andkylie",
    "https://www.youtube.com/@Kyle.andkylie"
  ],
  "hasMap": "https://share.google/jD07LcPycWTW1sv3M",
  "currenciesAccepted": "LKR",
  "keywords": "piano sri lanka, piano price sri lanka, piano sale sri lanka, yamaha piano sri lanka, kawai piano sri lanka, upright piano sri lanka, grand piano sri lanka, digital piano sri lanka, buy piano sri lanka, rent piano sri lanka, premium piano sri lanka, piano showroom sri lanka, used piano sri lanka, imported piano sri lanka, luxury piano sri lanka, piano shop panadura, piano rental sri lanka, piano delivery sri lanka, steinway piano sri lanka, acoustic piano sri lanka, baby grand piano sri lanka, concert grand piano sri lanka, keyboard piano sri lanka, electric piano sri lanka, piano lessons sri lanka, piano teacher sri lanka, piano tuning sri lanka, piano repair sri lanka, second hand piano sri lanka, new piano sri lanka"
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Premium Piano Sale Sri Lanka | Buy, Rent & Explore Pianos | Pianosale.lk' },
      { name: 'description', content: 'Buy premium upright pianos, grand pianos, digital pianos and rental pianos in Sri Lanka. Visit Kyle & Kylie Pianoforte, Sri Lanka\'s trusted piano showroom in Panadura. Piano prices from LKR 150,000.' },
      { name: 'keywords', content: 'piano sri lanka, piano price sri lanka, piano sale sri lanka, yamaha piano sri lanka, kawai piano sri lanka, upright piano sri lanka, grand piano sri lanka, digital piano sri lanka, buy piano sri lanka, rent piano sri lanka, premium piano sri lanka, piano showroom sri lanka, used piano sri lanka, imported piano sri lanka, luxury piano sri lanka, piano shop panadura, piano rental sri lanka, studio piano sri lanka, cottage piano sri lanka, acoustic piano sri lanka, keyboard piano sri lanka' },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Kyle & Kylie Pianoforte' },
      { name: 'language', content: 'English' },
      { name: 'geo.region', content: 'LK' },
      { name: 'geo.placename', content: 'Panadura, Sri Lanka' },
      // Open Graph
      { property: 'og:title', content: 'Premium Piano Sale Sri Lanka | Buy, Rent & Explore Pianos | Pianosale.lk' },
      { property: 'og:description', content: 'Buy premium upright pianos, grand pianos, digital pianos and rental pianos in Sri Lanka. Visit Kyle & Kylie Pianoforte, Sri Lanka\'s trusted piano showroom.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://pianosale.lk' },
      { property: 'og:image', content: 'https://pianosale.lk/assets/pianosale-logo.png' },
      { property: 'og:locale', content: 'en_LK' },
      { property: 'og:site_name', content: 'Pianosale.lk' },
      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Premium Piano Sale Sri Lanka | Pianosale.lk' },
      { name: 'twitter:description', content: 'Sri Lanka\'s finest piano marketplace. Buy or rent upright, grand & digital pianos.' },
      { name: 'twitter:image', content: 'https://pianosale.lk/assets/pianosale-logo.png' },
    ],
    links: [
      { rel: 'canonical', href: 'https://pianosale.lk' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(structuredData),
      }
    ]
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#0a0a0a]">
        <div className="noise-overlay" />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
