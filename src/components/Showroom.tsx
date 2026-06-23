'use client'
import { motion } from 'framer-motion'
import { Phone, Globe, MapPin, MessageCircle, ExternalLink } from 'lucide-react'

const galleryImages = [
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.39.jpeg', alt: 'Kyle & Kylie Pianoforte showroom interior Sri Lanka' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.44-(1).jpeg', alt: 'Piano showroom Panadura - upright piano display' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.45-(1).jpeg', alt: 'Grand piano showroom Sri Lanka' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.45-(2).jpeg', alt: 'Piano store Sri Lanka - studio piano collection' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.46.jpeg', alt: 'Kyle Kylie piano shop display room' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.48-(1).jpeg', alt: 'Premium piano collection Sri Lanka showroom' },
]

export function Showroom() {
  return (
    <section id="showroom" className="py-24 sm:py-32 bg-[#080808] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,166,23,0.04)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-tag mx-auto mb-4">Visit Us</div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our <span className="text-gold-gradient">Showroom</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm sm:text-base">
            Experience our instruments in person at Kyle & Kylie Pianoforte — Sri Lanka's premier piano showroom.
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Kyle & Kylie Logo */}
            <div className="flex items-center gap-4 mb-8 p-6 bg-[#111111] border border-white/[0.06]">
              <img
                src="/assets/kyle-kylie-logo.png"
                alt="Kyle & Kylie Pianoforte - Sri Lanka Piano Shop"
                className="h-16 w-auto object-contain"
              />
              <div>
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Kyle & Kylie Pianoforte
                </h3>
                <p className="text-[#f4a617] text-sm">Sri Lanka Piano Shop</p>
              </div>
            </div>

            <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-8">
              Sri Lanka's premier piano showroom showcasing carefully selected grand pianos, upright pianos,
              and digital instruments. Visit us in Panadura and let our expert team guide you to the perfect piano.
              Experience the finest piano collection in Sri Lanka — acoustic piano, digital piano, baby grand,
              concert grand and more.
            </p>

            {/* Contact Details */}
            <div className="space-y-4 mb-8">
              <a href="tel:+94718661068" className="flex items-center gap-4 group p-4 bg-[#111111] border border-white/[0.05] hover:border-[#f4a617]/20 transition-all duration-300">
                <div className="w-10 h-10 bg-[#b20305]/10 border border-[#b20305]/20 flex items-center justify-center shrink-0">
                  <Phone size={16} className="text-[#b20305]" />
                </div>
                <div>
                  <p className="text-white/30 text-xs uppercase tracking-wider mb-0.5">Phone</p>
                  <p className="text-white group-hover:text-[#f4a617] transition-colors font-medium">+94 71 866 1068</p>
                </div>
              </a>

              <a href="https://kyleandkylie.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 bg-[#111111] border border-white/[0.05] hover:border-[#f4a617]/20 transition-all duration-300">
                <div className="w-10 h-10 bg-[#f4a617]/10 border border-[#f4a617]/20 flex items-center justify-center shrink-0">
                  <Globe size={16} className="text-[#f4a617]" />
                </div>
                <div>
                  <p className="text-white/30 text-xs uppercase tracking-wider mb-0.5">Website</p>
                  <p className="text-white group-hover:text-[#f4a617] transition-colors font-medium flex items-center gap-1">
                    kyleandkylie.com <ExternalLink size={12} className="opacity-40" />
                  </p>
                </div>
              </a>

              <a href="https://share.google/jD07LcPycWTW1sv3M" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 bg-[#111111] border border-white/[0.05] hover:border-[#f4a617]/20 transition-all duration-300">
                <div className="w-10 h-10 bg-[#f4a617]/10 border border-[#f4a617]/20 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-[#f4a617]" />
                </div>
                <div>
                  <p className="text-white/30 text-xs uppercase tracking-wider mb-0.5">Location</p>
                  <p className="text-white group-hover:text-[#f4a617] transition-colors font-medium">Panadura, Sri Lanka</p>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://share.google/jD07LcPycWTW1sv3M"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 text-xs"
              >
                <MapPin size={13} /> Get Directions
              </a>
              <a
                href="https://wa.me/94718661068"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex items-center gap-2 text-xs"
              >
                <MessageCircle size={13} /> Book a Visit
              </a>
            </div>
          </motion.div>

          {/* Right: Map + Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {/* Google Map */}
            <div className="map-container h-64 sm:h-72">
              <iframe
                src="https://maps.google.com/maps?q=Panadura,+Sri+Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 grayscale opacity-80"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kyle & Kylie Pianoforte Location - Panadura, Sri Lanka"
              />
              <a
                href="https://share.google/jD07LcPycWTW1sv3M"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-[#f4a617] text-black text-xs font-bold px-3 py-2 flex items-center gap-1.5 hover:bg-[#ffd166] transition-colors"
              >
                <ExternalLink size={11} /> Open Maps
              </a>
            </div>
          </motion.div>
        </div>

        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-white/30 text-xs uppercase tracking-[0.2em] mb-6 text-center">Showroom Gallery</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="aspect-square overflow-hidden bg-[#111111] cursor-pointer group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover gallery-img group-hover:brightness-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
