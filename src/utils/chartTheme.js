// Colores de ECharts según el tema (claro/oscuro) que ThemeToggle marca en <html data-lizard-theme>.
// ECharts no lee CSS: sin esto, ejes, leyenda y títulos quedan oscuros sobre el fondo oscuro.

export function isDarkTheme () {
  return document.documentElement.getAttribute('data-lizard-theme') === 'dark'
}

const PALETTE = {
  light: {text: '#333', muted: '#666', line: '#ccc', mask: 'rgba(250, 250, 250, 0.8)', spinner: '#2d8cf0'},
  dark: {text: '#e5e7eb', muted: '#cbd5e1', line: '#475569', mask: 'rgba(15, 23, 42, 0.75)', spinner: '#60a5fa'}
}

export function chartColors (dark = isDarkTheme()) {
  return dark ? PALETTE.dark : PALETTE.light
}

function axisStyle (c) {
  return {
    axisLabel: {color: c.muted},
    axisLine: {lineStyle: {color: c.line}},
    splitLine: {lineStyle: {color: c.line}},
    nameTextStyle: {color: c.muted}
  }
}

// Fragmento para mergeOptions: solo colores, el resto de la configuración del gráfico no cambia.
export function chartThemeOptions (options, dark = isDarkTheme()) {
  let c = chartColors(dark)
  let axes = (axis) => (Array.isArray(axis) ? axis.map(() => axisStyle(c)) : axisStyle(c))
  let result = {
    textStyle: {color: c.text},
    title: {textStyle: {color: c.text}},
    legend: {textStyle: {color: c.muted}, pageTextStyle: {color: c.muted}},
    toolbox: {iconStyle: {borderColor: c.muted}}
  }
  if (options && options.xAxis) result.xAxis = axes(options.xAxis)
  if (options && options.yAxis) result.yAxis = axes(options.yAxis)
  return result
}

export function loadingOptions (dark = isDarkTheme()) {
  let c = chartColors(dark)
  return {maskColor: c.mask, textColor: c.text, color: c.spinner}
}

// Llama a callback(dark) cada vez que cambia el tema; devuelve la función para dejar de observar.
export function watchTheme (callback) {
  let observer = new MutationObserver(() => callback(isDarkTheme()))
  observer.observe(document.documentElement, {attributes: true, attributeFilter: ['data-lizard-theme']})
  return () => observer.disconnect()
}
