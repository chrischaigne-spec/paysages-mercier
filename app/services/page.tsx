import type { Metadata } from 'next'
import SubpageHero from '@/components/SubpageHero'
import ServiceAccordion from '@/components/ServiceAccordion'
import ProcessStepper from '@/components/ProcessStepper'
import CTABand from '@/components/CTABand'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Création de jardins, terrasses, piscines, clôtures, entretien et élagage. Découvrez nos services paysagistes dans l\'Ouest Lyonnais.',
}

export default function ServicesPage() {
  return (
    <>
      <SubpageHero
        title="Nos services"
        subtitle="Six domaines d'expertise pour donner vie à tous vos projets d'extérieur."
        breadcrumb={[{ label: 'Services', href: '/services' }]}
      />

      <ServiceAccordion />

      <ProcessStepper />

      <CTABand
        title="Un projet en tête ?"
        subtitle="Parlons-en autour d'un café, chez vous, dans votre jardin."
      />
    </>
  )
}
