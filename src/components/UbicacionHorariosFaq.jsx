import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Clock, MapPin } from 'lucide-react'
import { novaData } from '../data/novaFitness'
import { InstagramIcon, WhatsAppIcon } from './SocialIcons'

export default function UbicacionHorariosFaq() {
  const [openIndex, setOpenIndex] = useState(0)
  const { horarios, contacto, faq } = novaData

  return (
    <section
      id="ubicacion"
      aria-labelledby="ubicacion-title"
      className="border-b border-white/10 bg-carbon-900 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-fuchsia-nova uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold-nova" />
            <span>Horarios, Ubicación y Preguntas</span>
          </span>
          <h2
            id="ubicacion-title"
            className="mt-3 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
          >
            Encuéntranos en Tiltil y resuelve tus dudas
          </h2>
        </div>

        {/* Horarios + Ubicación */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Horarios */}
          <div className="rounded-2xl border border-white/10 bg-carbon-950 p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-nova/15 text-gold-bright">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-white">
                Horarios de atención
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-white/10">
              {horarios.bloques.map((bloque) => (
                <li
                  key={bloque.dia}
                  className="flex flex-col justify-between gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <span className="text-sm font-medium text-zinc-300">{bloque.dia}</span>
                  <span
                    className={`font-display text-sm font-extrabold ${
                      bloque.estado === 'pausa'
                        ? 'text-fuchsia-nova'
                        : bloque.estado === 'cerrado'
                          ? 'text-zinc-400'
                          : 'text-gold-bright'
                    }`}
                  >
                    {bloque.hora}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ubicación y canales */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-carbon-950 p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-nova/15 text-fuchsia-nova">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-white">Ubicación</h3>
              </div>

              <p className="mt-4 font-display text-lg font-bold text-white">
                {contacto.direccion}
              </p>
              <p className="mt-1.5 text-sm text-zinc-400">
                Acceso central en la comuna de Tiltil, Región Metropolitana.
              </p>

              <a
                href={contacto.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-gold-nova/50 bg-gold-nova/10 px-5 py-2.5 text-sm font-bold text-gold-bright transition-colors hover:bg-gold-nova/20"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Abrir en Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
              <a
                href={contacto.whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-carbon-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:border-fuchsia-nova/50"
              >
                <span className="inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 text-fuchsia-nova" />
                  <span>{contacto.whatsappDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>

              <a
                href={contacto.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between rounded-xl border border-white/10 bg-carbon-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:border-gold-nova/50"
              >
                <span className="inline-flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 text-gold-bright" />
                  <span>{contacto.instagramHandle}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* FAQ Acordeón interactivo */}
        <div id="faq" className="mt-12">
          <h3 className="font-display text-2xl font-black tracking-tight text-white">
            Preguntas frecuentes
          </h3>

          <div className="mt-5 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-carbon-950">
            {faq.map((item, idx) => {
              const abierto = openIndex === idx
              return (
                <div key={item.pregunta}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(abierto ? -1 : idx)}
                    aria-expanded={abierto}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] sm:px-6"
                  >
                    <span className="font-display text-sm font-bold text-white sm:text-base">
                      {item.pregunta}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold-bright transition-transform duration-200 ${
                        abierto ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {abierto && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-zinc-300 sm:px-6">
                      {item.respuesta}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
