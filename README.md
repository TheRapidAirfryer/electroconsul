# Electroconsul

Sitio web de Electromecánica y Consultorías (Electroconsul), San Pedro Sula, Honduras.

Es un sitio estático (HTML, CSS y JavaScript, sin compilación).

## Ver en local

Abra `index.html` en el navegador, o sirva la carpeta:

```
npx serve .
```

## Publicar en Vercel

1. En vercel.com/new importe este repositorio.
2. Framework Preset: **Other**. No necesita comando de build ni carpeta de salida.
3. Cada push a `main` se publica automáticamente.
4. Para el dominio: Project → Settings → Domains.

## Estructura

- `index.html`: inicio
- `nosotros.html`: historia, misión, visión y valores
- `servicios.html`: servicios por categoría y proceso de trabajo
- `proyectos.html`: galería de proyectos y clientes
- `equipos.html`: renta de grúa y venta de materiales
- `contacto.html`: datos de contacto y formulario (envía por WhatsApp)
- `privacidad.html`: aviso de privacidad
- `404.html`: página de error
- `css/styles.css` y `js/main.js`: estilos y scripts compartidos
- `img/`: logo, favicon y fotos (optimizadas)
