'use client'
import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Piano, Truck, Headphones, Award, Clock } from 'lucide-react'

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'Happy Customers', desc: 'Satisfied piano owners across Sri Lanka' },
  { icon: Piano, value: 100, suffix: '+', label: 'Premium Pianos', desc: 'Carefully selected instruments' },
  { icon: Truck, value: 25, suffix: '+', label: 'Cities Served', desc: 'Islandwide delivery & setup' },
  { icon: Headphones, value: 10, suffix: '+', label: 'Years Experience', desc: 'Professional piano specialists' },
  { icon: Award, value: 50, suffix: '+', label: 'Piano Brands', desc: 'Yamaha, Kawai & more' },
  { icon: Clock, value: 24, suffix: '/7', label: 'Support', desc: 'Technical assistance always available' },
]

function AnimatedCounter({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const step = value / 60
    const timer = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 20)
    return () => clearInterval(timer)
  }, [active, value])

  return (
    <span className="shimmer-gold text-4xl sm:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
      {count}{suffix}
    </span>
  )
}

export function WhyChoose() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const reasons = [
    { title: 'Expert Curation', body: 'Every piano is personally selected and quality-checked by our specialists before reaching you.' },
    { title: 'Islandwide Delivery', body: 'We deliver, install and tune your piano anywhere in Sri Lanka — completely hassle-free.' },
    { title: 'After-Sales Support', body: 'Our team provides ongoing maintenance, tuning, and technical support for all instruments purchased or rented.' },
    { title: 'Trusted Since 2014', body: 'Over a decade of serving Sri Lankan families, music schools, and professional musicians.' },
  ]

  return (
    <section className="py-24 sm:py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(178,3,5,0.04)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="section-tag mx-auto mb-4">Why Us</div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Choose <span className="text-red-gradient">Pianosale.lk</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto text-sm sm:text-base">
            Sri Lanka's most trusted piano marketplace — connecting musicians with exceptional instruments since 2014.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/[0.04] mb-20">
          {stats.map(({ icon: Icon, value, suffix, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-[#0a0a0a] p-8 flex flex-col items-center text-center group hover:bg-[#111111] transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-full border border-[#f4a617]/20 flex items-center justify-center mb-4 group-hover:border-[#f4a617]/50 transition-colors duration-300">
                <Icon size={20} className="text-[#f4a617]/60 group-hover:text-[#f4a617] transition-colors duration-300" />
              </div>
              <AnimatedCounter value={value} suffix={suffix} active={inView} />
              <p className="text-white font-semibold text-sm mt-2 mb-1">{label}</p>
              <p className="text-white/30 text-xs">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Reasons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative p-6 border border-white/[0.06] bg-[#111111]/50 group hover:border-[#f4a617]/20 transition-all duration-400"
            >
              <div className="absolute top-0 left-6 w-8 h-px bg-[#f4a617]/50 group-hover:w-16 transition-all duration-400" />
              <h3 className="text-white font-bold mb-3 text-base" style={{ fontFamily: "'Playfair Display', serif" }}>
                {r.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{r.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
