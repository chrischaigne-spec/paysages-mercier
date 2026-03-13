import Link from 'next/link'
import LeafLogo from '@/components/LeafLogo'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-sand relative overflow-hidden">
      {/* Leaf watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <LeafLogo size={400} color="#1B4D4A" />
      </div>

      <div className="text-center px-4 relative z-10">
        <p className="text-accent font-semibold text-sm mb-4 tracking-wide uppercase">Erreur 404</p>
        <h1 className="text-8xl font-serif text-charcoal mb-4">404</h1>
        <p className="text-xl text-text-light mb-10">Cette page n&apos;existe pas ou a été déplacée.</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-accent to-[#a8553a] hover:from-[#d4714a] hover:to-accent text-white font-bold px-10 py-4 rounded-full transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 text-base"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  )
}
