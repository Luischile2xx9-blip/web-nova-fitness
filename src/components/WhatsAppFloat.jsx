import { novaData } from '../data/novaFitness'
import { WhatsAppIcon } from './SocialIcons'

export default function WhatsAppFloat() {
  const { contacto } = novaData

  return (
    <a
      href={contacto.whatsappGeneralUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Consultar por WhatsApp al ${contacto.whatsappDisplay}`}
      className="fixed right-4 bottom-4 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-tr from-magenta-nova to-fuchsia-nova text-white shadow-xl shadow-magenta-nova/35 ring-2 ring-gold-bright/60 transition-transform hover:scale-105 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  )
}
