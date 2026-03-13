'use client'

import { Phone, FileText } from 'lucide-react'
import { company } from '@/lib/data'

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-4 pointer-events-none">
      <div className="flex gap-3 bg-charcoal/95 backdrop-blur-md rounded-2xl p-3 shadow-2xl pointer-events-auto">
        <a
          href={`tel:${company.phone.replace(/\s/g, '')}`}
          className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 rounded-xl transition-colors text-sm"
        >
          <Phone size={18} />
          Appeler
        </a>
        <a
          href="/contact"
          className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-b from-accent to-[#a8553a] text-white font-bold py-4 rounded-xl shadow-md shadow-accent/20 text-sm"
        >
          <FileText size={18} />
          Mon devis gratuit
        </a>
      </div>
    </div>
  )
}
