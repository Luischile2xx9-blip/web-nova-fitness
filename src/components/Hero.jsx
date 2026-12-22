import { ArrowDownRight, CheckCircle2, MapPin } from 'lucide-react'
import { novaData } from '../data/novaFitness'
import NovaLogo from './NovaLogo'
import { WhatsAppIcon } from './SocialIcons'

export default function Hero() {
  const { marca, beneficios, contacto } = novaData

  return (
    <section
      id="inicio"
      aria-labelledby="hero-nova-title"
      className="relative isolate overflow-hidden border-b border-white/10 bg-carbon-950 py-14 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="bg-nova-mesh pointer-events-none absolute inset-0 -z-20" />
      <div
        aria-hidden="true"
        className="bg-nova-grid pointer-events-none absolute inset-0 -z-10 opacity-75 [mask-image:linear-gradient(to_bottom,white_35%,transparent_100%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Logo protagonista */}
          <NovaLogo size="hero" className="ring-2 ring-gold-bright/90" />

          {/* Ubicación Tiltil, RM */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-nova/40 bg-carbon-900/85 px-4 py-1.5 text-xs font-bold tracking-widest text-gold-bright uppercase shadow-sm">
            <MapPin className="h-3.5 w-3.5 text-fuchsia-nova" aria-hidden="true" />
            <span>{marca.ciudadBadge} · {contacto.direccionCorta}</span>
          </div>

          {/* Título */}
          <h1
            id="hero-nova-title"
            className="mt-5 font-display text-4xl leading-[1.06] font-black tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            Nova<span className="bg-gradient-to-r from-gold-bright via-gold-nova to-fuchsia-nova bg-clip-text text-transparent">Fitness</span>{' '}
            <span className="text-fuchsia-nova">GYM</span>
          </h1>

          {/* Lema */}
          <p className="mt-4 font-display text-sm font-extrabold tracking-[0.22em] text-gold-soft uppercase sm:text-base">
            {marca.lema}
          </p>

          {/* Bajada comercial */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {marca.descripcionHero}
          </p>

          {/* Chips de beneficios */}
          <ul
            aria-label="Beneficios principales"
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          >
            {beneficios.map((beneficio) => (
              <li
                key={beneficio}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-carbon-900/90 px-3.5 py-2 text-xs font-semibold text-zinc-100 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-fuchsia-nova" aria-hidden="true" />
                <span>{beneficio}</span>
              </li>
            ))}
          </ul>

          {/* Botones principales */}
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#planes"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-magenta-nova to-fuchsia-nova px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-magenta-nova/30 transition-transform hover:scale-[1.01] sm:text-base"
            >
              <span>Ver Planes</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={contacto.whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gold-nova/50 bg-carbon-900/85 px-7 py-3.5 text-sm font-bold text-gold-bright transition-colors hover:border-gold-bright hover:bg-carbon-800 sm:text-base"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
