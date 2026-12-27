const FILTROS = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'pendientes', texto: 'Pendientes' },
  { valor: 'completadas', texto: 'Completadas' },
]

export default function Filters({ filtro, onCambiarFiltro, orden, onCambiarOrden }) {
  return (
    <div className="d-flex flex-wrap justify-content-between gap-3 mb-3">
      <div className="btn-group" role="group" aria-label="Filtrar tareas">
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
      <select
        className="form-select w-auto"
        aria-label="Ordenar tareas"
        value={orden}
        onChange={(e) => onCambiarOrden(e.target.value)}
      >
        <option value="creacion">Orden de creación</option>
        <option value="fecha">Fecha límite</option>
        <option value="prioridad">Prioridad</option>
      </select>
    </div>
  )
}