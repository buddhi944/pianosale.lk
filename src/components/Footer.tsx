'use client'
import { Phone, MessageCircle, MapPin, ExternalLink } from 'lucide-react'

const navLinks = [
  { label: 'Buy a Piano', href: '#buy' },
  { label: 'Rent a Piano', href: '#rent' },
  { label: 'Visit Our Store', href: '#showroom' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/kyleandkylieofficial/' },
  { name: 'Instagram', href: 'https://www.instagram.com/kyle.andkylie/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@kyle.andkylie' },
  { name: 'YouTube', href: 'https://www.youtube.com/@Kyle.andkylie' },
  { name: 'WhatsApp', href: 'https://wa.me/94718661068' },
]

export function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#050505] border-t border-white/[0.05] relative overflow-hidden">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f4a617]/30 to-transparent" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/assets/pianosale-logo.png"
              alt="Pianosale.lk - Premium Piano Marketplace Sri Lanka"
              className="h-12 w-auto object-contain mb-6"
            />
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Sri Lanka's premier piano marketplace. Buy or rent premium upright pianos,
              grand pianos, and digital pianos with expert guidance and islandwide delivery.
            </p>
            <div className="flex items-center gap-3">
              <img
                src="/assets/kyle-kylie-logo.png"
                alt="Kyle & Kylie Pianoforte"
                className="h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity"
              />
              <span className="text-white/25 text-xs">Powered by Kyle & Kylie Pianoforte</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/40 hover:text-[#f4a617] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
              Contact
            </h4>
            <div className="space-y-3">
              <a href="tel:+94718661068" className="flex items-center gap-2 text-white/40 hover:text-[#f4a617] transition-colors text-sm">
                <Phone size={13} />
                +94 71 866 1068
              </a>
              <a href="https://wa.me/94718661068" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-[#f4a617] transition-colors text-sm">
                <MessageCircle size={13} />
                WhatsApp
              </a>
              <a href="https://share.google/jD07LcPycWTW1sv3M" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-[#f4a617] transition-colors text-sm">
                <MapPin size={13} />
                Panadura, Sri Lanka
              </a>
              <a href="https://kyleandkylie.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-[#f4a617] transition-colors text-sm">
                <ExternalLink size={13} />
                kyleandkylie.com
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
              Follow Us
            </h4>
            <ul className="space-y-3">
              {socials.map(s => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-[#f4a617] transition-colors text-sm"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Pianosale.lk — Powered by Kyle &amp; Kylie Pianoforte. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Piano sale Sri Lanka | Piano rental Sri Lanka | Panadura Piano Shop
          </p>
        </div>
      </div>
    </footer>
  )
}
