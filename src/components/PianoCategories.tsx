'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'

const categories = [
  {
    title: 'Cottage & Studio Pianos',
    subtitle: 'Perfect for beginners and compact spaces',
    price: 'LKR 150,000 – 300,000',
    image: '/assets/studio-piano.png',
    alt: 'Cottage and studio piano Sri Lanka - beginner piano buy',
    badge: 'Most Popular',
    badgeColor: '#b20305',
    description: 'Ideal for home practice, beginners, and smaller rooms. These compact instruments deliver rich tone without compromising on space.',
    features: ['Compact upright design', 'Ideal for beginners', 'Rich tonal quality', 'Various finishes available'],
    href: '#contact',
  },
  {
    title: 'Full Upright Pianos',
    subtitle: 'Professional quality instruments',
    price: 'LKR 300,000 – 600,000',
    image: '/assets/upright-piano.png',
    alt: 'Full upright piano Sri Lanka - professional upright piano sale',
    badge: 'Best Value',
    badgeColor: '#f4a617',
    description: 'Full-size upright pianos offering superior acoustic performance, suitable for intermediate to advanced players and music studios.',
    features: ['Full 88-key range', 'Studio-grade sound', 'Professional action', 'Long-lasting craftsmanship'],
    href: '#contact',
  },
  {
    title: 'Grand Pianos',
    subtitle: 'Premium concert-grade instruments',
    price: 'Contact for Pricing',
    image: '/assets/grand-piano.png',
    alt: 'Grand piano Sri Lanka - buy luxury grand piano Panadura',
    badge: 'Premium',
    badgeColor: '#f4a617',
    description: 'Concert and salon grand pianos of extraordinary quality. Experience the pinnacle of piano craftsmanship — instruments that define generations.',
    features: ['Concert-grade performance', 'Exquisite craftsmanship', 'Multiple sizes available', 'White glove delivery'],
    href: '#contact',
  },
]

export function PianoCategories() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const scrollTo = (id: string) => {
    document.getElementById(id.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="buy" ref={ref} className="py-24 sm:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-[#f4a617]/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(178,3,5,0.04)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-tag mx-auto mb-4">Our Collection</div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Find Your Perfect <span className="text-gold-gradient">Piano</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            From intimate cottage pianos to majestic concert grands — every instrument is carefully selected
            and inspected by our experts. Buy piano Sri Lanka with confidence.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              whileHover={{ y: -8 }}
              className="group relative bg-[#111111] border border-white/[0.06] overflow-hidden cursor-pointer"
              style={{ transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)' }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-[#0d0d0d]">
                <motion.img
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60" />
                {/* Badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-white"
                  style={{ background: cat.badgeColor }}
                >
                  {cat.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {cat.title}
                </h3>
                <p className="text-white/40 text-xs mb-4 tracking-wide">{cat.subtitle}</p>
                <p className="text-white/60 text-sm leading-relaxed mb-5">{cat.description}</p>

                {/* Features */}
                <ul className="space-y-1.5 mb-6">
                  {cat.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-white/50">
                      <span className="w-1 h-1 rounded-full bg-[#f4a617]" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Starting from</p>
                    <p className="text-[#f4a617] font-bold text-sm tracking-wide">{cat.price}</p>
                  </div>
                  <button
                    onClick={() => scrollTo(cat.href)}
                    className="flex items-center gap-1.5 text-xs text-white/50 hover:text-[#f4a617] transition-colors group/btn"
                  >
                    Enquire <ArrowRight size={12} className="transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Hover border effect */}
              <div className="absolute inset-0 border border-[#f4a617]/0 group-hover:border-[#f4a617]/20 transition-all duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="tel:+94718661068" className="btn-primary flex items-center gap-2">
            <Phone size={14} />
            Call for Availability
          </a>
          <a href="https://wa.me/94718661068" target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center gap-2">
            <MessageCircle size={14} />
            WhatsApp for Pricing
          </a>
        </motion.div>
      </div>
    </section>
  )
}
