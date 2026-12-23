# Infraestructura de casas

App de una sola página para llevar las instalaciones de una o varias casas sobre sus planos: **electricidad** (cuadro,
puntos de luz, enchufes, cajas de registro y conductores), **calefacción**, **agua**, **desagües**, **gas**,
**red y TV**, **clima**, **seguridad**… con notas, fotos e historial de mantenimiento.

**La app se publica aquí. Los datos viven en una carpeta tuya, nunca en este repositorio.**

## Publicar

1. Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
2. En un par de minutos: `https://<usuario>.github.io/<repositorio>/`

Archivos de la app:

```
index.html                 la app entera (HTML, CSS y JS)
manifest.webmanifest       datos de instalación
sw.js                      caché para uso sin conexión y número de versión
icono-*.png, icono-fuente.svg
```

## Usar

Abre la URL en **Chrome o Edge** (escritorio o Android), pulsa **📁 Elegir carpeta** y selecciona la carpeta donde
quieras tener tus casas (por ejemplo, una de Google Drive). Cada casa es una subcarpeta; **+ Casa o instalación** crea
una nueva. Luego, en **Ajustes**, añade las plantas con la imagen de su plano.

La app recuerda la carpeta y la última casa. Al servirse por `https`, se puede instalar con el botón
**⬇ Instalar** de la cabecera (o el menú ⋮ de Chrome → *Instalar aplicación*) y funciona sin conexión.

### Pestañas

- **Cuadro** — posiciones del cuadro, con buscador y acceso a sus puntos en cada planta.
- **Registro abierto** — para trabajar con una caja delante: notas, fotos, enlazar cada tubo con el registro al que
  llega y ruta hasta otro registro.
- **Planos** — una planta cada vez, con capas: puntos (luz, enchufe, interruptor; coloreados por circuito), registros
  y una capa por instalación. Los elementos se pueden conectar entre sí.
- **Instalaciones** — las de la casa, con sus elementos. Se crean, renombran y borran aquí; puede haber varias de la
  misma clase.
- **Mantenimiento** — averías, revisiones vencidas o próximas e historial de intervenciones.
- **Sin resolver** — conductores sin identificar o dudosos y posiciones por verificar.
- **Cambios** — todo lo hecho en la app, con «Deshacer».
- **Ajustes** — nombre y notas de la casa, plantas y planos, carpeta.

Las pestañas del cuadro solo salen si la casa tiene alguna instalación de electricidad.

## La carpeta de datos

```
Carpeta elegida/
└─ Mi casa/
   ├─ Mi casa.md
   ├─ Mantenimiento.md
   ├─ Plantas/Sótano.md …
   ├─ Electricidad/          Electricidad.md, Cuadro.md, Puntos.md, Registros/R-1.md …
   ├─ Calefacción/           Calefacción.md, Caldera.md …
   ├─ adjuntos/              planos y fotos
   ├─ copias/                historial de cambios
   └─ papelera/              lo borrado
```

Son notas Markdown con enlaces `[[…]]`: se pueden abrir y editar con MindMap u Obsidian. El formato está en
[`FORMATO-casa.md`](FORMATO-casa.md). Si la carpeta cambia desde otro dispositivo, la app la relee al volver a ella.

**Importar casa (.zip)** copia en la carpeta elegida una casa comprimida, cómodo desde el móvil.

Una carpeta con el `casa.json` de la versión anterior aparece en la lista de casas y se convierte al pulsarla, sin
tocar el original.

## Qué NO subir aquí

Ni notas de tus casas, ni planos, ni fotos. El repositorio es público y git conserva el historial para siempre.
`.gitignore` los bloquea.
