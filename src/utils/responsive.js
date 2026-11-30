// En pantallas angostas iView reparte el ancho entre todas las columnas y el texto queda
// partido letra por letra. Con anchos fijos la tabla se desplaza horizontalmente.
export const MOBILE_MAX_WIDTH = 768

export function isMobile () {
  return typeof window !== 'undefined' && window.innerWidth < MOBILE_MAX_WIDTH
}

export function mobileColumns (columns, width = 150) {
  if (!isMobile()) return columns
  columns.forEach(column => {
    if (!column.width) column.width = column.key === 'mood' ? 180 : width
  })
  return columns
}
