'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, ChevronDown } from 'lucide-react'
import Link from 'next/link'

interface ServiceCardProps {
  title: string
  shortDesc: string
  prestations: string[]
  image: string
  id: string
}

const imageMap: Record<string, string> = {
  'creation-jardins': '/images/service-creation-jardins.webp',
  'terrasses': '/images/service-terrasses.webp',
  'piscines-bassins': '/images/service-piscines.webp',
}

export default function ServiceCard({ title, shortDesc, prestations, image, id }: ServiceCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      layout
      className={`border-b border-stone transition-colors ${expanded ? 'border-l-4 border-l-accent' : ''}`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="w-full flex items-center gap-6 py-8 px-6 text-left group"
      >
        {/* Thumbnail */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-1">{title}</h3>
          <p className="text-text-light text-sm sm:text-base line-clamp-2">{shortDesc}</p>
        </div>

        {/* Expand icon */}
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-text-light"
        >
          <ChevronDown size={24} />
        </motion.div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Large image */}
                <div className="rounded-xl overflow-hidden h-64 lg:h-80">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Prestations */}
                <div>
                  <ul className="space-y-3 mb-6">
                    {prestations.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-text text-sm">
                        <CheckCircle size={16} className="text-primary shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services#${id}`}
                    className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:underline"
                  >
                    En savoir plus
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
