import type { Metadata } from 'next'
import SubpageHero from '@/components/SubpageHero'
import FounderSection from '@/components/FounderSection'
import ValuesGrid from '@/components/ValuesGrid'
import CertificationBadges from '@/components/CertificationBadges'
import ZoneMap from '@/components/ZoneMap'
import CTABand from '@/components/CTABand'
import { company } from '@/lib/data'

export const metadata: Metadata = {
  title: 'À propos',
  description: `Découvrez Paysages Mercier : ${company.employees} collaborateurs, certifié Qualipaysage, au service de vos jardins depuis ${company.founded}.`,
}

export default function AProposPage() {
  return (
    <>
      <SubpageHero
        title="À propos"
        subtitle={`Une équipe de passionnés, ancrée dans l'Ouest Lyonnais depuis ${new Date().getFullYear() - company.founded} ans.`}
        breadcrumb={[{ label: 'À propos', href: '/a-propos' }]}
      />

      <FounderSection />

      <ValuesGrid />

      <CertificationBadges />

      <ZoneMap />

      <CTABand
        title="Envie de rejoindre nos clients satisfaits ?"
        subtitle="Parlez-nous de votre projet, nous vous répondons sous 24h."
      />
    </>
  )
}
