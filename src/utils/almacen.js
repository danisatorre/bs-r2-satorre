const CLAVE = 'bs-r2-satorre-tareas'

export function cargarTareas() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? []
  } catch {
    return []
  }
}

export function guardarTareas(tareas) {
  localStorage.setItem(CLAVE, JSON.stringify(tareas))
}