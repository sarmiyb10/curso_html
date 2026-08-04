# HTML
Lenguaje de marcado de texto, es la parte que nos permite estructurar nuestra pagina web, 
es como el esqueleto de nuestra apicacion .
Su principal objetivo es darle formato semantico a nuestra informacion a travez de uso 
de 'elementos' que esta a su vez esta conformado por 'etiquetas' de apertura y cierre y 'contenido'
>[!TIP] En algunos casos encontraremos los 'elementos' huerfano estos solo estan conformados
por una sola etiqueta.

## Estructura de un elemento en HTML


## Estructura fundmental del documento HTML 
- <!DOCTYPE html> - Declaramos el tipo de documento, este elemento huerfano indica al navegador 
que el documento con el que se esta trabajando y que debera renderizar es 'html',
**siempre debe estar en la primera linea**
- '<html></html>' - Elemento raiz, envuelve todo el contenido de la pagina HTML, este elemento tiene 
dos hijos principales.
- '<head></head>' -Elemento de configuracion, contiene informacion importante sobre el documento como
(titulo,enlaces css, informacion para motores de busqueda, descripcion entre otros).
 - '<title></title>' - Elemento de titulo de pagina, es el hijo de 'head' y define el titulo
que aparecera en la pestaña del navegador
- '<body></body>' -

##  TAREA: estructura de contenido semantico (seccion principales)

# HTML

Lenguaje de marcado de texto, es la parte que nos permite estructurar nuestra página web,  
es como el esqueleto de nuestra aplicación.

Su principal objetivo es darle formato semántico a nuestra información a través del uso  
de elementos, los cuales están conformados por etiquetas de apertura, cierre y contenido.

> [!TIP]
> En algunos casos encontraremos elementos huérfanos, estos solo están conformados
> por una sola etiqueta.

---

# Estructura de contenido semántico (secciones principales)

Las etiquetas semánticas permiten organizar correctamente el contenido de una página web.  
Ayudan al navegador y a los motores de búsqueda a comprender la función de cada sección.

## Etiquetas semánticas principales

### `<header></header>`
Representa la cabecera de la página o de una sección.  
Generalmente contiene el logo, título y menú principal.

### `<nav></nav>`
Define la sección de navegación del sitio web.  
Contiene enlaces o menús principales.

### `<main></main>`
Contiene el contenido principal del documento HTML.  
Solo debe existir un `main` por página.

### `<section></section>`
Agrupa contenido relacionado dentro de una misma sección temática.

### `<article></article>`
Representa contenido independiente como noticias, publicaciones o artículos.

### `<aside></aside>`
Contiene información complementaria o secundaria, como publicidad o enlaces relacionados.

### `<footer></footer>`
Representa el pie de página.  
Generalmente contiene información de contacto, derechos de autor o redes sociales.

---

# Estructura de Texto en HTML

HTML permite organizar y dar significado al contenido de una página web mediante diferentes etiquetas de texto.  
Estas etiquetas ayudan a crear títulos, párrafos, listas, citas, fragmentos de código y mucho más.

---

## Jerarquía de Encabezados

### Descripción
Los encabezados en HTML permiten organizar la información según su importancia.  
Existen 6 niveles de encabezados:

- `<h1>` → Título principal
- `<h2>` → Subtítulos
- `<h3>` → Subtemas
- `<h4>` a `<h6>` → Temas secundarios

Los encabezados ayudan a mejorar la lectura y la estructura de una página web.

### Ejemplo
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Jerarquía de Encabezados</title>
</head>
<body>

    <h1>Título Principal</h1>
    <h2>Subtítulo</h2>
    <h3>Subtema</h3>
    <h4>Detalle</h4>
    <h5>Información Extra</h5>
    <h6>Nota Final</h6>

</body>
</html>
```

---

# Párrafos y Énfasis

## Descripción
Los párrafos se crean con la etiqueta `<p>` y sirven para escribir textos.

Etiquetas de énfasis:
- `<strong>` → Texto importante en negrita
- `<em>` → Texto en cursiva
- `<mark>` → Texto resaltado
- `<small>` → Texto pequeño

Estas etiquetas ayudan a resaltar información importante dentro del contenido.

### Ejemplo
```html
<p>La comida peruana es muy reconocida.</p>

<p>
    El <strong>pollo a la brasa</strong> es uno de los platos más famosos.
</p>

<p>
    Es una comida muy <em>deliciosa</em>.
</p>

<p>
    El ingrediente principal es el <mark>pollo</mark>.
</p>

<p>
    <small>Receta tradicional peruana.</small>
</p>
```

---

# Listas

## Descripción
Las listas permiten organizar información de manera ordenada.

Tipos de listas:
- `<ul>` → Lista desordenada
- `<ol>` → Lista ordenada
- `<li>` → Elementos de lista

Son útiles para mostrar ingredientes, pasos o características.

### Ejemplo
```html
<h2>Ingredientes</h2>

<ul>
    <li>Pollo</li>
    <li>Papas</li>
    <li>Arroz</li>
</ul>

<h2>Preparación</h2>

<ol>
    <li>Lavar los ingredientes</li>
    <li>Cocinar el pollo</li>
    <li>Servir caliente</li>
</ol>
```

---

# Citas y Referencias

## Descripción
Las citas permiten mostrar frases importantes o referencias.

Etiquetas:
- `<blockquote>` → Cita larga
- `<q>` → Cita corta

### Ejemplo
```html
<blockquote>
    "La cocina es el corazón del hogar."
</blockquote>

<p>
    El chef comentó:
    <q>La comida peruana es una de las mejores del mundo.</q>
</p>
```

---

# Código y Texto Técnico

## Descripción
HTML permite mostrar código usando etiquetas especiales.

Etiquetas:
- `<code>` → Fragmentos de código
- `<pre>` → Conserva espacios y saltos

### Ejemplo
```html
<pre>
<code>
body{
    background-color: lightyellow;
}
</code>
</pre>
```

---

# Líneas y Saltos

## Descripción
Estas etiquetas ayudan a ordenar visualmente el contenido.

Etiquetas:
- `<br>` → Salto de línea
- `<hr>` → Línea horizontal

### Ejemplo
```html
<p>
    Nombre: Yosef <br>
    Curso: Diseño Web
</p>

<hr>

<p>Fin del contenido.</p>
```

---

# CSS (cascading style sheets)
cascada de hojas de estilo, es el documento que nso permite darle estilo a nuestros elementos, posisionar, escalar, color, y transiciones.
## maneras de como aplicacion css a nuestro dicumento html
### 1. en linea 
esta manera de aplicar css es asiendo uso de los atributos de una elemento en este caso en especial usando el atributo `style`
```html
<p style="color:blue;size:23px">
    Este es un párrafo con estilo.
</p>
```

> [!TIP] en el caso de los enbibidos y los de archivo externo hay que entender sobre selectores: son manera de como yo identifico un elemento dentro de un documento de html, selector por etiqueta, id  y clase, en el diseño web se recomienda solo usar los selectores de tipo clase.

### 2. embebidos 
este tipo de aplicar estilo nos permite hacer uso de la etiqueta style para poder estilar nuestro elemento, por convencio esta etiqueta al ser de configuracion se debe usar en `head` 
### 3. archivo externo
es la manera correcta y mnas usada para apliacar estilo dentro de un documento`html`, para asociar un archivo externo lo tenemos que haser en nuestra etiqueta de configuracion `head`, asiendo uso de la etiqueta `link` a travez de su atributo `hrf`, en este atributo le indicamos la ruta del archivo que se deb asociar. 
> [!TIP] **Observacion:** una ruta absoluta es la ruta completa del archivo ejm: C:\Users\WILLIAN\OneDrive\Documentos\curso_html, y una ruta relativa es la direccion actual del proyecto ejm: `./`
