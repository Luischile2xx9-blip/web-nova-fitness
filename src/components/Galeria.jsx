import { useState } from 'react'
import { Camera } from 'lucide-react'
import { novaData } from '../data/novaFitness'

function GaleriaCard({ item }) {
  const [imgError, setImgError] = useState(false)
  const mostrarFoto = Boolean(item.imagen && item.imagen.trim() && !imgError)

  return (
    <figure className="group overflow-hidden rounded-2xl border border-white/10 bg-carbon-950 transition-colors hover:border-gold-nova/40">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {mostrarFoto ? (
          <img
            src={item.imagen}
            alt={item.titulo}
            onError={() => setImgError(true)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="bg-nova-grid relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-carbon-900 via-carbon-950 to-carbon-900 p-6 text-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t-2 border-l-2 border-gold-nova/40"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 bottom-3.5 h-3.5 w-3.5 border-r-2 border-b-2 border-fuchsia-nova/45"
            />

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gold-bright">
              <Camera className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-3 font-display text-sm font-bold text-white">{item.titulo}</p>
            <p className="mt-1 text-xs text-zinc-400">Foto real pendiente</p>
            <code className="mt-2.5 rounded-md border border-white/10 bg-black/40 px-2 py-0.5 text-[11px] text-zinc-400">
              public{item.archivoSugerido}
            </code>
          </div>
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-3">
        <div>
          <p className="font-display text-sm font-bold text-white">{item.titulo}</p>
          <p className="text-xs text-zinc-400">{item.subtitulo}</p>
        </div>
      </figcaption>
    </figure>
  )
}

export default function Galeria() {
  const { galeria } = novaData

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="border-b border-white/10 bg-carbon-900 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-fuchsia-nova uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold-nova" />
            <span>Nuestras Instalaciones</span>
          </span>
          <h2
            id="galeria-title"
            className="mt-3 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
          >
            Conoce nuestro gimnasio Nova Fitness
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Espacio preparado para cargar las fotografías reales del gimnasio directamente desde{' '}
            <code className="rounded bg-white/8 px-1.5 py-0.5 text-xs text-gold-soft">
              public/galeria/
            </code>
            .
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galeria.map((item) => (
            <GaleriaCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
