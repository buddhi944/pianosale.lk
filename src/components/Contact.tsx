'use client'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, MapPin } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(178,3,5,0.08)_0%,transparent_60%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f4a617]/20 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="section-tag mx-auto mb-6">Get In Touch</div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Find Your
            <br />
            <span className="text-gold-gradient">Dream Piano?</span>
          </h2>
          <p className="text-white/50 text-sm sm:text-base max-w-xl mx-auto mb-14 leading-relaxed">
            Contact our expert team today. Whether you want to buy a piano, rent a piano, or simply visit our showroom —
            we're here to help you every step of the way.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <motion.a
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              href="tel:+94718661068"
              className="btn-primary flex items-center gap-3 text-sm py-4 px-8"
            >
              <Phone size={16} />
              Call Now
              <span className="text-white/60 text-xs">+94 71 866 1068</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/94718661068"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center gap-3 text-sm py-4 px-8"
            >
              <MessageCircle size={16} />
              WhatsApp Now
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              href="https://share.google/ZtmcgdxteKKQq8ATS"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-3 text-sm py-4 px-8"
            >
              <MapPin size={16} />
              Get Directions
            </motion.a>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Phone, title: 'Call Us', value: '+94 71 866 1068', href: 'tel:+94718661068', color: '#b20305' },
              { icon: MessageCircle, title: 'WhatsApp', value: 'Chat with us directly', href: 'https://wa.me/94718661068', color: '#25D366' },
              { icon: MapPin, title: 'Visit Us', value: 'Panadura, Sri Lanka', href: 'https://share.google/ZtmcgdxteKKQq8ATS', color: '#f4a617' },
            ].map(({ icon: Icon, title, value, href, color }, i) => (
              <motion.a
                key={title}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="p-6 bg-[#111111] border border-white/[0.06] hover:border-[#f4a617]/20 transition-all duration-300 text-center group"
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{title}</p>
                <p className="text-white font-medium text-sm group-hover:text-[#f4a617] transition-colors">{value}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
