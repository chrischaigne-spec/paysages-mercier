'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from './AnimatedCounter'
import { stats } from '@/lib/data'

export default function StatsStrip() {
  return (
    <section className="bg-sand py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 relative">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 80, damping: 20, delay: i * 0.1 }}
              className={`text-center py-6 px-4 relative ${
                i < stats.length - 1 ? 'lg:border-r border-stone' : ''
              } ${i < 2 ? 'border-b lg:border-b-0 border-stone' : ''}`}
            >
              <p className="font-serif text-3xl sm:text-4xl text-charcoal mb-2">
                {stat.countable ? (
                  <AnimatedCounter value={stat.value as number} suffix={stat.suffix} />
                ) : (
                  <span>{stat.display}</span>
                )}
              </p>
              <p className="text-text-light text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
