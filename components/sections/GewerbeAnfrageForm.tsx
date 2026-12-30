'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, CheckCircle, ChevronDown, Phone } from 'lucide-react'
import { gewerbeAnfrageSchema, type GewerbeAnfrageData } from '@/lib/validators'
import Button from '@/components/ui/Button'
import { cn } from '@/components/ui/cn'
import { SITE } from '@/lib/constants'

const inputClass = cn(
  'w-full border border-border rounded-xl px-4 py-3 text-charcoal bg-white',
  'focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all duration-200',
  'placeholder:text-muted/60'
)

const labelClass = 'block text-sm font-semibold text-charcoal mb-1.5'
const errorClass = 'text-sm text-red-600 mt-1'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className={errorClass} role="alert">
      {message}
    </p>
  )
}

const OBJEKTART_OPTIONS = [
  { value: 'hausverwaltung', label: 'Hausverwaltung / WEG' },
  { value: 'gewerbe', label: 'Gewerbeimmobilie' },
  { value: 'einzelhandel', label: 'Einzelhandel' },
  { value: 'soziale-einrichtung', label: 'Soziale Einrichtung' },
  { value: 'sonstiges', label: 'Sonstiges' },
]

const LEISTUNGEN_OPTIONS = [
  'Regelmäßige Grün- und Außenanlagenpflege',
  'Einmalige Pflegearbeiten',
  'Ganzjähriger Pflegevertrag',
  'Winterdienst',
]

export default function GewerbeAnfrageForm() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  useEffect(() => {
    function checkHash() {
      if (window.location.hash === '#anfrage') setOpen(true)
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)
    return () => window.removeEventListener('hashchange', checkHash)
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GewerbeAnfrageData>({
    resolver: zodResolver(gewerbeAnfrageSchema),
    defaultValues: { leistungen: [] },
  })

  async function onSubmit(data: GewerbeAnfrageData) {
    setServerError(null)

    const formData = new FormData()
    formData.append('unternehmen', data.unternehmen)
    formData.append('ansprechpartner', data.ansprechpartner)
    formData.append('telefon', data.telefon)
    formData.append('email', data.email)
    formData.append('objektstandort', data.objektstandort)
    formData.append('objektart', data.objektart ?? '')
    data.leistungen.forEach((l) => formData.append('leistungen[]', l))
    formData.append('weitereInfos', data.weitereInfos ?? '')

    const res = await fetch('/gewerbe-anfrage.php', {
      method: 'POST',
      body: formData,
    })
    if (res.ok) {
      setSubmitted(true)
    } else {
      setServerError('Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder rufen Sie uns direkt an.')
    }
  }

  return (
    <section id="anfrage" className="section-padding scroll-mt-20 bg-green-800">
      <div className="container-max max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2 text-center">
          Jetzt individuelles Angebot anfordern
        </h2>
        <p className="text-green-100 leading-relaxed mb-2 text-center">
          Sie suchen einen zuverlässigen Dienstleister für die Gartenpflege, Außenanlagenpflege oder den Winterdienst Ihrer Immobilien?
        </p>
        <p className="text-green-100 leading-relaxed mb-8 text-center">
          Teilen Sie uns mit, welche Leistungen Sie benötigen. Die weiteren Details besprechen wir persönlich mit Ihnen am Telefon oder bei einer gemeinsamen Objektbesichtigung vor Ort. Anschließend erhalten Sie ein individuell abgestimmtes, unverbindliches Angebot.
        </p>

        {!open ? (
          <div className="flex justify-center">
            <Button type="button" variant="white" size="lg" onClick={() => setOpen(true)} className="gap-2">
              Kostenloses Angebot anfordern
              <ChevronDown size={18} aria-hidden="true" />
            </Button>
          </div>
        ) : (
        <div className="bg-white rounded-3xl shadow-card border border-border p-6 sm:p-10">
          {!submitted && (
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-charcoal transition-colors"
              >
                Formular schließen
                <ChevronDown size={16} className="rotate-180" aria-hidden="true" />
              </button>
            </div>
          )}
          {submitted ? (
            <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle size={32} className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-charcoal">Vielen Dank für Ihre Anfrage!</h3>
              <p className="text-muted max-w-sm">
                Wir melden uns schnellstmöglich bei Ihnen.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
              {/* Unternehmen */}
              <div>
                <label htmlFor="unternehmen" className={labelClass}>
                  Unternehmen / Hausverwaltung <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="unternehmen"
                  type="text"
                  placeholder="Unternehmensname"
                  className={cn(inputClass, errors.unternehmen && 'border-red-400 focus:ring-red-400')}
                  aria-invalid={!!errors.unternehmen}
                  aria-describedby={errors.unternehmen ? 'unternehmen-error' : undefined}
                  {...register('unternehmen')}
                />
                <FieldError id="unternehmen-error" message={errors.unternehmen?.message} />
              </div>

              {/* Ansprechpartner + Telefon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ansprechpartner" className={labelClass}>
                    Ansprechpartner <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="ansprechpartner"
                    type="text"
                    autoComplete="name"
                    placeholder="Vor- und Nachname"
                    className={cn(inputClass, errors.ansprechpartner && 'border-red-400 focus:ring-red-400')}
                    aria-invalid={!!errors.ansprechpartner}
                    aria-describedby={errors.ansprechpartner ? 'ansprechpartner-error' : undefined}
                    {...register('ansprechpartner')}
                  />
                  <FieldError id="ansprechpartner-error" message={errors.ansprechpartner?.message} />
                </div>
                <div>
                  <label htmlFor="telefon" className={labelClass}>
                    Telefonnummer <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="telefon"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Telefonnummer"
                    className={cn(inputClass, errors.telefon && 'border-red-400 focus:ring-red-400')}
                    aria-invalid={!!errors.telefon}
                    aria-describedby={errors.telefon ? 'telefon-error' : undefined}
                    {...register('telefon')}
                  />
                  <FieldError id="telefon-error" message={errors.telefon?.message} />
                </div>
              </div>

              {/* E-Mail + Objektstandort */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className={labelClass}>
                    E-Mail-Adresse <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="E-Mail-Adresse"
                    className={cn(inputClass, errors.email && 'border-red-400 focus:ring-red-400')}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    {...register('email')}
                  />
                  <FieldError id="email-error" message={errors.email?.message} />
                </div>
                <div>
                  <label htmlFor="objektstandort" className={labelClass}>
                    Objektstandort <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="objektstandort"
                    type="text"
                    placeholder="PLZ / Ort"
                    className={cn(inputClass, errors.objektstandort && 'border-red-400 focus:ring-red-400')}
                    aria-invalid={!!errors.objektstandort}
                    aria-describedby={errors.objektstandort ? 'objektstandort-error' : undefined}
                    {...register('objektstandort')}
                  />
                  <FieldError id="objektstandort-error" message={errors.objektstandort?.message} />
                </div>
              </div>

              {/* Objektart */}
              <div>
                <label htmlFor="objektart" className={labelClass}>
                  Objektart <span className="text-muted font-normal">(optional)</span>
                </label>
                <div className="relative">
                  <select
                    id="objektart"
                    className={cn(inputClass, 'appearance-none pr-10')}
                    {...register('objektart')}
                  >
                    <option value="">Bitte auswählen</option>
                    {OBJEKTART_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" aria-hidden="true" />
                </div>
              </div>

              {/* Gewünschte Leistungen */}
              <div>
                <label className={labelClass}>
                  Gewünschte Leistungen <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <div className="flex flex-col gap-2">
                  {LEISTUNGEN_OPTIONS.map((option) => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        value={option}
                        className="w-4 h-4 accent-green-600 shrink-0"
                        {...register('leistungen')}
                      />
                      <span className="text-charcoal text-sm">{option}</span>
                    </label>
                  ))}
                </div>
                <FieldError id="leistungen-error" message={errors.leistungen?.message} />
              </div>

              {/* Weitere Informationen */}
              <div>
                <label htmlFor="weitereInfos" className={labelClass}>
                  Weitere Informationen zum Objekt <span className="text-muted font-normal">(optional)</span>
                </label>
                <textarea
                  id="weitereInfos"
                  rows={4}
                  placeholder="Beschreiben Sie kurz Ihren Bedarf."
                  className={cn(inputClass, 'resize-none')}
                  {...register('weitereInfos')}
                />
              </div>

              {/* Datenschutz */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 accent-green-600 shrink-0"
                    aria-invalid={!!errors.datenschutz}
                    aria-describedby={errors.datenschutz ? 'datenschutz-error' : undefined}
                    {...register('datenschutz')}
                  />
                  <span className="text-sm text-muted group-hover:text-charcoal transition-colors">
                    Ich habe die{' '}
                    <a href="/datenschutz" className="text-green-700 underline hover:text-green-800">
                      Datenschutzerklärung
                    </a>{' '}
                    zur Kenntnis genommen. <span className="text-red-500" aria-hidden="true">*</span>
                  </span>
                </label>
                <FieldError id="datenschutz-error" message={errors.datenschutz?.message} />
              </div>

              {serverError && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3" role="alert">
                  {serverError}
                </p>
              )}

              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full mt-2">
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    Wird gesendet …
                  </>
                ) : (
                  'Kostenloses Angebot anfordern'
                )}
              </Button>

              <p className="text-xs text-muted text-center -mt-2">* Pflichtfelder</p>
            </form>
          )}
        </div>
        )}

        <a
          href={`tel:${SITE.phone.replace(/\s/g, '')}`}
          className="mt-8 flex items-center justify-center gap-2 text-white font-semibold hover:text-green-200 transition-colors duration-200"
        >
          <Phone size={18} aria-hidden="true" />
          {SITE.phone}
        </a>
      </div>
    </section>
  )
}
