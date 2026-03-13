import type { Metadata } from 'next'
import { DM_Serif_Display, Space_Grotesk } from 'next/font/google'
import './globals.css'
import NavBar from '@/components/NavBar'
import SiteFooter from '@/components/SiteFooter'
import MobileBottomBar from '@/components/MobileBottomBar'

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: {
    default: 'Paysages Mercier — Paysagiste créateur | Ouest Lyonnais',
    template: '%s | Paysages Mercier',
  },
  description: 'Paysagiste créateur dans l\'Ouest Lyonnais. Création de jardins, terrasses, piscines et entretien. 14 ans d\'expérience, certifié Qualipaysage. Devis gratuit.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Paysages Mercier — Paysagiste créateur',
    description: 'Création de jardins, terrasses et piscines dans l\'Ouest Lyonnais. Site démo par portfolio.',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/images/hero-jardin.webp', width: 1920, height: 1080, alt: 'Jardin paysager par Paysages Mercier' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paysages Mercier — Paysagiste créateur',
    description: 'Création de jardins, terrasses et piscines dans l\'Ouest Lyonnais.',
    images: ['/images/hero-jardin.webp'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={`${dmSerif.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {/* Skip to content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-6 focus:py-3 focus:rounded-full focus:font-semibold focus:shadow-lg"
        >
          Aller au contenu principal
        </a>
        <NavBar />
        <main id="main-content" className="pb-24 md:pb-0">
          {children}
        </main>
        <SiteFooter />
        <MobileBottomBar />
      </body>
    </html>
  )
}
