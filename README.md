# Colorfly Studio - Palette Generator

## Descripción

Colorfly Studio es una herramienta web frontend para generar propuestas de paletas de colores de forma rápida e intuitiva. Está diseñada como una utilidad para agencias de branding que necesitan explorar combinaciones de color al momento.

## Funcionalidades

- **Generación automática de paletas**: Al cargar la aplicación se muestra una paleta de 5 colores aleatorios.
- **Nueva paleta**: Un botón principal genera 5 nuevos colores aleatorios con animaciones de entrada.
- **Copiar color individual**: Al hacer clic en una tarjeta de color, su código HEX se copia al portapapeles con feedback visual.
- **Copiar paleta completa**: Un botón secundario copia los 5 códigos HEX separados por salto de línea.
- **Contraste dinámico**: El texto de cada tarjeta se adapta automáticamente (blanco o negro) según el color de fondo para garantizar legibilidad.
- **Diseño responsive**: Se adapta a desktop, tablet y móvil mediante CSS Grid.
- **Accesibilidad completa**: Navegación por teclado, estados de foco visibles, aria-labels, aria-live para feedback y HTML semántico.

## Tecnologías

- **HTML5** — Estructura semántica.
- **CSS3** — Grid, Flexbox, custom properties, animaciones, responsive design.
- **JavaScript vanilla** — Sin frameworks ni dependencias externas.
- **Google Fonts** — Tipografía Inter.

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/colorfly-palette-generator.git

# Entrar al directorio
cd colorfly-palette-generator

# Abrir index.html en el navegador
# No se requiere servidor de desarrollo; es una aplicación estática.
```

## Uso

1. Al abrir la aplicación se genera automáticamente una paleta de 5 colores.
2. Pulsa **"Generar nueva paleta"** para crear una nueva combinación.
3. Haz clic en cualquier tarjeta de color para copiar su código HEX al portapapeles.
4. Pulsa **"Copiar paleta"** para copiar los 5 códigos HEX de una vez.
5. Navega con teclado usando Tab, Enter y Espacio.

## Accesibilidad

- HTML semántico con `<header>`, `<main>`, `<footer>`, `<section>` y `role` cuando es necesario.
- Todos los controles interactivos son botones reales (`<button>`).
- Navegación completa por teclado (Tab, Enter, Espacio).
- Estados `:focus-visible` con outline de alto contraste.
- `aria-label` descriptivos en las tarjetas de color.
- `aria-live="polite"` en el región de feedback para lectores de pantalla.
- No se utiliza solo el color para transmitir información; el código HEX siempre es visible.
- Contraste de texto calculado dinámicamente según el color de fondo.
- Respeto a `prefers-reduced-motion`.

## Decisiones técnicas

- **JavaScript vanilla** para demostrar dominio de fundamentos sin depender de frameworks.
- **IIFE** para encapsular el módulo y evitar contaminar el scope global.
- **Clipboard API con fallback** usando `document.execCommand('copy')` si la API moderna no está disponible.
- **CSS custom properties** para facilitar la personalización del diseño.
- **CSS Grid** para el layout responsive de las tarjetas de color.
- **Cálculo de luminancia relativa** según WCAG para determinar el color de texto óptimo.

## Mejoras futuras

- Bloquear colores individuales durante la regeneración.
- Guardar paletas en `localStorage` para persistencia.
- Exportar paletas en formato PNG, SVG o PDF.
- Soporte para formatos RGB y HSL además de HEX.
- Modo oscuro / claro con detección de preferencia del sistema.
- Paletas predefinidas o basadas en tendencias.
- Generación de paletas armónicas (complementarios, análogos, triádicos).
- Compartir paleta mediante URL con colores codificados.
- Búsqueda de colores por nombre.
