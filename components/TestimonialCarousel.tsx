'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '@/lib/data'

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const paused = useRef(false)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  // Auto-advance every 6 seconds, pause on hover/focus
  useEffect(() => {
    const timer = setInterval(() => {
      if (!paused.current) next()
    }, 6000)
    return () => clearInterval(timer)
  }, [next])

  const pause = () => { paused.current = true }
  const resume = () => { paused.current = false }

  const t = testimonials[current]
  const initials = t.name.charAt(0)

  return (
    <section className="bg-sand py-20 lg:py-24">
      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocusCapture={pause}
        onBlurCapture={resume}
      >
        {/* Section header */}
        <p className="text-accent font-semibold text-sm mb-2 tracking-wide uppercase">Avis clients</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-12">Ils nous font confiance</h2>

        {/* Testimonial */}
        <div className="relative min-h-[280px] flex items-center justify-center">
          {/* Decorative quotes */}
          <span className="absolute top-0 left-4 sm:left-12 text-accent/20 font-serif text-[120px] leading-none select-none">&ldquo;</span>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -20 }}
              transition={{ duration: 0.4 }}
              className="px-4 sm:px-16"
            >
              <blockquote className="font-serif text-xl sm:text-2xl text-charcoal leading-relaxed italic mb-8">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold text-sm">
                  {initials}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                  <p className="text-text-light text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full border border-stone hover:border-charcoal flex items-center justify-center transition-colors"
            aria-label="Précédent"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots + progress */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className="relative w-8 rounded-full py-4 group"
                aria-label={`Témoignage ${i + 1}`}
              >
                <span className="block w-full h-1.5 rounded-full bg-stone overflow-hidden relative">
                {i === current && (
                  <motion.div
                    className="absolute inset-0 bg-accent rounded-full origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6, ease: 'linear' }}
                    key={`progress-${current}`}
                  />
                )}
                {i < current && (
                  <div className="absolute inset-0 bg-accent rounded-full" />
                )}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={next}
            className="w-11 h-11 rounded-full border border-stone hover:border-charcoal flex items-center justify-center transition-colors"
            aria-label="Suivant"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
