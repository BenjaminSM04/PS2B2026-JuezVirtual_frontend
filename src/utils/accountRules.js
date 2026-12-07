// Límites de los campos de cuenta; son los mismos que valida el backend (account/serializers.py).
export const LIMITS = {
  username: 16,
  email: 50,
  password: 64,
  realName: 50,
  realNameMin: 3,
  school: 64,
  major: 64,
  mood: 256,
  url: 256,
  captcha: 16,
  tfa: 6
}

// Palabras de letras (con tildes y ñ) separadas por espacio, apóstrofo, punto o guion.
const REAL_NAME_RE = /^[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+(?:[ '.-]{1,2}[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+)*\.?$/

export function normalizeRealName (value) {
  return String(value || '').trim().split(/\s+/).filter(Boolean).join(' ')
}

export function isValidRealName (value) {
  const name = normalizeRealName(value)
  return name.length >= LIMITS.realNameMin && name.length <= LIMITS.realName && REAL_NAME_RE.test(name)
}

// Validador para iView y Element: el nombre real es obligatorio y con formato de nombre.
export function realNameValidator (i18n, {optional = false} = {}) {
  return (rule, value, callback) => {
    if (optional && !normalizeRealName(value)) return callback()
    if (!normalizeRealName(value)) return callback(new Error(i18n.t('m.Real_Name_Required')))
    if (!isValidRealName(value)) return callback(new Error(i18n.t('m.Real_Name_Format_Error')))
    callback()
  }
}

export function maxLengthRule (i18n, max, trigger = 'blur') {
  return {max, message: i18n.t('m.Field_Max_Length', {max}), trigger}
}
