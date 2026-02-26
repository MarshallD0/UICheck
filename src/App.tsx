import { useState } from 'react'
import PrimaryButton from './components/PrimaryButton'
import SidebarMenu from './components/SidebarMenu'
import InfoCard from './components/InfoCard'
import ComponenteFooter from './components/Footer'
import Component from './components/Header'

function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard')

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'reportes', label: 'Reportes' },
    { id: 'ajustes', label: 'Ajustes' },
  ]

  const cards = [
    {
      categoria: 'categoria',
      titulo: 'Última misión de investigación en la EEI',
      descripcion:
        'La NASA lanzó desde Cabo Cañaveral a cuatro astronautas rumbo a la Estación Espacial Internacional a bordo de un Falcon 9 de SpaceX. Esta misión será una de las últimas en realizar investigaciones en la estación, ya que se acerca el fin de su ciclo operativo.',
      vistas: '1.2K',
      comentarios: '6',
    },
    {
      categoria: 'categoria',
      titulo: 'México presente en la NASA ',
      descripcion:
        'La Universidad Autónoma de Nuevo León (UANL) participa en programas de capacitación docente en exploración espacial en el Centro Espacial Houston. El objetivo es fortalecer la formación científica y tecnológica de maestros mexicanos en proyectos STEM vinculados al espacio.',
      vistas: '1.2K',
      comentarios: '6',
    },
    {
      categoria: 'categoria',
      titulo: 'La Luna como nuevo campo estratégico  ',
      descripcion:
        'Aunque Marte fue durante décadas el gran objetivo simbólico, ahora la atención se centra en la Luna. Estados Unidos y China compiten por recursos y ventajas estratégicas en el polo sur lunar, donde la presencia de agua podría impulsar una futura economía lunar.',
      vistas: '1.2K',
      comentarios: '6',
    },
  ]

  return (
      <div>
        <Component />
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[220px_1fr]">
        <aside className="rounded-xl bg-white p-4 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Menú</h2>
          <SidebarMenu items={menuItems} activeId={activeMenu} onSelect={setActiveMenu} />
        </aside>

        <main className="space-y-6">
          <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
            <h1 className="text-xl font-bold text-gray-900">Tarjetas informativas</h1>
            <PrimaryButton label="Nueva tarjeta" />
          </div>

          <section className="container mx-auto px-0 py-4">
            <div className="-m-4 flex flex-wrap">
              {cards.map((card) => (
                <div key={card.titulo} className="w-full p-4 lg:w-1/3">
                  <InfoCard
                    categoria={card.categoria}
                    titulo={card.titulo}
                    descripcion={card.descripcion}
                    vistas={card.vistas}
                    comentarios={card.comentarios}
                  />
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
    <ComponenteFooter />
  </div>
  )
}

export default App