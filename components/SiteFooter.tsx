import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import LeafLogo from './LeafLogo'
import { company, services, navigation } from '@/lib/data'

export default function SiteFooter() {
  return (
    <footer className="bg-charcoal">
      {/* Terracotta top line */}
      <div className="h-0.5 bg-accent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company info */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <LeafLogo size={28} color="#C4663E" />
              <p className="font-sans font-bold text-sm tracking-[0.25em] uppercase text-white">
                PAYSAGES MERCIER
              </p>
            </div>
            <p className="text-warm/70 text-sm leading-relaxed mb-6">
              Paysagiste créateur dans l&apos;Ouest Lyonnais. Création de jardins, terrasses, piscines et entretien depuis {company.founded}.
            </p>
            <div className="space-y-3">
              <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-warm/70 hover:text-accent transition-colors text-sm">
                <Phone size={16} />
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-warm/70 hover:text-accent transition-colors text-sm">
                <Mail size={16} />
                {company.email}
              </a>
              <div className="flex items-center gap-3 text-warm/70 text-sm">
                <MapPin size={16} className="shrink-0" />
                {company.address}
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4">Liens rapides</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-warm/70 hover:text-accent transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className="text-warm/70 hover:text-accent transition-colors text-sm">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-warm/40 text-sm text-center">
            &copy; {new Date().getFullYear()} {company.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
