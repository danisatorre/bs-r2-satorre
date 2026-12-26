export function formatearFecha(fecha) {
  const [anyo, mes, dia] = fecha.split('-')
  return `${dia}/${mes}/${anyo}`
}