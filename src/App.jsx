import { useState } from 'react'
import { useEffect } from 'react'
import Filters from './components/Filters.jsx'
import ConfirmModal from './components/ConfirmModal.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import { cargarTareas, guardarTareas } from './utils/almacen.js'
import { ordenarTareas } from './utils/ordenar.js'

export default function App() {
  const [tareas, setTareas] = useState(() => cargarTareas())
  const [filtro, setFiltro] = useState('todas')
  const [orden, setOrden] = useState('creacion')
  const [tareaABorrar, setTareaABorrar] = useState(null)
  const [tareaEditando, setTareaEditando] = useState(null)

  useEffect(() => {
    guardarTareas(tareas)
  }, [tareas])

  function anadirTarea(datos) {
    const nueva = { ...datos, id: crypto.randomUUID(), completada: false }
    setTareas([...tareas, nueva])
  }

  function guardarEdicion(datos) {
    setTareas(tareas.map((t) => (t.id === tareaEditando.id ? { ...t, ...datos } : t)))
    setTareaEditando(null)
  }

  function alternarCompletada(id) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)))
  }

  function confirmarBorrado() {
    setTareas(tareas.filter((t) => t.id !== tareaABorrar.id))
    if (tareaEditando?.id === tareaABorrar.id) setTareaEditando(null)
    setTareaABorrar(null)
  }

  const pendientes = tareas.filter((t) => !t.completada).length
  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === 'pendientes') return !t.completada
    if (filtro === 'completadas') return t.completada
    return true
  })
  const tareasVisibles = ordenarTareas(tareasFiltradas, orden)

  return (
    <>
      <header className="bg-primary text-white py-4 mb-4">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <h1 className="h3 mb-0">Gestor de tareas</h1>
          <span className="badge text-bg-light fs-6" aria-live="polite">
            {pendientes === 1 ? '1 pendiente' : `${pendientes} pendientes`}
          </span>
        </div>
      </header>

      <main className="container pb-5">
        <div className="row g-4">
          <section className="col-12 col-lg-4">
            {/* Al cambiar la key, React crea el formulario de nuevo con los datos de esa tarea */}
            <TaskForm
              key={tareaEditando?.id ?? 'nueva'}
              tarea={tareaEditando}
              onGuardar={tareaEditando ? guardarEdicion : anadirTarea}
              onCancelar={() => setTareaEditando(null)}
            />
          </section>
          <section className="col-12 col-lg-8">
            <Filters
              filtro={filtro}
              onCambiarFiltro={setFiltro}
              orden={orden}
              onCambiarOrden={setOrden}
            />
            <TaskList
              tareas={tareasVisibles}
              onAlternar={alternarCompletada}
              onBorrar={setTareaABorrar}
              onEditar={setTareaEditando}
            />
          </section>
        </div>
      </main>

      {tareaABorrar && (
        <ConfirmModal
          titulo="Eliminar tarea"
          mensaje={`¿Seguro que quieres eliminar «${tareaABorrar.titulo}»?`}
          onConfirmar={confirmarBorrado}
          onCancelar={() => setTareaABorrar(null)}
        />
      )}
    </>
  )
}