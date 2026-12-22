import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { novaData } from '../data/novaFitness'
import NovaLogo from './NovaLogo'
import { WhatsAppIcon } from './SocialIcons'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { marca, navegacion, contacto } = novaData

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-carbon-950/90 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-gold-nova via-fuchsia-nova to-gold-bright"
      />

      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group flex min-w-0 items-center gap-3 rounded-lg"
        >
          <NovaLogo
            size="sm"
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <div className="min-w-0">
            <span className="block truncate font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
              {marca.nombre}
            </span>
            <span className="block truncate text-[11px] font-semibold tracking-widest text-gold-bright uppercase">
              {marca.ciudadBadge}
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navegacion.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/6 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={contacto.whatsappGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-magenta-nova to-fuchsia-nova px-4 py-2 text-sm font-bold text-white shadow-md shadow-magenta-nova/25 transition-opacity hover:opacity-95 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil-nova"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="menu-movil-nova"
          className="border-t border-white/10 bg-carbon-950/98 px-4 pt-3 pb-5 shadow-2xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navegacion.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center rounded-lg px-3.5 text-base font-semibold text-zinc-100 transition-colors hover:bg-white/8 hover:text-gold-bright"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={contacto.whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-magenta-nova to-fuchsia-nova px-4 py-3 text-sm font-bold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Consultar por WhatsApp ({contacto.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
