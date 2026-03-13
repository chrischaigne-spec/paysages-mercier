'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { services } from '@/lib/data'

const imageMap: Record<string, string> = {
  'creation-jardins': '/images/service-creation-jardins.webp',
  'terrasses': '/images/service-terrasses.webp',
  'piscines-bassins': '/images/service-piscines.webp',
  'clotures-enrochement': '/images/service-clotures.webp',
  'entretien': '/images/service-entretien.webp',
  'elagage': '/images/service-elagage.webp',
}

export default function ServiceAccordion() {
  const [active, setActive] = useState(0)
  const currentService = services[active]
  const currentImage = imageMap[currentService.id]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Sticky image — 40% */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="sticky top-32">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl overflow-hidden h-[500px]"
                >
                  <img
                    src={currentImage}
                    alt={currentService.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Accordion — 60% */}
          <div className="lg:col-span-3">
            {services.map((service, i) => {
              const isActive = i === active
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`border-b border-stone ${isActive ? 'border-l-4 border-l-accent' : ''}`}
                >
                  <button
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    className="w-full flex items-center justify-between py-6 px-4 text-left group"
                  >
                    <h3 className={`font-serif text-xl transition-colors ${isActive ? 'text-primary' : 'text-charcoal group-hover:text-primary-light'}`}>
                      {service.title}
                    </h3>
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-text-light shrink-0 ml-4"
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-6">
                          {/* Mobile image */}
                          <div className="lg:hidden rounded-xl overflow-hidden h-48 mb-6">
                            <img
                              src={imageMap[service.id]}
                              alt={service.title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <p className="text-text-light leading-relaxed mb-6">{service.description}</p>

                          <ul className="space-y-3 mb-6">
                            {service.prestations.map((p) => (
                              <li key={p} className="flex items-center gap-3 text-text text-sm">
                                <CheckCircle size={16} className="text-primary shrink-0" />
                                {p}
                              </li>
                            ))}
                          </ul>

                          <Link
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-accent to-[#a8553a] hover:from-[#d4714a] hover:to-accent text-white font-bold px-8 py-3.5 rounded-full transition-all shadow-md shadow-accent/20 hover:shadow-lg hover:shadow-accent/30 text-sm"
                          >
                            Demander mon devis gratuit
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
