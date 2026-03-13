'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

interface CTABandProps {
  title?: string
  subtitle?: string
}

export default function CTABand({
  title = 'Un projet en tête ?',
  subtitle = 'Parlons-en autour d\'un café, chez vous, dans votre jardin.',
}: CTABandProps) {
  return (
    <motion.section
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="bg-primary diagonal-pattern"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 py-14">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-white mb-2">{title}</h2>
            <p className="text-white/70 text-sm sm:text-base">{subtitle}</p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center justify-center bg-gradient-to-b from-accent to-[#a8553a] hover:from-[#d4714a] hover:to-accent text-white font-bold px-10 py-4.5 rounded-full transition-all shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30 hover:scale-[1.02] text-base"
          >
            Obtenir mon devis gratuit
          </Link>
        </div>
      </div>
    </motion.section>
  )
}
