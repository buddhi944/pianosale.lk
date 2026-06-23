'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, Truck, Wrench, Music, Calendar, MessageCircle } from 'lucide-react'

const features = [
  { icon: Calendar, text: 'Monthly tuning included' },
  { icon: Truck, text: 'Free islandwide delivery & setup' },
  { icon: Music, text: 'Practice bench included' },
  { icon: Wrench, text: 'Professional technical support' },
  { icon: Check, text: 'Flexible monthly plans' },
  { icon: Check, text: 'No long-term commitment' },
]

export function RentalSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="rent" ref={ref} className="py-24 sm:py-32 bg-[#080808] relative overflow-hidden">
      {/* Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(244,166,23,0.05)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-tag mb-6">Piano Rentals</div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Flexible Piano{' '}
              <span className="text-gold-gradient">Rental Plans</span>
            </h2>
            <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-10 max-w-md">
              Experience the joy of playing a premium piano without the full investment. Our rental plans are designed
              for beginners, students, and music enthusiasts across Sri Lanka. Rent piano Sri Lanka — delivered to your door.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {features.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-3 text-white/70 text-sm"
                >
                  <div className="w-8 h-8 rounded-full border border-[#f4a617]/30 flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-[#f4a617]" />
                  </div>
                  {text}
                </motion.div>
              ))}
            </div>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/94718661068"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <MessageCircle size={14} />
              Enquire About Rentals
            </motion.a>
          </motion.div>

          {/* Right: Pricing Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#f4a617]/10 via-transparent to-[#b20305]/10 rounded-sm blur-3xl scale-110" />

            <div className="relative bg-[#111111] border border-[#f4a617]/15 p-8 sm:p-10 rental-glow">
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f4a617]/50 to-transparent" />

              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2 font-semibold">Monthly Rental</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg text-white/50 font-light">LKR</span>
                    <span className="text-5xl font-bold shimmer-gold" style={{ fontFamily: "'Playfair Display', serif" }}>8,000</span>
                  </div>
                  <p className="text-white/30 text-sm mt-1">starting from / month</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2 font-semibold">Up to</p>
                  <div className="flex items-baseline gap-1 justify-end">
                    <span className="text-lg text-white/50 font-light">LKR</span>
                    <span className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>25,000</span>
                  </div>
                  <p className="text-white/30 text-sm mt-1">per month</p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

              {/* Plan tiers */}
              <div className="space-y-4 mb-8">
                {[
                  { plan: 'Starter Plan', range: 'LKR 8,000 / month', desc: 'Cottage & studio pianos', color: '#b20305' },
                  { plan: 'Standard Plan', range: 'LKR 12,000–18,000 / month', desc: 'Full upright pianos', color: '#f4a617' },
                  { plan: 'Premium Plan', range: 'LKR 18,000–25,000 / month', desc: 'Professional uprights', color: '#f4a617' },
                ].map((tier) => (
                  <div key={tier.plan} className="flex items-center gap-4 p-4 bg-white/[0.03] border border-white/[0.04] hover:border-[#f4a617]/20 transition-all duration-300">
                    <div className="w-2 h-10 rounded-full shrink-0" style={{ background: tier.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-sm">{tier.plan}</p>
                      <p className="text-white/40 text-xs">{tier.desc}</p>
                    </div>
                    <p className="text-[#f4a617] text-xs font-bold text-right shrink-0">{tier.range}</p>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/94718661068"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full justify-center text-center block"
              >
                Get a Rental Quote
              </a>

              <p className="text-center text-white/25 text-xs mt-4">
                Free delivery & setup across Sri Lanka
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
