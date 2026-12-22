import Footer from './components/Footer'
import Galeria from './components/Galeria'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Pagos from './components/Pagos'
import Personalizado from './components/Personalizado'
import Planes from './components/Planes'
import UbicacionHorariosFaq from './components/UbicacionHorariosFaq'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  return (
    <div className="min-h-screen bg-carbon-950 text-white">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-gold-bright focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-carbon-950"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal">
        <Hero />
        <Planes />
        <Personalizado />
        <Galeria />
        <Pagos />
        <UbicacionHorariosFaq />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
