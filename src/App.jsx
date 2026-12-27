import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

const TAREAS_EJEMPLO = [
  { id: '1', titulo: 'Preparar la memoria del ejercicio', prioridad: 'alta', fecha: '2027-01-04', completada: false },
  { id: '2', titulo: 'Repasar los hooks de React', prioridad: 'media', fecha: '2027-01-02', completada: false },
  { id: '3', titulo: 'Ordenar los apuntes', prioridad: 'baja', fecha: '', completada: true },
]

export default function App() {
  const [tareas, setTareas] = useState(TAREAS_EJEMPLO)

  function anadirTarea(datos) {
    const nueva = { ...datos, id: crypto.randomUUID(), completada: false }
    setTareas([...tareas, nueva])
  }

  function alternarCompletada(id) {
    setTareas(tareas.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)))
  }

  const pendientes = tareas.filter((t) => !t.completada).length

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
            <TaskForm onGuardar={anadirTarea} />
          </section>
          <section className="col-12 col-lg-8">
            <TaskList tareas={tareas} onAlternar={alternarCompletada} />
          </section>
        </div>
      </main>
    </>
  )
}