# Formato de los datos

Los datos son una carpeta normal con unos pocos archivos Markdown, planos y fotos. La app solo lee y escribe en la
carpeta que se elige; nada viaja con ella. Se pueden abrir y editar con cualquier editor, MindMap, Obsidian o una IA.

## Estructura

```
Casas/                    ← la carpeta que se elige en la app
└─ Mi casa/               ← una casa (puede haber varias)
   ├─ Mi casa.md          la casa: notas, plantas y mantenimiento
   ├─ Electricidad.md     una instalación entera: cuadro, puntos, registros y elementos
   ├─ Calefacción.md      otra instalación (puede haber varias de la misma clase)
   ├─ adjuntos/           planos y fotos
   ├─ copias/             historial de cambios y versiones en conflicto (se puede borrar)
   └─ papelera/           instalaciones borradas desde la app
```

También se puede elegir directamente la carpeta de una casa: la app la abre como única. No se leen `papelera/`,
`archived/`, `copias/` ni lo que empieza por punto.

## La casa: `tipo: casa`

```markdown
---
tipo: casa
formato: 2
---

Notas libres de la casa.

## Plantas

### Sótano

- Plano: ![[Plano Sótano.jpg]]

Notas de la planta (se ven bajo el plano).

## Mantenimiento

| Fecha | Instalación | Elemento | Qué se hizo | Quién | Coste | Revisión |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-10-02 | Calefacción | Caldera | Revisión anual | Técnico | 80 | sí |
```

El orden de las plantas es el de los botones del plano.

## Una instalación: `tipo: instalacion`

El nombre de la instalación es el del archivo. `clase` es Electricidad, Calefacción, Agua, Desagües, Gas, Red y TV,
Clima, Seguridad u Otra. Las secciones que no hagan falta no están.

```markdown
---
tipo: instalacion
clase: Electricidad
---

Notas libres de la instalación.

## Cuadro

| Posición | Tipo | Qué alimenta | Por verificar | Notas |
| --- | --- | --- | --- | --- |
| 35-36 | Automático | Luces del sótano |  |  |

## Puntos

| Planta | Estancia | Tipo | Circuito | X | Y | Notas |
| --- | --- | --- | --- | --- | --- | --- |
| Sótano | Garaje | Luz | 35-36 | 0.6306 | 0.7914 |  |

## Registros

### R-1

- Planta: Sótano
- Posición: 0.412, 0.653
- Ubicación: Encima de la puerta
- Aviso: sin tierra

Notas libres de la caja. Ver también [[R-2]].

#### Conductores

| Qué es | Recorrido | Estado | Tipo | Conecta con | Circuito | Notas |
| --- | --- | --- | --- | --- | --- | --- |
| Luces del garaje | R-1-L2 → R-2-T1 | conocido | Luz | R-2 | 35-36 |  |

#### Fotos

![[R-1 abierta.jpg]] Caja abierta

## Elementos

### Caldera

- Tipo: Caldera
- Planta: Sótano
- Posición: 0.2, 0.31
- Estancia: Cuarto de calderas
- Estado: Por revisar
- Marca: …
- Instalado: 2019-05-01
- Revisar cada: 12 meses
- Última revisión: 2026-10-02

Notas libres.

#### Conexiones

| Hasta | Tipo | Notas |
| --- | --- | --- |
| Colector | Ida |  |

#### Fotos
```

## Reglas

- **Cada registro, elemento y planta es una ficha `### Nombre`**: primero las propiedades `- Clave: valor`, una línea en
  blanco, las notas libres y los apartados `####`. El nombre no se repite dentro de una casa y es con lo que se enlaza
  en las tablas: si se cambia a mano hay que cambiarlo en todas partes (desde la app lo hace sola).
- Posición, X e Y van de 0 a 1 sobre la imagen del plano, desde la esquina superior izquierda. Sin ellas = sin ubicar.
- Estado de un conductor: `conocido`, `dudoso` o `desconocido`. De un elemento: vacío (funciona), `Por revisar` o
  `Averiado`. Tipo de un punto: Luz, Enchufe, Interruptor u Otro.
- Fechas `AAAA-MM-DD`. En las tablas, `|` se escribe `\|` y el salto de línea `<br>`.
- En las notas de una ficha los títulos son `####` o menores. `[[Nombre]]` enlaza con otra ficha.
- Las fotos y planos son archivos de `adjuntos/`, nombrados `![[archivo.jpg]]`.

## Lo que se garantiza

- Propiedades, columnas y texto que la app no conoce se conservan al guardar (las secciones `##` ajenas pasan a las
  notas de la instalación).
- Solo se escriben los archivos que cambian. Si uno cambió fuera mientras se editaba, se juntan las dos versiones si
  tocaron fichas o secciones distintas; si tocaron la misma, manda la de la carpeta y la de la app queda en
  `copias/conflicto <fecha> <nombre>.md`.
- `copias/cambios-AAAA-MM.jsonl` tiene una línea por cambio (`ts`, `col`, `accion`, `etiqueta`, `antes`, `despues`), y
  es lo que permite deshacer desde «Cambios».

## Formato 1 (una nota por registro)

La casa sin `formato: 2` y con notas sueltas de `tipo` planta, registro, elemento, cuadro, puntos o mantenimiento se
sigue leyendo: al abrirla la app ofrece reunirla, y al importarla en `.zip` se reúne sola.

## `casa.json` (formato anterior)

La primera versión guardaba todo en un `casa.json` con `planos/` y `fotos/`. Si la carpeta elegida, o una subcarpeta,
tiene ese archivo, la app ofrece convertirlo: crea una casa nueva con este formato y deja el original como estaba.
Claves: `casa.nombre`, `plantas[]` (`id`, `nombre`, `plano`, `nota`), `electrico` (`circuitos`, `puntos`, `cajas`,
`conductores`, los mismos campos que el artefacto), `elementos[]`, `tramos[]`, `historial[]`. Las fotos son rutas o
`{archivo, nota}`.
