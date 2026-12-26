import { formatearFecha } from '../utils/fechas.js'

const COLORES = {
  baja: 'text-bg-success',
  media: 'text-bg-warning',
  alta: 'text-bg-danger',
}

export default function TaskItem({ tarea }) {
  return (
    <li className="list-group-item d-flex align-items-center gap-3 py-3">
      <div className="flex-grow-1">
        <span className="titulo-tarea fw-medium">{tarea.titulo}</span>
        {tarea.fecha && (
          <small className="d-block text-body-secondary">Límite: {formatearFecha(tarea.fecha)}</small>
        )}
      </div>
      <span className={`badge ${COLORES[tarea.prioridad]}`}>{tarea.prioridad}</span>
    </li>
  )
}