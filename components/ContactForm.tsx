'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

const projectTypes = [
  'Création de jardin',
  'Terrasse / Espace de vie',
  'Piscine / Bassin',
  'Clôture / Enrochement',
  'Entretien annuel',
  'Élagage / Abattage',
  'Autre',
]

type FormData = {
  name: string
  email: string
  phone: string
  project: string
  message: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Veuillez entrer votre nom'
  }

  if (!data.email.trim()) {
    errors.email = 'Veuillez entrer votre email'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Format d\u2019email invalide'
  }

  if (data.phone.trim() && !/^[\d\s+()./-]{6,20}$/.test(data.phone.trim())) {
    errors.phone = 'Format de téléphone invalide'
  }

  if (!data.project) {
    errors.project = 'Veuillez sélectionner un type de projet'
  }

  if (!data.message.trim()) {
    errors.message = 'Veuillez décrire votre projet'
  }

  return errors
}

const baseInput = 'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors bg-white'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    project: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState(false)

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (touched) {
      setErrors((prev) => {
        const updated = validate({ ...form, [field]: value })
        return { ...prev, [field]: updated[field] || undefined }
      })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const validationErrors = validate(form)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const inputClass = (field: keyof FormData) =>
    `${baseInput} ${errors[field] ? 'border-red-400' : 'border-stone'}`

  if (submitted) {
    return (
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send size={24} className="text-primary" />
        </div>
        <h3 className="text-xl font-serif text-charcoal mb-2">Message envoyé !</h3>
        <p className="text-text-light">
          Nous vous recontactons dans les 24h pour discuter de votre projet.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-2">
            Nom complet <span className="text-accent">*</span>
          </label>
          <input
            type="text"
            id="name"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className={inputClass('name')}
            placeholder="Jean Dupont"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-red-500 text-xs mt-1.5" role="alert">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-2">
            Email <span className="text-accent">*</span>
          </label>
          <input
            type="email"
            id="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={inputClass('email')}
            placeholder="jean@email.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-red-500 text-xs mt-1.5" role="alert">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-charcoal mb-2">
            Téléphone
          </label>
          <input
            type="tel"
            id="phone"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={inputClass('phone')}
            placeholder="06 12 34 56 78"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="text-red-500 text-xs mt-1.5" role="alert">{errors.phone}</p>
          )}
        </div>
        <div>
          <label htmlFor="project" className="block text-sm font-semibold text-charcoal mb-2">
            Type de projet <span className="text-accent">*</span>
          </label>
          <select
            id="project"
            value={form.project}
            onChange={(e) => handleChange('project', e.target.value)}
            className={inputClass('project')}
            aria-invalid={!!errors.project}
            aria-describedby={errors.project ? 'project-error' : undefined}
          >
            <option value="">Sélectionnez...</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.project && (
            <p id="project-error" className="text-red-500 text-xs mt-1.5" role="alert">{errors.project}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-2">
          Décrivez votre projet <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          value={form.message}
          onChange={(e) => handleChange('message', e.target.value)}
          className={`${inputClass('message')} resize-none`}
          placeholder="Surface du terrain, type d'aménagement souhaité, budget estimé, délais..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-red-500 text-xs mt-1.5" role="alert">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-b from-accent to-[#a8553a] hover:from-[#d4714a] hover:to-accent text-white font-bold px-10 py-4.5 rounded-full transition-all shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 hover:scale-[1.02] text-base"
      >
        <Send size={18} />
        Demander mon devis gratuit
      </button>
    </form>
  )
}
