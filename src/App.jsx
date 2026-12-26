import TaskList from './components/TaskList.jsx'

const TAREAS_EJEMPLO = [
  { id: '1', titulo: 'Preparar la memoria del ejercicio', prioridad: 'alta', fecha: '2027-01-04', completada: false },
  { id: '2', titulo: 'Repasar los hooks de React', prioridad: 'media', fecha: '2027-01-02', completada: false },
  { id: '3', titulo: 'Ordenar los apuntes', prioridad: 'baja', fecha: '', completada: true },
]

export default function App() {

  return (
    <>
      <header className="bg-primary text-white py-4 mb-4">
        <div className="container">
          <h1 className="h3 mb-0">Gestor de tareas</h1>
        </div>
      </header>

      <main className="container pb-5">
        <TaskList tareas={TAREAS_EJEMPLO} />
      </main>
    </>
  )
}