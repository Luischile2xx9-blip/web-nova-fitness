import { useState } from 'react'
import { Building2, Check, Copy, CreditCard } from 'lucide-react'
import { novaData } from '../data/novaFitness'
import { WhatsAppIcon } from './SocialIcons'

export default function Pagos() {
  const [copiado, setCopiado] = useState(false)
  const { pagos, contacto } = novaData
  const { transferencia, presencial } = pagos

  const textoTransferencia = [
    `Titular: ${transferencia.titular}`,
    `RUT: ${transferencia.rut}`,
    `Banco / Entidad: ${transferencia.banco}`,
    `Tipo de cuenta: ${transferencia.tipoCuenta}`,
    `Número de cuenta: ${transferencia.numeroCuenta}`,
  ].join('\n')

  const copiarDatos = async () => {
    try {
      await navigator.clipboard.writeText(textoTransferencia)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = textoTransferencia
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiado(true)
    window.setTimeout(() => setCopiado(false), 2500)
  }

  return (
    <section
      id="pagos"
      aria-labelledby="pagos-title"
      className="border-b border-white/10 bg-carbon-950 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.18em] text-fuchsia-nova uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold-nova" />
            <span>Medios de Pago</span>
          </span>
          <h2
            id="pagos-title"
            className="mt-3 font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
          >
            Paga simple y activa tu plan al instante
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Elige transferencia bancaria o paga directamente en recepción al llegar al gimnasio.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Opción 1: Transferencia bancaria */}
          <div className="rounded-2xl border border-gold-nova/35 bg-carbon-900 p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-nova/15 text-gold-bright">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-bold tracking-wider text-gold-bright uppercase">
                    Opción 1
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Transferencia bancaria
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={copiarDatos}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  copiado
                    ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                    : 'border-gold-nova/50 bg-gold-nova/10 text-gold-bright hover:bg-gold-nova/20'
                }`}
              >
                {copiado ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copiar datos</span>
                  </>
                )}
              </button>
            </div>

            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/8 bg-carbon-950/80 px-4 py-3 sm:col-span-2">
                <dt className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Titular
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-white">{transferencia.titular}</dd>
              </div>
              <div className="rounded-xl border border-white/8 bg-carbon-950/80 px-4 py-3">
                <dt className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  RUT
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-bold text-white">
                  {transferencia.rut}
                </dd>
              </div>
              <div className="rounded-xl border border-white/8 bg-carbon-950/80 px-4 py-3">
                <dt className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Banco / Entidad
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-white">{transferencia.banco}</dd>
              </div>
              <div className="rounded-xl border border-white/8 bg-carbon-950/80 px-4 py-3">
                <dt className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Tipo de cuenta
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-white">
                  {transferencia.tipoCuenta}
                </dd>
              </div>
              <div className="rounded-xl border border-white/8 bg-carbon-950/80 px-4 py-3">
                <dt className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Número de cuenta
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-bold text-gold-bright">
                  {transferencia.numeroCuenta}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <a
                href={pagos.whatsappComprobanteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-magenta-nova to-fuchsia-nova px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-magenta-nova/20 transition-opacity hover:opacity-95 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Enviar comprobante por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Opción 2: Pago presencial en recepción */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-carbon-900 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-fuchsia-nova/15 text-fuchsia-nova">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-bold tracking-wider text-fuchsia-nova uppercase">
                    Opción 2
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    {presencial.titulo}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {presencial.descripcion}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
                {presencial.detalles.map((detalle) => (
                  <li key={detalle} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                      aria-hidden="true"
                    />
                    <span>{detalle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-carbon-950/80 p-4 text-xs text-zinc-300">
              <p className="font-bold text-white">Recepción NovaFitness GYM</p>
              <p className="mt-1 text-zinc-400">{contacto.direccion}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
