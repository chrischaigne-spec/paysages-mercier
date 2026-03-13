import SplitHero from '@/components/SplitHero'
import StatsStrip from '@/components/StatsStrip'
import ServiceCard from '@/components/ServiceCard'
import FounderSection from '@/components/FounderSection'
import ProjectCaseStudy from '@/components/ProjectCaseStudy'
import TestimonialCarousel from '@/components/TestimonialCarousel'
import CTABand from '@/components/CTABand'
import ScrollAnimator from '@/components/ScrollAnimator'
import { services, projects } from '@/lib/data'

const featuredServices = services.slice(0, 3)
const featuredProjects = projects.slice(0, 3)

const serviceImages: Record<string, string> = {
  'creation-jardins': '/images/service-creation-jardins.webp',
  'terrasses': '/images/service-terrasses.webp',
  'piscines-bassins': '/images/service-piscines.webp',
}

export default function Home() {
  return (
    <>
      <SplitHero />

      {/* Stats strip */}
      <StatsStrip />

      {/* Terracotta divider */}
      <div className="h-0.5 bg-accent" />

      {/* Services — expandable cards */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimator variant="fadeUp">
            <div className="mb-12">
              <p className="text-accent font-semibold text-sm mb-2 tracking-wide uppercase">Nos expertises</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Des services complets pour votre extérieur
              </h2>
            </div>
          </ScrollAnimator>

          <div>
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                title={service.title}
                shortDesc={service.shortDesc}
                prestations={service.prestations}
                image={serviceImages[service.id]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Founder section */}
      <FounderSection />

      {/* Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimator variant="fadeUp">
            <div className="mb-12 text-center">
              <p className="text-accent font-semibold text-sm mb-2 tracking-wide uppercase">Réalisations</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
                Nos projets récents
              </h2>
            </div>
          </ScrollAnimator>
        </div>

        <div className="space-y-0">
          {featuredProjects.map((project, i) => (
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
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialCarousel />

      {/* CTA Band */}
      <CTABand />
    </>
  )
}
