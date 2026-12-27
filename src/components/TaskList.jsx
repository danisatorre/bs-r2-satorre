import TaskItem from './TaskItem.jsx'

export default function TaskList({ tareas, onAlternar, onBorrar, onEditar }) {
  if (tareas.length === 0) {
    return <p className="text-center text-body-secondary py-5 mb-0">No hay tareas que mostrar.</p>
  }

  return (
    <ul className="list-group shadow-sm">
      {tareas.map((tarea) => (
        <TaskItem
          key={tarea.id}
          tarea={tarea}
          onAlternar={onAlternar}
          onBorrar={onBorrar}
          onEditar={onEditar}
        />
      ))}
    </ul>
  )
}