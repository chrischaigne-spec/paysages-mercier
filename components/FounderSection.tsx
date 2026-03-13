'use client'

import { motion } from 'framer-motion'
import { company } from '@/lib/data'

export default function FounderSection() {
  return (
    <section className="bg-charcoal py-20 lg:py-0 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
          {/* Text */}
          <div className="px-6 sm:px-8 lg:px-16 py-16 lg:py-24">
            <motion.div
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-accent font-semibold text-sm mb-4 tracking-wide uppercase">Notre histoire</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-white leading-tight mb-8">
                Un métier, une passion
              </h2>
            </motion.div>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="border-l-2 border-accent pl-6 mb-8"
            >
              <p className="font-serif text-xl sm:text-2xl text-white/90 italic leading-relaxed">
                &ldquo;Un jardin doit être plus beau dans 10 ans qu&apos;à sa livraison.&rdquo;
              </p>
              <cite className="text-warm/50 text-sm mt-3 block not-italic">— {company.owner}, fondateur</cite>
            </motion.blockquote>

            <motion.div
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-4 text-warm/70 leading-relaxed"
            >
              <p>
                {company.owner} a fondé Paysages Mercier en {company.founded}, après dix ans
                passés chez un paysagiste renommé de la région lyonnaise. L&apos;envie de créer
                des jardins à sa manière — avec plus de temps, plus d&apos;écoute, plus
                d&apos;exigence — l&apos;a poussé à se lancer.
              </p>
              <p>
                Aujourd&apos;hui, l&apos;équipe compte {company.employees} collaborateurs
                qui partagent la même passion pour le végétal et la même rigueur dans l&apos;exécution.
              </p>
            </motion.div>
          </div>

          {/* Portrait image — bleeds to right edge */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-80 lg:h-[600px]"
          >
            <img
              src="/images/equipe-mercier.webp"
              alt={`${company.owner} et l'équipe Paysages Mercier`}
              className="w-full h-full object-cover object-[center_30%]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
