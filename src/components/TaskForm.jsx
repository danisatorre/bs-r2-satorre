import { useState } from 'react'

const VACIO = { titulo: '', prioridad: 'media', fecha: '' }
const MINIMO_TITULO = 3

// Gestionar los mensajes de error
function validarTitulo(titulo) {
  const limpio = titulo.trim()
  if (limpio === '') return 'El título es obligatorio.'
  if (limpio.length < MINIMO_TITULO) return `Escribe al menos ${MINIMO_TITULO} caracteres.`
  return ''
}

export default function TaskForm({ tarea, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(
    tarea ? { titulo: tarea.titulo, prioridad: tarea.prioridad, fecha: tarea.fecha } : VACIO,
  )
  const [enviado, setEnviado] = useState(false)

  const error = validarTitulo(datos.titulo)
  const mostrarError = enviado && error !== ''

  function cambiarCampo(evento) {
    const { name, value } = evento.target
    setDatos({ ...datos, [name]: value })
  }

  function enviar(evento) {
    evento.preventDefault()
    setEnviado(true)
    if (error) return
    onGuardar({ ...datos, titulo: datos.titulo.trim() })
    setDatos(VACIO)
    setEnviado(false)
  }

  return (
    <form className="card card-body shadow-sm" onSubmit={enviar} noValidate>
      <h2 className="h5">{tarea ? 'Editar tarea' : 'Nueva tarea'}</h2>

      <div className="mb-3">
        <label htmlFor="titulo" className="form-label">Título</label>
        <input
          type="text"
          id="titulo"
          name="titulo"
          className={`form-control ${mostrarError ? 'is-invalid' : ''}`}
          aria-describedby="error-titulo"
          aria-invalid={mostrarError}
          value={datos.titulo}
          onChange={cambiarCampo}
        />
        <div id="error-titulo" className="invalid-feedback">{error}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="prioridad" className="form-label">Prioridad</label>
        <select
          id="prioridad"
          name="prioridad"
          className="form-select"
          value={datos.prioridad}
          onChange={cambiarCampo}
        >
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="fecha" className="form-label">Fecha límite</label>
        <input
          type="date"
          id="fecha"
          name="fecha"
          className="form-control"
          value={datos.fecha}
          onChange={cambiarCampo}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        {tarea ? 'Guardar cambios' : 'Añadir tarea'}
      </button>
      {tarea && (
        <button type="button" className="btn btn-link mt-2" onClick={onCancelar}>
          Cancelar edición
        </button>
      )}
    </form>
  )
}