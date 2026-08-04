# 📦 Elementos en Bloque vs. Elementos en Línea en HTML

En HTML, los elementos visuales se comportan principalmente de dos formas al renderizarse en el navegador:

---

## 🧱 1. Elementos en Bloque (`display: block`)
* Ocupan todo el ancho disponible de la pantalla (100%).
* Siempre empiezan en una **nueva línea**.
* Se les puede aplicar propiedades de `width`, `height`, `margin` y `padding`.

**Ejemplos:**
* `<div>`, `<p>`, `<h1>` a `<h6>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<ul>`, `<li>`.

---

## 🔗 2. Elementos en Línea (`display: inline`)
* Solo ocupan el espacio necesario para su contenido.
* **No** inician en una nueva línea (se colocan uno al lado del otro).
* **No** respetan propiedades de `height` ni `width` fijas.

**Ejemplos:**
* `<span>`, `<a>`, `<strong>`, `<em>`, `<img>` (inline-block).

---

## 💡 Consejo CSS
Puedes cambiar este comportamiento en cualquier momento usando CSS:
```css
/* Convierte un enlace en un botón que ocupa toda la fila */
a {
    display: block;
}