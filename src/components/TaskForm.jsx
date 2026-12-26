import { useState } from 'react'

const VACIO = { titulo: '', prioridad: 'media', fecha: '' }

export default function TaskForm({ onGuardar }) {
  const [datos, setDatos] = useState(VACIO)

  function cambiarCampo(evento) {
    const { name, value } = evento.target
    setDatos({ ...datos, [name]: value })
  }

  function enviar(evento) {
    evento.preventDefault()
    onGuardar({ ...datos, titulo: datos.titulo.trim() })
    setDatos(VACIO)
  }

  return (
    <form className="card card-body shadow-sm" onSubmit={enviar}>
      <h2 className="h5">Nueva tarea</h2>

      <div className="mb-3">
        <label htmlFor="titulo" className="form-label">Título</label>
        <input
          type="text"
          id="titulo"
          name="titulo"
          className="form-control"
          value={datos.titulo}
          onChange={cambiarCampo}
        />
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

      <button type="submit" className="btn btn-primary">Añadir tarea</button>
    </form>
  )
}