const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

// Convierte "2015-05-19" en "19 de mayo de 2015" sin usar Date
export function formatDate(date: string | null): string {
  if (!date) {
    return 'Sin fecha'
  }

  const parts = date.split('-')
  if (parts.length !== 3) {
    return 'Sin fecha'
  }

  const month = MONTHS[Number(parts[1]) - 1]
  if (!month) {
    return 'Sin fecha'
  }

  const day = Number(parts[2])
  if (!day) {
    return 'Sin fecha'
  }

  return `${day} de ${month} de ${parts[0]}`
}
