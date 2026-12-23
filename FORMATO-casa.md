# Formato de los datos

Los datos son una carpeta normal con notas Markdown, planos y fotos. La app solo lee y escribe en la carpeta que se
elige; nada viaja con ella. Las notas llevan propiedades YAML arriba y enlaces `[[…]]`, así que se pueden abrir y
editar también con MindMap u Obsidian.

## Estructura

```
Casas/                          ← la carpeta que se elige en la app
├─ Mi casa/                     ← una casa o instalación (puede haber varias)
│  ├─ Mi casa.md                tipo: casa
│  ├─ Mantenimiento.md          tipo: mantenimiento
│  ├─ Plantas/
│  │  └─ Sótano.md              tipo: planta
│  ├─ Electricidad/             ← una instalación (puede haber varias, también de la misma clase)
│  │  ├─ Electricidad.md        tipo: instalacion
│  │  ├─ Cuadro.md              tipo: cuadro
│  │  ├─ Puntos.md              tipo: puntos
│  │  └─ Registros/
│  │     └─ HS-C4.md            tipo: registro
│  ├─ Calefacción/
│  │  ├─ Calefacción.md         tipo: instalacion
│  │  └─ Caldera.md             tipo: elemento
│  ├─ adjuntos/                 planos y fotos
│  ├─ copias/                   historial de cambios y versiones en conflicto (se puede borrar)
│  └─ papelera/                 lo borrado desde la app
└─ Playa/ …
```

También se puede elegir directamente la carpeta de una casa: la app la abre como única.

- Lo que decide qué es cada nota es su propiedad `tipo`, no la carpeta en la que está. La excepción es la
  instalación: un cuadro, unos puntos, un registro o un elemento pertenecen a la instalación en cuya carpeta (o
  subcarpeta) están.
- **El nombre del archivo es el nombre de la cosa** y no se repite dentro de una casa. Desde la app, renombrar arrastra
  todos los enlaces.
- No se leen `papelera/`, `archived/`, `copias/` ni lo que empieza por punto.

## Qué hay en cada nota

El texto libre de cualquier nota son sus **notas**. Las secciones `## …` que siguen las maneja la app.

| tipo | Propiedades | Sección |
| --- | --- | --- |
| `casa` | — | — |
| `planta` | `orden` | `## Plano`: `![[plano.jpg]]` |
| `instalacion` | `clase`: Electricidad, Calefacción, Agua, Desagües, Gas, Red y TV, Clima, Seguridad u Otra | — |
| `cuadro` | — | `## Posiciones`: Posición, Tipo, Qué alimenta, Por verificar, Notas |
| `puntos` | — | `## Puntos`: Planta, Estancia, Tipo (Luz, Enchufe, Interruptor, Otro), Circuito, X, Y, Notas |
| `registro` | `planta`, `x`, `y`, `ubicacion`, `aviso` | `## Conductores`: Qué es, Recorrido, Estado (conocido, dudoso, desconocido), Tipo, Conecta con, Circuito, Notas · `## Fotos` |
| `elemento` | `aparato`, `planta`, `x`, `y`, `estancia`, `estado` (ok, revisar, averia), `marca`, `instalado`, `revision_meses`, `ultima_revision` | `## Conexiones`: Hasta, Tipo, Notas · `## Fotos` |
| `mantenimiento` | — | `## Intervenciones`: Fecha, Instalación, Elemento, Qué se hizo, Quién, Coste, Revisión |

- `x` e `y` van de 0 a 1 sobre la imagen del plano, desde la esquina superior izquierda. Vacías = sin ubicar.
- Las fechas son `AAAA-MM-DD`.
- En las tablas, `|` se escribe `\|` y el salto de línea `<br>`.
- Las fotos son `![[archivo.jpg]] pie de foto`, una por línea.
- Un conductor se apunta en el registro donde está; «Conecta con» es el registro del otro extremo.

## Ejemplo de registro

```markdown
---
tipo: registro
planta: "[[Sótano]]"
x: 0.412
y: 0.653
ubicacion: Encima de la puerta
aviso: sin tierra
---

Se abre con destornillador plano. Ver también [[R-2]].

## Conductores

| Qué es | Recorrido | Estado | Tipo | Conecta con | Circuito | Notas |
| --- | --- | --- | --- | --- | --- | --- |
| Luces del garaje | R-1-L2 → R-2-T1 | conocido | Luz | [[R-2]] | 35-36 |  |

## Fotos

![[R-1 abierta.jpg]] Caja abierta
```

## Lo que se garantiza

- Propiedades, columnas, secciones y texto que la app no conoce se conservan al guardar.
- Solo se escriben las notas que cambian. Si una cambió fuera mientras se editaba, manda la de la carpeta y la versión
  de la app queda en `copias/conflicto <fecha> <nombre>.md`.
- `copias/cambios-AAAA-MM.jsonl` tiene una línea por cambio (`ts`, `col`, `accion`, `etiqueta`, `antes`, `despues`), y
  es lo que permite deshacer desde «Cambios».

## `casa.json` (formato anterior)

La primera versión guardaba todo en un `casa.json` con `planos/` y `fotos/`. Si la carpeta elegida, o una subcarpeta,
tiene ese archivo, la app ofrece convertirlo: crea una casa nueva con este formato y deja el original como estaba.
Claves: `casa.nombre`, `plantas[]` (`id`, `nombre`, `plano`, `nota`), `electrico` (`circuitos`, `puntos`, `cajas`,
`conductores`, los mismos campos que el artefacto), `elementos[]`, `tramos[]`, `historial[]`. Las fotos son rutas o
`{archivo, nota}`.
