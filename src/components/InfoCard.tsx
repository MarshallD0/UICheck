type InfoCardProps = {
  categoria: string
  titulo: string
  descripcion: string
  vistas: string
  comentarios: string
}

function InfoCard({ categoria, titulo, descripcion, vistas, comentarios }: InfoCardProps) {
  return (
    <article className="relative h-full overflow-hidden rounded-lg bg-gray-100/75 px-8 pt-16 pb-24 text-center">
      <h2 className="mb-1 text-xs font-medium tracking-widest text-gray-400">{categoria}</h2>
      <h3 className="mb-3 text-xl font-medium text-gray-900 sm:text-2xl">{titulo}</h3>
      <p className="mb-3 leading-relaxed text-gray-600">{descripcion}</p>

      <a
        href="#"
        className="inline-flex items-center text-indigo-500 transition hover:text-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Ver más
        <svg className="ml-2 h-4 w-4" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="M12 5l7 7-7 7" />
        </svg>
      </a>

      <div className="absolute bottom-0 left-0 mt-2 flex w-full justify-center py-4 leading-none text-center">
        <span className="mr-3 inline-flex items-center border-r-2 border-gray-200 py-1 pr-3 text-sm leading-none text-gray-400">
          <svg className="mr-1 h-4 w-4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {vistas} 
        </span>
        <span className="inline-flex items-center text-sm leading-none text-gray-400">
          <svg className="mr-1 h-4 w-4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
          </svg>
          {comentarios}
        </span>
      </div>
    </article>
  )
}

export default InfoCard
