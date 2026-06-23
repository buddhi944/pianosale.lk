'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What piano brands do you carry in Sri Lanka?',
    a: 'We carry a wide selection of premium brands including Yamaha, Kawai, Steinway & Sons, and other imported pianos. Our collection includes acoustic uprights, baby grands, concert grands, and digital pianos suited for all levels.'
  },
  {
    q: 'Do you offer piano delivery across Sri Lanka?',
    a: 'Yes! We offer islandwide piano delivery and professional setup to any location in Sri Lanka. Our team handles the complete delivery, positioning, and initial tuning of your piano.'
  },
  {
    q: 'What is the piano rental process?',
    a: 'Our rental process is simple: choose your piano, select a plan (LKR 8,000–25,000/month), and we deliver and set up at your home. Monthly tuning, a practice bench, and technical support are included in all plans.'
  },
  {
    q: 'Are the pianos tuned before delivery?',
    a: 'Absolutely. Every piano is professionally tuned and inspected before delivery. We also provide a complimentary tuning service after installation to ensure perfect pitch.'
  },
  {
    q: 'Can I try the pianos at your showroom?',
    a: 'Yes, we warmly welcome you to visit our showroom in Panadura, Sri Lanka. You can play and experience any of our pianos before making a decision. Contact us to schedule a visit.'
  },
  {
    q: 'Do you buy or accept used pianos?',
    a: 'Yes, we do accept quality used pianos. Contact us with photos and details of your piano and our team will assess and provide a fair valuation.'
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-24 sm:py-28 bg-[#080808] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-tag mx-auto mb-4">FAQ</div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Frequently Asked <span className="text-gold-gradient">Questions</span>
          </h2>
          <p className="text-white/40 text-sm sm:text-base">
            Everything you need to know about buying or renting a piano in Sri Lanka.
          </p>
        </motion.div>

        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="faq-item"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between py-6 text-left group"
              >
                <span className={`font-semibold text-sm sm:text-base pr-8 transition-colors duration-300 ${open === i ? 'text-[#f4a617]' : 'text-white/80 group-hover:text-white'}`}>
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`shrink-0 transition-colors duration-300 ${open === i ? 'text-[#f4a617]' : 'text-white/30'}`}
                >
                  <ChevronDown size={18} />
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <p className="text-white/50 text-sm leading-relaxed pb-6 pr-8">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
