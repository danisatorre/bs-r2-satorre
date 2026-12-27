const PESO = { alta: 0, media: 1, baja: 2 }

export function ordenarTareas(tareas, orden) {
  const copia = [...tareas]
  if (orden === 'prioridad') {
    copia.sort((a, b) => PESO[a.prioridad] - PESO[b.prioridad])
  }
  if (orden === 'fecha') {
    // Las tareas sin fecha van al final
    copia.sort((a, b) => (a.fecha || '9999').localeCompare(b.fecha || '9999'))
  }
  return copia
}