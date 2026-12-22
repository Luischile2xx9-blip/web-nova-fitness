import { ArrowUpRight, MapPin } from 'lucide-react'
import { novaData } from '../data/novaFitness'
import NovaLogo from './NovaLogo'
import { InstagramIcon, WhatsAppIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const { marca, navegacion, contacto } = novaData

  return (
    <footer className="bg-carbon-950 text-zinc-300">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-gold-nova via-fuchsia-nova to-gold-bright"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <NovaLogo size="md" />
              <div>
                <p className="font-display text-lg font-extrabold text-white">{marca.nombre}</p>
                <p className="text-xs font-bold tracking-widest text-gold-bright uppercase">
                  {marca.lema}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-zinc-400">
              Gimnasio en Tiltil con uso libre de máquinas, sin matrícula y entrenamiento
              personalizado.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-extrabold tracking-[0.18em] text-gold-bright uppercase">
              Secciones
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {navegacion.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-xs font-extrabold tracking-[0.18em] text-gold-bright uppercase">
              Contacto Directo
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={contacto.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-nova" aria-hidden="true" />
                  <span>{contacto.direccion}</span>
                </a>
              </li>
              <li>
                <a
                  href={contacto.whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-fuchsia-nova" />
                  <span>WhatsApp: {contacto.whatsappDisplay}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={contacto.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-gold-nova/60 hover:bg-white/10"
                >
                  <InstagramIcon className="h-4 w-4 text-gold-bright" />
                  <span>Instagram {contacto.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {marca.nombre}. Todos los derechos reservados.
          </p>
          <p>Barros Arana #620 · Tiltil, Región Metropolitana</p>
        </div>
      </div>
    </footer>
  )
}
