# LizardJudge — historial de versiones

Las notas visibles en la aplicación se generan desde este archivo al compilar.
Las entradas describen funciones implementadas; no acreditan un despliegue.

## [2.2.9] - 2026-12-07

### Informe QA prod 2.2.8
- Editor: al cambiar de lenguaje, si el código sigue siendo la plantilla, se reemplaza por la del lenguaje nuevo (antes quedaba siempre la de C). Se añade plantilla de JavaScript y los comentarios dicen «Escribe tu código aquí».
- El editor abre con el último lenguaje usado; la primera vez, con C++ en lugar de C (muchos errores de compilación en C eran código C++).
- Ranking del concurso: el gráfico usa colores del modo oscuro (ejes, leyenda, título y capa de carga) y cambia al alternar el tema.
- Cambiar de idioma sin recargar actualiza los mensajes de validación de los formularios (inicio de sesión, registro, recuperación, perfil y cuenta) y el título de la pestaña.

## [2.2.8] - 2026-12-07

### Cuentas
- Registro: el nombre real es obligatorio y se valida (3 a 50 letras con espacios, apóstrofos, puntos o guiones). Los campos no dejan escribir más de lo permitido: usuario 16, correo 50, nombre real 50, contraseña 64.
- Perfil, cambio de correo y contraseña, recuperación de contraseña y Admin → Usuarios usan los mismos límites que el servidor. Al importar usuarios se indica la fila con datos no válidos antes de enviar.

### Navegación
- Una dirección con barras repetidas (por ejemplo `https://sitio//` o `//problem`) dejaba la página en blanco y sin poder usarla: vue-router intentaba cambiar a otra dirección y el navegador lo bloqueaba. Ahora la ruta se limpia antes de cargar la app, y nginx redirige `//ruta` a `/ruta`.

### Informe QA del 07/12
- El título de la pestaña muestra «LizardJudge | …» (antes «oj | …» y, al cargar, «undefined | …»).
- Inicio de sesión: el aviso del campo vacío dice «Escribe tu usuario o correo.».
- Al abrir una página que pide sesión (por ejemplo Concursos) e iniciar sesión, se vuelve a esa página en lugar de quedarse en Inicio (solo rutas internas, una vez y por 10 minutos).
- FAQ: se agregó el espacio en «como long long».
- La lupa del buscador (y los demás íconos dentro de los campos) queda centrada en campos de 42 px.
- Problemas → Etiquetas: con muchas etiquetas la columna se alargaba mucho. Ahora van en una caja recortada con «Ver todas (N)» / «Ver menos», un buscador de etiquetas y la etiqueta seleccionada arriba con una ✕ para quitar el filtro (también se quita pulsándola otra vez en la lista).

### Modo oscuro
- Concurso: los nombres y puntajes del «Top del Ranking» y los íconos del menú se leen en modo oscuro; los números del podio usan texto oscuro sobre dorado, plata y bronce.
- El mensaje «Sin anuncios» (y los demás estados vacíos) usan el color atenuado del tema.

## [2.2.7] - 2026-12-04

### Concursos y cuentas
- Clasificación: el engranaje de configuración se abre con un clic y sus opciones (menú, gráfico, actualización automática, modo presentación, CSV) ya no quedan recortadas por la tarjeta.
- Admin → Usuarios: el campo «Nueva contraseña» del diálogo de edición vuelve a aceptar lo que se escribe, así que el cambio de contraseña se guarda.
- Inicio de sesión: el campo indica «Usuario o correo».

### Seguridad
- Dependencias de compilación: cross-spawn 7.1.1, ws 5.2.8 y http-proxy-middleware 2.0.12. Los idiomas solo aceptan los publicados (vue-i18n 7). Excepciones de los avisos sin parche revisadas en `docs/seguridad`.

## [2.2.6] - 2026-11-30

### Experiencia
- Modo oscuro: los avisos emergentes (por ejemplo «¡Por favor inicie sesión primero!» y los errores) ya no salen con texto claro sobre fondo blanco; el título del concurso en el inicio y la página «no encontrado» se leen.
- Seguridad: con muchas sesiones abiertas, las tarjetas se acomodan en filas en lugar de quedar como líneas ilegibles.
- Móvil: los títulos de anuncios ya no caen letra por letra; las tablas de envíos, del detalle del envío y del asistente ACM se desplazan horizontalmente sin estirar la página; el perfil público y el formulario de perfil usan todo el ancho.
- Contraste: etiquetas naranja («Error de Compilación», «Pendiente»), etiqueta de duración del inicio, estados de la lista de concursos del admin, ayudas de la importación y etiquetas de la sesión del panel.
- El token del servidor de evaluación ya no se sale del panel en pantallas angostas.

## [2.2.5] - 2026-11-30

### Experiencia
- En modo oscuro se leen las opciones de los desplegables y submenús (Ranking, filtro de estado de envíos, regla y estado de concursos, dificultad de problemas).
- Los filtros desplegables de envíos, problemas y concursos se abren hacia la derecha y ya no quedan cortados por el borde del panel.
- Móvil: en el concurso, el menú pasa arriba como una fila deslizable y ya no tapa las tarjetas; los datos del concurso se muestran como lista en lugar de una tabla con el texto partido letra por letra.
- Móvil: la lista de concursos ocupa todo el ancho y el estado se lee en una sola línea; las tablas de ranking (ACM, OI y del concurso) se desplazan horizontalmente en lugar de aplastar las columnas.
- El nombre de usuario en los rankings usa el color del tema y se lee en modo oscuro.

## [2.2.4] - 2026-11-29

### Experiencia
- Los mensajes de error del servidor se muestran en español (usuario o contraseña incorrectos, usuario o correo ya registrados, contraseña de concurso incorrecta, concurso no iniciado, envío sin sesión, etc.).
- Un problema, concurso, usuario o envío inexistente lleva a la página «no encontrado» con el motivo, en lugar de mostrar una página vacía con datos inventados (un envío ya no aparece como «Aceptado» antes de cargar).
- Sin conexión o con un error del servidor aparece un aviso claro y la página no se rompe; si varias peticiones fallan a la vez se muestra un solo aviso.
- Un estudiante que abre /admin vuelve al acceso del panel con un aviso de que su cuenta no tiene permisos de administración.
- Al cambiar la contraseña o el correo con datos incorrectos se muestra un único mensaje con la causa.
- Un concurso con contraseña ya no muestra «Contraseña incorrecta» al abrirlo; las estadísticas se cargan al entrar. El ranking de un concurso no iniciado ya no deja errores.
- Cerrar sesión abriendo /logout directamente ya no deja la sesión aparentemente abierta.
- El enlace de GitHub de las preguntas frecuentes lleva al repositorio de despliegue del juez (BenjaminSM04/OnlineJudge_Deploy) y se abre en otra pestaña.

## [2.2.3] - 2026-11-27

### Experiencia
- El avatar vuelve a cambiarse: el recortador no se dibujaba (el paquete precompilado de vue-cropper quedaba sin función de dibujo tras el build), el recorte salía vacío y la imagen no llegaba al servidor, así que al recargar volvía el avatar predeterminado. Ahora el componente se compila desde su fuente y la imagen se guarda y se mantiene tras recargar, cerrar sesión y redesplegar.
- El botón «Subir imagen» del diálogo del avatar muestra su texto en blanco.

## [2.2.2] - 2026-11-27

### Experiencia
- Tema oscuro legible en todo el sitio: filas alternas de las tablas, menú lateral de concursos y problemas, tarjetas del resumen del concurso, lista de concursos, encabezado del envío, bloques de código de «Acerca de», etiquetas de la sesión y configuración del perfil y la cuenta ya no muestran texto oscuro sobre fondo oscuro ni paneles blancos.
- Encabezados de las tablas de envíos y del detalle del envío con texto legible; botones «Rejuzgar» y «Compartir», enlaces, menú de configuración, barra de carga y botón «Volver arriba» con los colores de la marca en lugar del azul por defecto.
- Etiquetas «Aceptado» y cifras de aciertos con contraste suficiente; la gráfica de estadísticas ya no corta los porcentajes y su leyenda se lee en ambos temas.
- La tabla de clasificaciones de un concurso sin participantes ya no deja un gran espacio vacío y la lista de concursos queda dentro de su panel.
- En tema oscuro el editor de código arranca con un tema oscuro; los modales usan la misma tipografía que el resto del sitio.
- El menú superior ya no falla al cambiar el ancho de la ventana por encima o por debajo de 1120 px.

### Idioma
- Mensajes de validación en español en el inicio de sesión, el registro, la recuperación de contraseña y el editor de problemas (antes salían «username is required» o «title is required»).
- El registro vuelve a validar usuario, correo, contraseña y captcha al pulsar «Registrarse».
- «Lenguaje» para el lenguaje de programación, «Problema» en la columna de envíos, «Repite la contraseña», «Todos los concursos», duración de concursos («2 días»), cuenta regresiva, aviso de inicio de sesión requerido, títulos de las pestañas del navegador y tipo y estado de los concursos en administración.

### Privacidad
- Se retira Google Analytics heredado del proyecto original: la navegación de los estudiantes ya no se envía a terceros.

## [2.2.1] - 2026-11-05

### Tutor
- «Proponer con IA» espera hasta 120 s la respuesta en lugar de 45 s: el servidor genera la propuesta en unos 60 a 90 s.
- Mientras se genera, el aviso dice «Generando la propuesta… puede tardar hasta 90 s.» y muestra los segundos transcurridos.
- La ruta de la propuesta tiene su propio límite de espera en el proxy (115 s); el resto de la API mantiene 60 s.

## [2.2.0] - 2026-11-05

### Tutor
- Nuevo botón «Proponer con IA» en la pestaña Tutor del problema: rellena conceptos, explicaciones y las tres pistas para que el docente las revise, las edite y las guarde como borrador. No guarda ni activa nada por sí solo y pide confirmación antes de reemplazar lo ya escrito.

### Administración
- Los concursos se pueden eliminar desde la lista, con confirmación; si ya tienen envíos se muestra el motivo y no se borra.
- Al agregar problemas a un concurso la interfaz ya no se desordena: botones de acción de una sola fila, filas bajo el puntero legibles en el tema oscuro, página activa visible y confirmaciones con el tema oscuro.
- Las listas de concursos y de problemas del concurso, y el diálogo «Agregar desde problema público», caben en el celular sin esconder el título; las acciones pasan a la fila expandible.
- El diálogo para agregar problemas muestra el nombre del problema, exige un ID de visualización, no deja el indicador de carga atascado si falla la consulta y usa la regla (ACM/OI) del concurso actual.
- Al eliminar un problema se recarga la página actual de la lista en lugar de pedir una página inexistente.

## [2.1.2] - 2026-11-05

### Administración
- Los diálogos (editar usuario y demás) vuelven a aparecer por encima de la capa oscura y aceptan clics.
- Menú lateral con texto e iconos alineados, la página actual resaltada y nombres largos completos.
- Etiquetas de formularios sin palabras cortadas e interruptores grises cuando están apagados.
- Icono de pantalla completa a su tamaño y campos de fecha sin el reloj encima del texto.
- Tema oscuro: títulos de panel, buscador, paginación, botones secundarios, editor y avisos legibles.

## [2.1.1] - 2026-11-05

### Tutor
- El problema con entrenamiento encendido pero sin conceptos ni pistas activos ya no dice que tu cuenta no está habilitada: explica que el docente aún debe activarlos.
- La edición de problemas avisa al docente cuando falta activar una versión pedagógica.
- El aviso de entrenamiento indica pulsar «Iniciar entrenamiento» en lugar de «iniciar sesión».

## [2.1.0] - 2026-11-05

### Experiencia
- Nueva lagartija ilustrada con cuatro etapas, parpadeo, cola animada y festejo al tocarla.
- Panel «Mi práctica» renovado: progreso hacia la siguiente etapa, mensajes de ánimo y accesos directos.
- Colores y accesorios bloqueados visibles con el número de logros necesarios.
- Tu lagartija reacciona al veredicto de cada envío con un consejo breve.

### Tutor
- Explicaciones más concretas según el veredicto, el lenguaje y el mensaje del compilador.

## [2.0.0] - 2026-10-25

### Experiencia
- Nueva identidad visual en verde, guinda y tonos pastel, con temas claro y oscuro.
- Navegación adaptable, formularios ordenados y botones preparados para textos largos.
- Transiciones discretas que respetan la preferencia de movimiento reducido.

### Administración
- Configuración de SMTP, remitente, cifrado y prueba de correo desde administración.
- Compatibilidad con Resend y conservación de la contraseña al editar sin reemplazarla.
- Entrada y salida de casos mediante texto, conservando la importación ZIP.

### Plataforma
- Práctica personal, tutor de programación y seguimiento de avances.
- Notas de versión generadas desde el repositorio y vinculadas a la revisión instalada.
