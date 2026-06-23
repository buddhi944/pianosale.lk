'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ShoppingBag, Music, MessageCircle, MapPin } from 'lucide-react'

const slides = [
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.39.jpeg', alt: 'Premium piano showroom Sri Lanka - Kyle & Kylie Pianoforte' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.40.jpeg', alt: 'Grand piano collection Sri Lanka' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.44.jpeg', alt: 'Upright piano showroom Panadura Sri Lanka' },
  { src: '/assets/whatsapp-image-2026-05-22-at-17.02.45.jpeg', alt: 'Digital piano and acoustic piano sale Sri Lanka' },
  { src: '/assets/grand-piano.png', alt: 'Grand piano Sri Lanka - Buy luxury grand piano' },
]

const MUSICAL_NOTES = ['♩', '♪', '♫', '♬', '𝄞', '𝄢', '𝄡']

interface FloatingNote {
  id: number
  note: string
  x: number
  duration: number
  delay: number
  size: number
}

function generateNotes(): FloatingNote[] {
  return Array.from({ length: 12 }, (_, i) => ({
    id: i,
    note: MUSICAL_NOTES[i % MUSICAL_NOTES.length],
    x: Math.random() * 100,
    duration: 8 + Math.random() * 12,
    delay: Math.random() * 10,
    size: 16 + Math.random() * 20,
  }))
}

export function Hero() {
  const [current, setCurrent] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [notes] = useState<FloatingNote[]>(generateNotes)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      })
    }
    const el = heroRef.current
    el?.addEventListener('mousemove', handleMouse)
    return () => el?.removeEventListener('mousemove', handleMouse)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" ref={heroRef} className="relative w-full h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence mode="crossfade">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <motion.img
              src={slides[current].src}
              alt={slides[current].alt}
              className="w-full h-full object-cover"
              style={{
                x: mousePos.x * 0.3,
                y: mousePos.y * 0.3,
                scale: 1.1,
              }}
              animate={{
                scale: [1.05, 1.1, 1.05],
              }}
              transition={{
                duration: 12,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
            />
          </motion.div>
        </AnimatePresence>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/60 via-transparent to-transparent" />
      </div>

      {/* Floating Musical Notes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {notes.map(note => (
          <motion.span
            key={note.id}
            className="absolute text-[#f4a617]/20 select-none"
            style={{
              left: `${note.x}%`,
              bottom: '-5%',
              fontSize: note.size,
            }}
            animate={{
              y: [0, -window.innerHeight * 1.2],
              rotate: [0, 360],
              opacity: [0, 0.5, 0.3, 0],
            }}
            transition={{
              duration: note.duration,
              delay: note.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {note.note}
          </motion.span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="section-tag mb-6"
          >
            Sri Lanka's Premier Piano Marketplace
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Premium Pianos
            <br />
            <span className="shimmer-gold">in Sri Lanka</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="text-base sm:text-lg text-white/65 max-w-xl mb-10 leading-relaxed font-light tracking-wide"
          >
            Discover Sri Lanka's finest collection of upright pianos, grand pianos, digital pianos,
            and rental solutions from trusted piano specialists.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="flex flex-wrap gap-3 sm:gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('buy')}
              className="btn-primary flex items-center gap-2"
            >
              <ShoppingBag size={16} />
              Buy a Piano
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('rent')}
              className="btn-gold flex items-center gap-2"
            >
              <Music size={16} />
              Rent a Piano
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/94718661068"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2"
            >
              <MessageCircle size={16} />
              WhatsApp Now
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('showroom')}
              className="btn-ghost flex items-center gap-2"
            >
              <MapPin size={16} />
              Visit Showroom
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full ${i === current ? 'w-8 h-1.5 bg-[#f4a617]' : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-[0.2em] uppercase font-light">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </div>
    </section>
  )
}
