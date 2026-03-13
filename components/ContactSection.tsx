'use client'

import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import ContactForm from './ContactForm'
import ScrollAnimator from './ScrollAnimator'
import { company } from '@/lib/data'

const infos = [
  {
    icon: MapPin,
    label: 'Adresse',
    value: company.address,
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: company.phone,
    href: `tel:${company.phone.replace(/\s/g, '')}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lundi – Vendredi : 7h30 – 18h',
  },
]

export default function ContactSection() {
  return (
    <section className="py-0 lg:py-20">
      <div className="flex flex-col lg:flex-row">
        {/* Left image — edge to edge */}
        <ScrollAnimator variant="slideLeft" className="w-full lg:w-[45%]">
          <div className="h-64 lg:h-auto lg:min-h-[600px]">
            <img
              src="/images/equipe-mercier.webp"
              alt="L'équipe Paysages Mercier sur un chantier"
              className="w-full h-full object-cover"
            />
          </div>
        </ScrollAnimator>

        {/* Right — form + info */}
        <ScrollAnimator variant="slideRight" className="w-full lg:w-[55%]">
          <div className="px-6 sm:px-8 lg:px-16 py-12 lg:py-16">
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mb-8">Décrivez votre projet</h2>
            <ContactForm />

            {/* Contact info */}
            <div className="mt-12 pt-8 border-t border-stone">
              <h3 className="font-serif text-xl text-charcoal mb-6">Nos coordonnées</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {infos.map((info) => {
                  const Icon = info.icon
                  const content = (
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon size={16} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-text-light mb-0.5">{info.label}</p>
                        <p className="text-sm font-medium text-charcoal">{info.value}</p>
                      </div>
                    </div>
                  )

                  if ('href' in info && info.href) {
                    return (
                      <a key={info.label} href={info.href} className="hover:opacity-80 transition-opacity">
                        {content}
                      </a>
                    )
                  }

                  return <div key={info.label}>{content}</div>
                })}
              </div>
            </div>
          </div>
        </ScrollAnimator>
      </div>
    </section>
  )
}
