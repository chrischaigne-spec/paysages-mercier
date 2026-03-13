'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import ScrollAnimator from './ScrollAnimator'
import { zones } from '@/lib/data'

// Approximate positions for Ouest Lyonnais communes on a schematic SVG
const communes: { name: string; x: number; y: number; isHome?: boolean }[] = [
  { name: 'Brindas', x: 38, y: 55, isHome: true },
  { name: 'Craponne', x: 52, y: 42 },
  { name: 'Francheville', x: 62, y: 35 },
  { name: 'Tassin-la-Demi-Lune', x: 70, y: 28 },
  { name: 'Écully', x: 72, y: 18 },
  { name: 'Vaugneray', x: 28, y: 45 },
  { name: 'Chaponost', x: 55, y: 60 },
  { name: 'Messimy', x: 30, y: 68 },
  { name: 'Sainte-Foy-l\'Argentière', x: 12, y: 35 },
  { name: 'Saint-Genis-les-Ollières', x: 48, y: 30 },
  { name: 'Grézieu-la-Varenne', x: 35, y: 35 },
  { name: 'Pollionnay', x: 22, y: 28 },
]

export default function ZoneMap() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section className="py-20 bg-sage">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator variant="fadeUp">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold text-sm mb-2 tracking-wide uppercase">Proximité</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Zone d&apos;intervention
            </h2>
            <p className="text-text-light mt-3 max-w-xl mx-auto">
              Nous intervenons dans l&apos;Ouest Lyonnais, les Monts du Lyonnais et l&apos;agglomération.
            </p>
          </div>
        </ScrollAnimator>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* SVG Map */}
          <ScrollAnimator variant="slideLeft">
            <div className="bg-white rounded-2xl p-8 border border-stone">
              <svg viewBox="0 0 100 90" className="w-full h-auto">
                {/* Region outline */}
                <path
                  d="M5,20 Q15,5 35,8 Q55,5 80,15 Q90,25 85,45 Q88,65 75,78 Q60,88 40,85 Q20,82 10,68 Q2,50 5,20 Z"
                  fill="none"
                  stroke="#D4CDC4"
                  strokeWidth="0.8"
                />

                {/* Commune dots */}
                {communes.map((c, i) => (
                  <motion.g
                    key={c.name}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 200 }}
                    onMouseEnter={() => setHovered(c.name)}
                    onMouseLeave={() => setHovered(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={hovered === c.name || c.isHome ? 3 : 2}
                      fill={c.isHome ? '#C4663E' : '#1B4D4A'}
                      className="transition-all duration-200"
                      opacity={hovered && hovered !== c.name ? 0.4 : 1}
                    />
                    {/* Label on hover or for home */}
                    {(hovered === c.name || c.isHome) && (
                      <text
                        x={c.x}
                        y={c.y - 5}
                        textAnchor="middle"
                        className="text-[3px] font-sans fill-charcoal font-medium"
                      >
                        {c.name}
                      </text>
                    )}
                    {c.isHome && (
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r="5"
                        fill="none"
                        stroke="#C4663E"
                        strokeWidth="0.5"
                        opacity={0.4}
                      />
                    )}
                  </motion.g>
                ))}
              </svg>
            </div>
          </ScrollAnimator>

          {/* Commune list */}
          <ScrollAnimator variant="slideRight">
            <div className="space-y-3">
              {communes.map((c) => (
                <div
                  key={c.name}
                  onMouseEnter={() => setHovered(c.name)}
                  onMouseLeave={() => setHovered(null)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-default ${
                    hovered === c.name
                      ? 'bg-primary/10'
                      : 'hover:bg-white'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      c.isHome ? 'bg-accent' : 'bg-primary'
                    }`}
                  />
                  <span className="text-charcoal text-sm font-medium">{c.name}</span>
                  {c.isHome && (
                    <span className="flex items-center gap-1 text-accent text-xs">
                      <Home size={12} />
                      Siège
                    </span>
                  )}
                </div>
              ))}
              <p className="text-text-light text-sm mt-4 pl-4">
                Et toutes les communes environnantes — contactez-nous pour vérifier.
              </p>
            </div>
          </ScrollAnimator>
        </div>
      </div>
    </section>
  )
}
