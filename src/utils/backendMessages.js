// Traduce al español los mensajes de error que el backend devuelve en inglés.
// El backend heredado responde con textos fijos en inglés; se traducen aquí para
// no cambiar su API (otras integraciones y pruebas dependen de esos textos).
import i18n from '@/i18n'

const EXACT = {
  '2FA is already turned off': 'La verificación en dos pasos ya está desactivada.',
  '2FA is already turned on': 'La verificación en dos pasos ya está activada.',
  'Already be a public problem': 'El problema ya es público.',
  'Announcement does not exist': 'El anuncio no existe.',
  'Can not share submission now': 'No se puede compartir el envío en este momento.',
  "Can't delete the problem as it has submissions": 'No se puede eliminar el problema porque tiene envíos.',
  'Contest announcement does not exist': 'El anuncio del concurso no existe.',
  'Contest does not exist': 'El concurso no existe.',
  'Contest has ended': 'El concurso ya terminó.',
  'Contest has not started yet.': 'El concurso todavía no comenzó.',
  'Contest id is required': 'Falta el identificador del concurso.',
  'Contest or Problem does not exist': 'El concurso o el problema no existe.',
  'Could not send reset email. Please contact the administrator.': 'No se pudo enviar el correo de recuperación. Contacta al administrador.',
  'Cross-origin request rejected': 'Solicitud rechazada por venir de otro origen.',
  'Current user can not be deleted': 'No puedes eliminar tu propio usuario.',
  'Display ID already exists': 'Ese ID de problema ya existe.',
  'Display ID is required': 'El ID del problema es obligatorio.',
  'Duplicate Display id': 'Hay IDs de problema repetidos.',
  'Duplicate display ID': 'Hay IDs de problema repetidos.',
  'Duplicate display id in this contest': 'Ese ID de problema ya existe en este concurso.',
  'Email already exists': 'Ese correo ya está registrado.',
  'Email service is not configured. Please contact the administrator.': 'El servicio de correo no está configurado. Contacta al administrador.',
  'File does not exist': 'El archivo no existe.',
  'Illegal file_id': 'Archivo no válido.',
  'Invalid Parameter, file_id is required': 'Falta el archivo.',
  'Invalid Parameter, id is required': 'Parámetro no válido: falta el identificador.',
  'Invalid captcha': 'El código de verificación (captcha) es incorrecto.',
  'Invalid code': 'El código no es válido.',
  'Invalid file content': 'El contenido del archivo no es válido.',
  'Invalid file format': 'El formato del archivo no es válido.',
  'Invalid old password': 'La contraseña actual es incorrecta.',
  'Invalid parameter, contest_id is required': 'Falta el identificador del concurso.',
  'Invalid parameter, id is required': 'Parámetro no válido: falta el identificador.',
  'Invalid rule type': 'Tipo de regla no válido.',
  'Invalid rule_type': 'Tipo de regla no válido.',
  'Invalid score': 'El puntaje no es válido.',
  'Invalid session_key': 'La sesión no es válida.',
  'Invalid spj': 'El juez especial no es válido.',
  'Invalid token': 'El enlace no es válido o ya fue usado.',
  'Invalid two factor verification code': 'El código de verificación en dos pasos es incorrecto.',
  'Invalid username or password': 'Usuario, correo o contraseña incorrectos.',
  'Invalid field': 'Hay un campo no válido.',
  'Limit is needed': 'Falta el parámetro de límite.',
  'Network error': 'No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.',
  'No permission for this submission': 'No tienes permiso para ver este envío.',
  'No permission to share the submission': 'No tienes permiso para compartir este envío.',
  'No permission to use this problem': 'No tienes permiso para usar este problema.',
  'No problem to pick': 'No hay problemas disponibles.',
  'OpenAPI function is truned off for you': 'La API abierta está desactivada para tu cuenta.',
  'Parameter Error': 'Parámetro no válido.',
  'Parameter error': 'Parámetro no válido.',
  'Parameter error, contest_id is required': 'Falta el identificador del concurso.',
  'Parameter error, id is required': 'Parámetro no válido: falta el identificador.',
  'Parameter error, problem_id is required': 'Falta el identificador del problema.',
  "Parameter id doesn't exist": 'Parámetro no válido: el identificador no existe.',
  'Parse upload file error': 'No se pudo leer el archivo subido.',
  'Picture is too large': 'La imagen es demasiado grande (máximo 2 MB).',
  'Please login first': 'Primero inicia sesión.',
  'Please login first.': 'Primero inicia sesión.',
  'Please login in first': 'Primero inicia sesión con una cuenta autorizada.',
  'Problem does not exist': 'El problema no existe.',
  'Problem does not exist.': 'El problema no existe.',
  'Problem does not exists': 'El problema no existe.',
  "Problem doesn't exist": 'El problema no existe.',
  'Problem id does not exist': 'El problema no existe.',
  'Problem not exist': 'El problema no existe.',
  'Rank id does not exist': 'La clasificación no existe.',
  'Register function has been disabled by admin': 'El administrador desactivó el registro de cuentas.',
  'SPJ code must be compiled successfully': 'El código del juez especial debe compilar correctamente.',
  'Start number must be lower than end number': 'El número inicial debe ser menor que el final.',
  'Start time must occur earlier than end time': 'La fecha de inicio debe ser anterior a la de fin.',
  'Submission does not exists': 'El envío no existe.',
  "Submission doesn't exist": 'El envío no existe.',
  'Test case does not exists': 'Los casos de prueba no existen.',
  'The contest have ended': 'El concurso ya terminó.',
  'The email is owned by other account': 'Ese correo ya pertenece a otra cuenta.',
  'Token does not exist': 'El enlace no es válido o ya fue usado.',
  'Token has expired': 'El enlace expiró. Solicita uno nuevo.',
  'Unsupported file format': 'Formato de archivo no admitido.',
  'Upload failed': 'No se pudo subir el archivo.',
  'User does not exist': 'El usuario no existe.',
  'Username already exists': 'Ese nombre de usuario ya está en uso.',
  'Username should not more than 32 characters': 'El nombre de usuario no puede tener más de 32 caracteres.',
  'Wrong password': 'Contraseña incorrecta.',
  'Wrong password or password expired': 'Contraseña incorrecta o vencida.',
  'You can only reset password once per 20 minutes': 'Solo puedes pedir un cambio de contraseña cada 20 minutos.',
  'You have already logged in, are you kidding me? ': 'Ya iniciaste sesión.',
  'Your IP is not allowed in this contest': 'Tu IP no tiene acceso a este concurso.',
  'Your account has been disabled': 'Tu cuenta está desactivada.',
  'Your account is disabled': 'Tu cuenta está desactivada.',
  'error': 'Ocurrió un error.',
  'Error': 'Ocurrió un error.',
  'server error': 'Error del servidor. Intenta de nuevo en unos minutos.'
}

const PATTERNS = [
  [/^Please wait (\d+) seconds$/, (m) => `Espera ${m[1]} segundos antes de volver a enviar.`],
  [/^Contest (.+) doesn't exist$/, () => 'El concurso no existe.'],
  [/^(\w+) does not exist$/, () => 'El elemento solicitado no existe.'],
  [/^No permission to get (.+)$/, () => 'No tienes permiso para ver esta información.'],
  [/^(.+) is not allowed in the problem$/, (m) => `El lenguaje ${m[1]} no está permitido en este problema.`],
  [/^(.+) is not a valid cidr network$/, (m) => `${m[1]} no es un rango de IP válido (CIDR).`],
  [/^(.+) is not a valid language$/, (m) => `${m[1]} no es un lenguaje válido.`],
  [/^Unsupported language (.+)$/, (m) => `Lenguaje no admitido: ${m[1]}.`],
  [/^Error occurred while processing data '([\s\S]+)'$/, (m) => `Error al procesar los datos: ${m[1]}`],
  [/^Invalid problem format, error is ([\s\S]+)$/, (m) => `Formato de problema no válido: ${m[1]}`],
  [/^Parse FPS file error: ([\s\S]+)$/, (m) => `No se pudo leer el archivo FPS: ${m[1]}`],
  [/^Request failed with status code (\d+)$/, (m) => `El servidor respondió con un error (${m[1]}). Intenta de nuevo.`]
]

// Nombres de campo que el backend antepone a los errores de validación ("email: ...").
const FIELDS = {
  username: 'Usuario',
  email: 'Correo',
  password: 'Contraseña',
  old_password: 'Contraseña actual',
  new_password: 'Contraseña nueva',
  new_email: 'Correo nuevo',
  real_name: 'Nombre real',
  captcha: 'Captcha',
  code: 'Código',
  title: 'Título',
  description: 'Descripción',
  start_time: 'Inicio',
  end_time: 'Fin',
  language: 'Lenguaje',
  problem_id: 'Problema'
}

function translateOne (msg) {
  if (Object.prototype.hasOwnProperty.call(EXACT, msg)) return EXACT[msg]
  for (const [regex, build] of PATTERNS) {
    const match = msg.match(regex)
    if (match) return build(match)
  }
  const field = msg.match(/^([a-z_]+): ([\s\S]+)$/)
  if (field && FIELDS[field[1]]) {
    return `${FIELDS[field[1]]}: ${translateOne(field[2])}`
  }
  return msg
}

export function translateBackendMessage (msg) {
  if (typeof msg !== 'string' || !String(i18n.locale).startsWith('es')) return msg
  return translateOne(msg)
}

// Obtiene un texto legible de una respuesta de error, incluso sin respuesta del servidor.
export function errorText (res) {
  if (res && res.data && typeof res.data === 'object' && res.data.data) return res.data.data
  if (res && res.response && res.response.data && res.response.data.data) return res.response.data.data
  if (res && res.response) return `Request failed with status code ${res.response.status}`
  return 'Network error'
}

// Indica si la API respondió que el recurso pedido no existe (o su id no es válido).
export function isNotFoundError (res) {
  const msg = res && res.data && res.data.data
  return typeof msg === 'string' &&
    /(does not exists?|doesn't exist|not exist|id is required)\.?$/i.test(msg)
}

// Reemplaza la página actual por la de «no encontrado», con el motivo indicado.
export function goNotFound (router, reason) {
  router.replace({name: 'not-found', query: {r: reason}})
}

export default translateBackendMessage
