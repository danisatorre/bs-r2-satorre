const FILTROS = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'pendientes', texto: 'Pendientes' },
  { valor: 'completadas', texto: 'Completadas' },
]

export default function Filters({ filtro, onCambiarFiltro }) {
  return (
    <div className="btn-group mb-3" role="group" aria-label="Filtrar tareas">
      {FILTROS.map(({ valor, texto }) => (
        <button
          key={valor}
          type="button"
          className={`btn ${filtro === valor ? 'btn-primary' : 'btn-outline-primary'}`}
          aria-pressed={filtro === valor}
          onClick={() => onCambiarFiltro(valor)}
        >
          {texto}
        </button>
      ))}
    </div>
  )
}