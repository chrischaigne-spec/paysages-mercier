import ScrollAnimator from './ScrollAnimator'
import { certifications } from '@/lib/data'

export default function CertificationBadges() {
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimator variant="fadeUp">
          <div className="text-center mb-8">
            <p className="text-accent font-semibold text-sm mb-2 tracking-wide uppercase">Garanties</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">Certifications & labels</h2>
          </div>
        </ScrollAnimator>

        <ScrollAnimator variant="scaleIn" delay={0.2}>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="border border-primary/30 text-primary rounded-full px-5 py-2.5 text-sm font-medium hover:bg-primary hover:text-white transition-colors"
                title={cert.description}
              >
                {cert.name}
              </div>
            ))}
          </div>
        </ScrollAnimator>
      </div>
    </section>
  )
}
