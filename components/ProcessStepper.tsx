'use client'

import { motion } from 'framer-motion'
import ScrollAnimator from './ScrollAnimator'
import { processSteps } from '@/lib/data'

export default function ProcessStepper() {
  return (
    <section className="py-20 bg-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator variant="fadeUp">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold text-sm mb-2 tracking-wide uppercase">Notre méthode</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              5 étapes pour votre projet
            </h2>
          </div>
        </ScrollAnimator>

        {/* Desktop — horizontal */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-6 left-[10%] right-[10%] h-0.5 bg-stone">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="h-full bg-primary origin-left"
              />
            </div>

            {/* Steps */}
            <div className="grid grid-cols-5 gap-4 relative">
              {processSteps.map((step, i) => (
                <ScrollAnimator key={step.title} variant="fadeUp" delay={i * 0.15}>
                  <div className="flex flex-col items-center text-center">
                    {/* Circle */}
                    <div className="w-12 h-12 rounded-full border-2 border-charcoal bg-white flex items-center justify-center mb-4 relative z-10">
                      <span className="text-charcoal font-semibold text-sm">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg text-charcoal mb-2">{step.title}</h3>
                    <p className="text-text-light text-sm leading-relaxed">{step.description}</p>
                  </div>
                </ScrollAnimator>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile — vertical */}
        <div className="lg:hidden">
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-stone" />

            <div className="space-y-10">
              {processSteps.map((step, i) => (
                <ScrollAnimator key={step.title} variant="slideRight" delay={i * 0.1}>
                  <div className="relative">
                    {/* Circle */}
                    <div className="absolute -left-8 top-0 w-12 h-12 rounded-full border-2 border-charcoal bg-white flex items-center justify-center">
                      <span className="text-charcoal font-semibold text-sm">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="pl-8">
                      <h3 className="font-serif text-lg text-charcoal mb-2">{step.title}</h3>
                      <p className="text-text-light text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </ScrollAnimator>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
