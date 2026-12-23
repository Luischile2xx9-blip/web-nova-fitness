import { Check, Sparkles } from 'lucide-react'
import { buildWhatsAppUrl, novaData } from '../data/novaFitness'
import { WhatsAppIcon } from './SocialIcons'

export default function Planes() {
  const { planes } = novaData

  return (
    <section
      id="planes"
      aria-labelledby="planes-title"
      className="border-b border-white/10 bg-carbon-900 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-fuchsia-nova uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold-nova" />
            <span>Planes y Membresías</span>
          </span>
          <h2
            id="planes-title"
            className="mt-3 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
          >
            Elige tu plan y empieza hoy sin pagar matrícula
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Valores en pesos chilenos (CLP). Todos los planes incluyen uso libre de máquinas en un
            ambiente cómodo y seguro.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {planes.map((plan) => {
            const whatsappHref = buildWhatsAppUrl(plan.whatsappMensaje)

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  plan.destacado
                    ? 'border-gold-bright/70 bg-gradient-to-b from-carbon-800 to-carbon-950 shadow-xl shadow-gold-nova/10 ring-1 ring-gold-bright/40'
                    : 'border-white/10 bg-carbon-950/90 hover:border-fuchsia-nova/45'
                }`}
              >
                {plan.destacado && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-gold-nova via-gold-bright to-fuchsia-nova"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-white">
                      {plan.nombre}
                    </h3>
                    {plan.etiqueta && (
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase ${
                          plan.destacado
                            ? 'bg-gold-bright text-carbon-950'
                            : 'border border-fuchsia-nova/35 bg-fuchsia-nova/15 text-fuchsia-nova'
                        }`}
                      >
                        {plan.destacado && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                        <span>{plan.etiqueta}</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span
                      className={`font-display text-4xl font-black tracking-tight ${
                        plan.destacado ? 'text-gold-bright' : 'text-white'
                      }`}
                    >
                      {plan.precio}
                    </span>
                    <span className="text-sm font-medium text-zinc-400">{plan.periodo}</span>
                  </div>

                  {plan.subtexto && (
                    <p className="mt-1.5 text-sm font-semibold text-gold-soft/90">
                      {plan.subtexto}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-zinc-300">
                    {plan.detalles.map((detalle) => (
                      <li key={detalle} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.destacado ? 'text-gold-bright' : 'text-fuchsia-nova'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{detalle}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition-all ${
                    plan.destacado
                      ? 'bg-gradient-to-r from-gold-nova to-gold-bright text-carbon-950 shadow-lg shadow-gold-nova/20 hover:brightness-105'
                      : 'bg-gradient-to-r from-magenta-nova to-fuchsia-nova text-white shadow-md shadow-magenta-nova/20 hover:opacity-95'
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Inscribirme por WhatsApp</span>
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
