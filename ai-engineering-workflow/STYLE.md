# Estilo: whiteboard

Una pizarra blanca donde alguien explica con rotulador: trazo a mano, pocos colores, mucho aire. Inspiración: la estética de Excalidraw y tldraw, sin copiar su marca ni sus assets.

## Dónde vive

| Archivo | Qué hace |
|---|---|
| `slides.md` (frontmatter) | Tema `default`, `colorSchema: light`, fuentes, transición `fade` |
| `styles/index.css` | Tokens `--wb-*`, papel con cuadrícula, código, clases `.wb-box` y `.wb-note` |
| `setup/mermaid.ts` | Mermaid `handDrawn` con la paleta |
| `setup/shiki.ts` | Resaltado de código `github-light` |

Clases disponibles: `<div class="wb-box blue">` (caja a mano; colores `blue`, `red`, `green`, `orange`, `violet`) y `<p class="wb-note">` (anotación en Caveat).

## Principios

1. **Una idea por diapositiva.** Si hace falta leerla, sobra texto. Máximo ~6 líneas y ~25 palabras.
2. **Dibujar antes que escribir.** Un diagrama con 3 cajas y 2 flechas gana a una lista de 5 puntos.
3. **El énfasis se dibuja.** Nada de negrita para destacar: se subraya, se rodea o se resalta a mano.
4. **Imperfecto a propósito, ordenado en estructura.** El trazo es irregular; la alineación y los márgenes, no.

## Lienzo

| Token | Valor | Uso |
|---|---|---|
| `--wb-paper` | `#fdfcf8` | Fondo, blanco roto |
| `--wb-grid` | `#e4e2dc` | Cuadrícula de puntos, 24px |
| `--wb-ink` | `#1e1e1e` | Texto y trazos por defecto |
| `--wb-ink-soft` | `#6b6b6b` | Texto secundario, notas |

Siempre en modo claro: una pizarra no tiene modo oscuro. Fondo con cuadrícula de puntos sutil (`radial-gradient`), sin sombras ni degradados.

## Colores de rotulador

Pocos y con significado fijo. Un color por diapositiva además de la tinta, dos como mucho.

| Color | Trazo | Relleno (pastel) | Significado |
|---|---|---|---|
| Azul | `#1971c2` | `#d0ebff` | Concepto principal, flujo normal |
| Rojo | `#e03131` | `#ffe3e3` | Problema, antipatrón, lo que falla |
| Verde | `#2f9e44` | `#d3f9d8` | Solución, lo que funciona |
| Naranja | `#f08c00` | `#fff3bf` | Atención, matiz, "ojo con esto" |
| Violeta | `#6741d9` | `#e5dbff` | IA / el agente (actor propio en esta charla) |

Rellenos siempre en el tono pastel, nunca en el color de trazo.

## Tipografía

| Rol | Fuente | Slot de Slidev |
|---|---|---|
| Títulos y texto | Shantell Sans | `fonts.sans` |
| Anotaciones al margen | Caveat | `fonts.serif` (clase `font-serif`) |
| Código | JetBrains Mono | `fonts.mono` |

Las tres están en Google Fonts y Slidev las carga desde el frontmatter. Las fuentes manuscritas cansan en bloques largos: por eso la regla de las 6 líneas. Títulos de diapositiva discretos arriba a la izquierda (`h1` 2rem, `h2` 1.5rem); solo la portada lleva título grande. Sin mayúsculas sostenidas.

Para abrir una sección con el título en grande: `<StageTitle>Título</StageTitle>` (con `title:` en el frontmatter de la slide para el índice). Arranca centrado, el clic 1 lo lleva a la esquina y el contenido empieza en `v-click="2"`.

## Énfasis: `v-mark`

Slidev trae `v-mark` (rough-notation), que dibuja el énfasis a mano y además se anima con el clic:

```md
Esto es <span v-mark.underline.blue>importante</span>
Esto <span v-mark.circle.orange>falla</span>
<span v-mark.highlight.yellow>Resaltado</span>
<span v-mark.crossed-off.red>Idea descartada</span>
```

Tipos: `underline`, `circle`, `box`, `highlight`, `strike-through`, `crossed-off`, `bracket`. Uno o dos por diapositiva; si todo está marcado, nada lo está.

Los modificadores de color (`.blue`, `.red`, `.purple`…) usan la paleta de UnoCSS, no la de arriba. Para el tono exacto: `v-mark="{ type: 'circle', color: '#f08c00' }"`.

Ojo: dentro de elementos que aparecen con `v-click`, `v-mark` puede medir mal y dibujar desplazado. Ahí, mejor un trazo SVG propio con `v-click` (como el círculo rojo de "The beginning"), y `SketchArrow` para flechas.

## Diagramas

De más a menos preferido:

1. **Dibujado en Excalidraw o tldraw y exportado como SVG** a `public/`. Es lo que mejor queda y lo más fácil de retocar. Fondo transparente, mismos colores de la tabla.
2. **Mermaid con `look: handDrawn`**, para flujos simples que cambian a menudo. Se configura una vez en `setup/mermaid.ts` con `defineMermaidSetup`, con la fuente y los colores de arriba.
3. **HTML + CSS** con bordes irregulares (`border-radius` asimétrico) solo para cajas sueltas.

Flechas con curva suave, no ortogonales. Etiquetas en Caveat.

## Código

- Fragmentos cortos (≤ 12 líneas), sobre papel: fondo `#f5f3ee`, borde a mano, sin sombra.
- Tema de Shiki claro (`github-light` o similar).
- Las líneas importantes se resaltan con `{2,5}` o se anotan con una flecha, no con comentarios largos.

## Movimiento

- Transición entre diapositivas: `fade`, corta. Nada de deslizamientos ni 3D.
- Revelar por pasos con `v-click` y `v-mark`, como quien va dibujando en la pizarra.

## Qué evitar

- Fotos de stock y fondos de imagen.
- Sombras, degradados, glassmorphism, esquinas perfectamente redondas.
- Iconos rellenos de estilo corporativo: mejor iconos de línea (`carbon:`, `ph:`) o un garabato.
- Más de dos colores de rotulador en la misma diapositiva.
