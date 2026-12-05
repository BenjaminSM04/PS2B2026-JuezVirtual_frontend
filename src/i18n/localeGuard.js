// LIZARD_LOCALE_ALLOWLIST: vue-i18n 7 indexa sus contenedores con el locale recibido
// (GHSA-mp7h-j8pr-w35w). Solo se aceptan los idiomas publicados por la aplicación;
// `__proto__`, `constructor` u otros nombres nunca llegan a mensajes ni formatos.
export function guardLocales (i18n, allowed) {
  const permitted = new Set(allowed)
  const check = locale => {
    if (typeof locale !== 'string' || !permitted.has(locale)) throw new Error('Idioma no permitido: ' + String(locale))
  }
  const methods = ['setLocaleMessage', 'mergeLocaleMessage', 'setDateTimeFormat', 'mergeDateTimeFormat',
    'setNumberFormat', 'mergeNumberFormat']
  methods.forEach(name => {
    const original = i18n[name]
    if (typeof original !== 'function') return
    i18n[name] = function (locale) {
      check(locale)
      return original.apply(this, arguments)
    }
  })
  return check
}
