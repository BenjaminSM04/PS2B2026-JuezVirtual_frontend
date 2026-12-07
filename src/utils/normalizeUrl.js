// Con barras repetidas al inicio (p. ej. https://sitio//problem) vue-router llama a
// history.replaceState('//problem'), el navegador lo toma como otra dirección (https://problem)
// y lanza SecurityError: la app no llega a montarse y la página queda en blanco.
// Se limpia la ruta antes de crear el router, siempre con una URL absoluta del mismo origen.
export function cleanPathname (pathname) {
  return '/' + String(pathname || '').replace(/\/{2,}/g, '/').replace(/^\/+/, '')
}

export function normalizeLocation (win = window) {
  const {pathname, search, hash, origin} = win.location
  const clean = cleanPathname(pathname)
  if (clean === pathname) return false
  try {
    win.history.replaceState(win.history.state, '', origin + clean + search + hash)
  } catch (e) {
    win.location.replace(origin + clean + search + hash)
  }
  return true
}
