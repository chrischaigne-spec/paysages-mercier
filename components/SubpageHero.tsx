'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

interface SubpageHeroProps {
  title: string
  subtitle: string
  breadcrumb?: { label: string; href: string }[]
}

export default function SubpageHero({ title, subtitle, breadcrumb }: SubpageHeroProps) {
  return (
    <section className="bg-sand relative overflow-hidden pt-32 pb-20">
      {/* Decorative terracotta arc */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute -right-32 top-1/2 -translate-y-1/2 w-64 h-64 border-[3px] border-accent/20 rounded-full hidden lg:block"
      />
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute -right-16 top-1/2 -translate-y-1/2 w-40 h-40 border-[3px] border-accent/10 rounded-full hidden lg:block"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Breadcrumb */}
        {breadcrumb && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6"
          >
            <ol className="flex items-center gap-2 text-sm text-text-light">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">Accueil</Link>
              </li>
              {breadcrumb.map((item, i) => (
                <li key={item.href} className="flex items-center gap-2">
                  <span>/</span>
                  {i === breadcrumb.length - 1 ? (
                    <span className="text-charcoal font-medium">{item.label}</span>
                  ) : (
                    <Link href={item.href} className="hover:text-accent transition-colors">{item.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>
        )}

        {/* Title */}
        <motion.h1
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-serif text-4xl sm:text-5xl text-charcoal mb-4 max-w-2xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-text-light text-lg max-w-xl"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  )
}
