import { Award, CheckCircle2, Dumbbell } from 'lucide-react'
import { novaData } from '../data/novaFitness'
import { WhatsAppIcon } from './SocialIcons'

export default function Personalizado() {
  const { personalizado } = novaData

  return (
    <section
      id="personalizado"
      aria-labelledby="personalizado-title"
      className="border-b border-white/10 bg-carbon-950 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-fuchsia-nova/30 bg-gradient-to-br from-carbon-900 via-carbon-950 to-carbon-900 p-6 shadow-2xl sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-nova/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold-nova/12 blur-3xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Izquierda: Detalle del programa */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-nova/40 bg-fuchsia-nova/15 px-3.5 py-1 text-xs font-extrabold tracking-widest text-fuchsia-nova uppercase">
                <Dumbbell className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{personalizado.etiqueta}</span>
              </span>

              <h2
                id="personalizado-title"
                className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
              >
                {personalizado.titulo}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                {personalizado.descripcion}
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {personalizado.incluye.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] p-3.5 text-sm text-zinc-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Derecha: Precio, entrenador y CTA */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-gold-nova/40 bg-carbon-950/90 p-6 shadow-xl sm:p-7">
                <p className="text-xs font-bold tracking-widest text-gold-bright uppercase">
                  Plan Personalizado Mensual
                </p>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-black text-white">
                    {personalizado.precio}
                  </span>
                  <span className="text-sm font-medium text-zinc-400">CLP / mes</span>
                </div>

                <p className="mt-2 text-sm font-semibold text-fuchsia-nova">
                  {personalizado.frecuencia}
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-carbon-900 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-nova/15 text-gold-bright">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        {personalizado.entrenador.nombre}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-300">
                        {personalizado.entrenador.titulo}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={personalizado.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-nova to-gold-bright px-5 py-3.5 text-sm font-extrabold text-carbon-950 shadow-lg shadow-gold-nova/20 transition-all hover:brightness-105"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Consultar cupos por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
