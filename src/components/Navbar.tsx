'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Buy a Piano', href: '#buy' },
  { label: 'Rent a Piano', href: '#rent' },
  { label: 'Visit Our Store', href: '#showroom' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = ['home', 'buy', 'rent', 'showroom', 'contact']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-3' : 'py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={e => { e.preventDefault(); scrollTo('#home') }} className="flex items-center gap-3 group">
            <img
              src="/assets/pianosale-logo.png"
              alt="Pianosale.lk - Premium Piano Marketplace Sri Lanka"
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map(item => {
              const id = item.href.replace('#', '')
              const isActive = active === id
              return (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className={`relative font-medium text-sm tracking-wide transition-all duration-300 group ${isActive ? 'text-[#f4a617]' : 'text-white/80 hover:text-white'}`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-[#f4a617] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>
              )
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+94718661068"
              className="flex items-center gap-2 text-[#f4a617] text-sm font-semibold tracking-wide hover:text-white transition-colors duration-300"
            >
              <Phone size={14} />
              +94 71 866 1068
            </a>
            <a
              href="https://wa.me/94718661068"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5 px-5"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 bg-[#050505]/97 backdrop-blur-xl flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <img src="/assets/pianosale-logo.png" alt="Pianosale.lk" className="h-9 object-contain" />
              <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white transition-colors p-2">
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-8 gap-6">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.3 }}
                  onClick={() => scrollTo(item.href)}
                  className="text-left text-3xl font-light text-white/80 hover:text-[#f4a617] transition-colors duration-300 font-['Playfair_Display',serif]"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
            <div className="p-8 border-t border-white/5">
              <a href="tel:+94718661068" className="flex items-center gap-2 text-[#f4a617] mb-4">
                <Phone size={16} />
                +94 71 866 1068
              </a>
              <a href="https://wa.me/94718661068" target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">
                WhatsApp Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
