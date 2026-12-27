import { formatearFecha } from '../utils/fechas.js'

const COLORES = {
  baja: 'text-bg-success',
  media: 'text-bg-warning',
  alta: 'text-bg-danger',
}

export default function TaskItem({ tarea, onAlternar, onBorrar, onEditar }) {
  const idCheck = `tarea-${tarea.id}`
  const claseTitulo = tarea.completada
    ? 'text-decoration-line-through text-body-secondary'
    : 'fw-medium'

  return (
    <li className="list-group-item d-flex flex-wrap align-items-center gap-3 py-3">
      <input
        type="checkbox"
        className="form-check-input mt-0"
        id={idCheck}
        checked={tarea.completada}
        onChange={() => onAlternar(tarea.id)}
      />
      <div className="flex-grow-1" style={{ flexBasis: '10rem' }}>
        <label htmlFor={idCheck} className={`titulo-tarea ${claseTitulo}`}>
          {tarea.titulo}
        </label>
        {tarea.fecha && (
          <small className="d-block text-body-secondary">Límite: {formatearFecha(tarea.fecha)}</small>
        )}
      </div>
      <span className={`badge ${COLORES[tarea.prioridad]}`}>{tarea.prioridad}</span>
      <div className="d-flex gap-2 ms-auto">
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          onClick={() => onEditar(tarea)}
          aria-label={`Editar ${tarea.titulo}`}
        >
          Editar
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onBorrar(tarea)}
          aria-label={`Eliminar ${tarea.titulo}`}
        >
          Eliminar
        </button>
      </div>
    </li>
  )
}