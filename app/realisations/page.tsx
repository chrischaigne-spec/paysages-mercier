'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SubpageHero from '@/components/SubpageHero'
import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import TestimonialCarousel from '@/components/TestimonialCarousel'
import CTABand from '@/components/CTABand'
import { projects, projectCategories } from '@/lib/data'

export default function RealisationsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <>
      <SubpageHero
        title="Nos réalisations"
        subtitle="Chaque jardin est une composition unique. Découvrez nos créations."
        breadcrumb={[{ label: 'Réalisations', href: '/realisations' }]}
      />

      {/* Filters */}
      <section className="py-8 border-b border-stone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {projectCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat.id
                    ? 'bg-primary text-white'
                    : 'bg-sage text-text hover:bg-stone'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-0"
          >
            {filtered.map((project, i) => (
              <ProjectCaseStudy
                key={project.id}
                title={project.title}
                location={project.location}
                surface={project.surface}
                category={project.category}
                description={project.description}
                image={project.image}
                reverse={i % 2 === 1}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="text-center text-text-light py-16">
            Aucune réalisation dans cette catégorie pour le moment.
          </p>
        )}
      </section>

      <TestimonialCarousel />

      <CTABand
        title="Vous avez un projet similaire ?"
        subtitle="Chaque jardin est unique. Parlons du vôtre."
      />
    </>
  )
}
