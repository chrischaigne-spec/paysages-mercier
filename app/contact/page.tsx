import type { Metadata } from 'next'
import SubpageHero from '@/components/SubpageHero'
import ContactSection from '@/components/ContactSection'
import { company } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contactez Paysages Mercier pour un devis gratuit. Visite de votre terrain sous 48h. ${company.address}.`,
}

export default function ContactPage() {
  return (
    <>
      <SubpageHero
        title="Contactez-nous"
        subtitle="Un projet d'aménagement ? Demandez une visite gratuite, nous venons chez vous sous 48h."
        breadcrumb={[{ label: 'Contact', href: '/contact' }]}
      />

      <ContactSection />
    </>
  )
}
