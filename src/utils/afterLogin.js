// Ruta privada que se pidió sin sesión: tras iniciar sesión se vuelve a ella (no al Inicio).
// Vive en sessionStorage (solo esta pestaña) y caduca a los 10 minutos.
const KEY = 'lizard-after-login'
const TTL_MS = 10 * 60 * 1000

export function rememberAfterLogin (fullPath, store = window.sessionStorage) {
  if (typeof fullPath !== 'string' || !fullPath.startsWith('/') || fullPath.startsWith('//')) return
  try { store.setItem(KEY, JSON.stringify({path: fullPath, at: Date.now()})) } catch (e) {}
}

export function takeAfterLogin (store = window.sessionStorage, now = Date.now()) {
  let saved = null
  try {
    saved = JSON.parse(store.getItem(KEY) || 'null')
    store.removeItem(KEY)
  } catch (e) {
    return null
  }
  if (!saved || typeof saved.path !== 'string' || now - saved.at > TTL_MS) return null
  return saved.path
}
