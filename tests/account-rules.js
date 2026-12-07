// Regresión: límites de cuenta iguales al backend y URL con «//» que dejaba la app en blanco.
const assert = require('assert')
const fs = require('fs')
const path = require('path')
const vm = require('vm')

function load (file) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'src', 'utils', file), 'utf8')
    .replace(/^export (const|function) /gm, '$1 ')
  const names = [...code.matchAll(/^(?:const|function) (\w+)/gm)].map(m => m[1])
  const sandbox = {}
  vm.runInNewContext(code + `\nthis.exports = {${names.join(', ')}}`, sandbox)
  return sandbox.exports
}

const rules = load('accountRules.js')
assert.strictEqual(rules.LIMITS.email, 50)
assert.strictEqual(rules.LIMITS.password, 64)
for (const ok of ['Juan Pérez', 'María José O\'Neil-Núñez', 'Ana', '  Luis   Ñandú  ']) {
  assert(rules.isValidRealName(ok), ok)
}
for (const bad of ['', '   ', 'Jo', 'x'.repeat(51), 'Juan123', '<b>Ana</b>', 'Ana_Pérez', '...']) {
  assert(!rules.isValidRealName(bad), bad)
}
assert.strictEqual(rules.normalizeRealName('  Luis   Ñandú '), 'Luis Ñandú')

const url = load('normalizeUrl.js')
assert.strictEqual(url.cleanPathname('//'), '/')
assert.strictEqual(url.cleanPathname('//problem//12'), '/problem/12')
assert.strictEqual(url.cleanPathname('/admin/'), '/admin/')
const calls = []
const win = {
  location: {pathname: '//contest//3', search: '?a=1', hash: '#x', origin: 'https://lj.test'},
  history: {state: null, replaceState: (s, t, u) => calls.push(u)}
}
assert.strictEqual(url.normalizeLocation(win), true)
assert.deepStrictEqual(calls, ['https://lj.test/contest/3?a=1#x'])
win.location.pathname = '/contest/3'
assert.strictEqual(url.normalizeLocation(win), false)
console.log('account-rules: ok')
