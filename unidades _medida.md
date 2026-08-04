# unidades de medida en diseño web

## Unidades absolutas
Tamaño fijo, no cambia según pantalla.

| Unidad | Ejemplo | Cuándo se usa |
| --- | --- | --- |
| px | `font-size: 16px` | Bordes, sombras, íconos. Cuando necesitas exactitud |
| cm/mm | `width: 21cm` | Para imprimir en PDF/print CSS |

## Unidades relativas
Se adaptan según pantalla o elemento padre. Son las mejores para responsive.

| Unidad | Ejemplo | Cuándo se usa |
| --- | --- | --- |
| % | `width: 50%` | Ancho de contenedores. Ocupa % del padre |
| em | `font-size: 1.5em` | Tamaño de texto relativo al padre. Para escalado |
| rem | `font-size: 1rem` | Relativo al `<html>`. Ideal para tipografía global |
| vw/vh | `height: 100vh` | 100% del ancho/alto de la pantalla. Para banners full screen |

## Regla de oro 2026
Usa `rem` para texto, `%` para layouts, `px` para detalles, `vh/vw` para secciones hero. Así tu web se ve bien en celular y PC.