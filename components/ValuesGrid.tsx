'use client'

import { Leaf, Compass, Timer } from 'lucide-react'
import ScrollAnimator from './ScrollAnimator'
import { values } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  Leaf,
  Compass,
  Timer,
}

export default function ValuesGrid() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator variant="fadeUp">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold text-sm mb-2 tracking-wide uppercase">Nos valeurs</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Ce qui guide notre travail
            </h2>
          </div>
        </ScrollAnimator>

        <div className="grid grid-cols-1 md:grid-cols-3 relative">
          {values.map((value, i) => {
            const Icon = iconMap[value.icon] || Leaf
            return (
              <ScrollAnimator key={value.title} variant="fadeUp" delay={i * 0.15}>
                <div className={`text-center px-8 py-8 group ${
                  i < values.length - 1 ? 'md:border-r border-stone' : ''
                }`}>
                  <div className="w-12 h-12 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                    <Icon size={24} className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-serif text-xl text-charcoal mb-3">{value.title}</h3>
                  <p className="text-text-light leading-relaxed text-sm">{value.description}</p>
                </div>
              </ScrollAnimator>
            )
          })}
        </div>
      </div>
    </section>
  )
}
