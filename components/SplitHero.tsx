'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Shield, Award, Star } from 'lucide-react'

const badges = [
  { icon: Shield, label: 'Qualipaysage' },
  { icon: Award, label: '14 ans d\'exp.' },
  { icon: Star, label: '4.9/5 Google' },
]

export default function SplitHero() {
  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Full-width background image with Ken Burns */}
      <div className="absolute inset-0 animate-ken-burns">
        <img
          src="/images/hero-jardin.webp"
          alt="Jardin paysager créé par Paysages Mercier"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Top gradient for nav readability */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-charcoal/60 to-transparent z-10" />

      {/* Floating charcoal panel — bottom right */}
      <div className="absolute bottom-0 right-0 z-20 w-full lg:w-[40%] lg:bottom-8 lg:right-8">
        <div className="bg-charcoal/95 backdrop-blur-sm lg:rounded-2xl px-6 sm:px-8 py-8 lg:py-10">
          {/* Terracotta accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-12 h-1 bg-accent origin-left mb-5"
          />

          {/* Title */}
          <motion.h1
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] mb-4"
          >
            Créateur de jardins d&apos;exception
          </motion.h1>

          <motion.p
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-warm/70 text-base leading-relaxed mb-6 max-w-md"
          >
            Paysagiste dans l&apos;Ouest Lyonnais depuis 2012. Nous concevons et réalisons des espaces extérieurs qui subliment votre quotidien.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-3 mb-6"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-gradient-to-b from-accent to-[#a8553a] hover:from-[#d4714a] hover:to-accent text-white font-bold px-10 py-4 rounded-full transition-all shadow-md shadow-black/15 hover:shadow-lg hover:shadow-black/20 text-base"
            >
              Demander mon devis gratuit
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center justify-center border-2 border-white/30 hover:border-white/60 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-full transition-all text-sm"
            >
              Voir nos projets
            </Link>
          </motion.div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-4">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 1.1 + i * 0.15 }}
                className="flex items-center gap-2 text-warm/60 text-sm"
              >
                <badge.icon size={16} className="text-accent" />
                {badge.label}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
