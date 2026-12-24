# Infraestructura de casas — contexto del proyecto

App de una sola página para las instalaciones de una o varias casas sobre sus planos: electricidad (cuadro, puntos,
registros y conductores, copiado del artefacto «Cuadro eléctrico de casa», que es la referencia de cómo debe
comportarse esa parte) más calefacción, agua, desagües, gas, red, clima y seguridad, con mantenimiento. Sin backend,
sin build. Los datos son notas Markdown con la misma filosofía que la app hermana MindMap.

## Restricciones que NO se pueden romper

1. **Se usa desde Chrome en Android** sobre una carpeta de Google Drive, y desde escritorio.
2. **Todo el HTML, CSS y JS va en `index.html`**. Sin bundler, sin npm, sin frameworks, sin dependencias externas.
3. **Debe funcionar sin conexión** (`sw.js`, caché primero). **La app solo se actualiza cuando el usuario pulsa
   «Actualizar»**, por decisión suya: `sw.js` apunta la versión elegida en la caché `casa-elegida` y sirve siempre esa. No
   volver a red primero ni llamar a `skipWaiting()` al instalar.
4. **Los datos nunca se guardan en el repositorio** (es público) ni viajan con la app: solo se cargan de la carpeta
   elegida. `.gitignore` bloquea las carpetas de datos, `*.jpg` y `*.zip`.
5. **La carpeta se abre con File System Access API** (`showDirectoryPicker`); el handle se recuerda en IndexedDB.
   No sustituir por almacenamiento del navegador.
6. **Español en toda la interfaz**, incluidos los errores.

## Datos

Carpeta elegida → una subcarpeta por casa → `<Casa>.md` (notas, plantas, mantenimiento) y **un solo `.md` por
instalación** con todo por secciones; cada registro, elemento o planta es una ficha `### Nombre`. Pocos archivos a
propósito: en Drive cada uno tarda segundos. No volver a una nota por registro. Formato en `FORMATO-casa.md`; si cambia,
actualizarlo en el mismo commit. **Lo que la app no entiende se conserva** (`_fm`, `_p`, `_r`, `_x`).

## Arquitectura de `index.html`

- **Catálogo** — `SISTEMAS` (clases de instalación, tipos con su icono, tipos de conexión). Añadir una clase o tipo es
  solo tocar aquí.
- **Markdown** — `parte`/`secciones`/`corta`/`leeFicha`/`leeTabla` leen; `nota`/`ficha`/`tabla`/`frente` escriben. `construye(nombre, archivos)`
  hace el modelo `casa` y `serializa(casa)` lo devuelve como Map ruta → texto. Tienen que ser inversas. `deNotas` solo lee
  el formato 1 (`c.antigua`), que `pideReunir` convierte.
- **Nombres** — `malNombre` (validación, sin repetidos en la casa), `libre` (busca uno que no exista).
- **Casas** — `cargaRaiz`, `renderCasas`, `abreCasa`, `cierraCasa`, `creaCasa`; `unica()` = la raíz es una casa.
- **Cuadro eléctrico** — `renderCuadro`, `renderPend`, `renderAbierto`, `openCirc`, `openPunto`, `openBox`,
  `openCaja`, `openCond`, `openLink`.
- **Plano** — `renderPlan`: una planta (`planta`), capas apagadas en `ocultas` (`puntos`, `registros`,
  `i:<instalación>`). `placing` es el modo «toca el plano»; `coloca()` lo inicia.
  `zoomPlano()` amplía solo la imagen (pellizco, botones, Ctrl+rueda): las marcas no cambian de tamaño y `centro` conserva el
  sitio al repintar.
- **Instalaciones y elementos** — `renderSistemas`, `openInst`, `openEl`, `openTramo`, `openNota`; `proxima()`, `aviso()`.
- **Edición** — `sheet()`; todo cambio pasa por `write(colección, id, datos, después)` o `borra()`, que arrastran los
  enlaces y apuntan el cambio (`anota`, `deshaz`, pestaña «Cambios»).
- **Guardado** — `save()` (debounce) → `flush()`: escribe solo los archivos que cambian, `junta()` une por fichas lo cambiado
  fuera (o deja conflicto) comparando con `casa.disco`, y manda lo borrado a `papelera/`. `compruebaExterno()` relee si cambió fuera. `conDisco()` para lo que
  mueve carpetas.
- **Alta de una casa entera** — `creaCasa(nombre, archivos)`: con progreso, reintentos y la nota de la casa al final (a
  medias no cuenta como casa y `destino()` la retoma). La usan «+ Casa», `importaZip` y `convierte` (`casa.json` antiguo).
- **Drive en Android es lento y tarda en enseñar lo recién creado**: volver a buscarlo dice que no existe y lo duplica.
  Acceder siempre con `dirEn`/`archivo`/`escribe`, que recuerdan lo creado (`nuevos`); nunca crear a mano.
- **Copia para abrir rápido** — `leeCopia`/`copiaDe` guardan en IndexedDB el texto de las notas ya leídas (Drive tarda
  medio minuto en servirlas). `leeCasa` abre con ella y `compruebaExterno()` la contrasta detrás; manda siempre la
  carpeta. `fresco: true` obliga a releer. `plazo()` limita toda lectura que pueda no contestar.
- **Atrás de Android** — `marca()` y el `popstate`: cierra hoja, vuelve a la primera pestaña, luego a la lista de casas.

## Al terminar cualquier cambio

1. Sube `VERSION` en `sw.js` (`casa-vN` → `vN+1`): es lo que enseña la insignia de la cabecera y lo
   que hace que la app ofrezca «Actualizar». Sin subirlo, el cambio no llega nunca.
2. Comprueba que el JS sigue siendo válido y que una carpeta existente se sigue abriendo: abrir y mirar no debe escribir
   nada, y `construye` ∘ `serializa` no debe perder datos.
3. Escapa con `esc()` todo texto que entre en plantillas. Errores visibles con `setStatus(msg, true)`.
