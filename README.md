# +Sustentable — Landing (massustentable.cl)

Sitio estático (HTML/CSS/JS vainilla, sin build) de la página principal de **+Sustentable**, optimizado para desplegarse en **Cloudflare Pages**.
La plataforma web vive en un proyecto y subdominio aparte: **https://app.massustentable.cl**.

```
massustentable.cl        → Cloudflare Pages (este repositorio: landing estática)
app.massustentable.cl    → Azure (repositorio de la app: React + backend)
```

---

## Estructura del Proyecto

```text
public/                       ← Directorio raíz de publicación en Cloudflare Pages
├── index.html                Landing page principal
├── 404.html                  Fallback: reenvía rutas desconocidas a app.massustentable.cl (conserva ruta, query y hash)
├── _redirects                Redirecciones 301 directas en el Edge de Cloudflare (rutas antiguas de la app)
├── _headers                  Cabeceras HTTP de seguridad (X-Content-Type-Options, Referrer-Policy) y caché
├── css/styles.css            Estilos completos con paleta y tipografías centralizadas en :root
├── js/main.js                Slider interactivo + scroll suave del logo (vanilla JS, sin librerías)
├── img/                      Logotipos extraídos en PNG optimizado (logo, isotipo, Corfo, Social Renovable)
├── robots.txt                Control de indexación para buscadores
└── sitemap.xml               Mapa de sitio para Google Search Console
scripts/
└── test.sh                   Suite de pruebas automatizadas (33 validaciones de rutas, assets y redirecciones)
```

---

## Ver y Probar en Local

1. **Opción rápida:** Puedes abrir `public/index.html` con doble clic en tu navegador (todas las rutas relativas funcionan).
2. **Con el emulador oficial de Cloudflare Pages (Wrangler):**
   Permite comprobar las redirecciones 301 de `_redirects` y las cabeceras de `_headers` de forma idéntica a producción:
   ```bash
   npx wrangler pages dev public --port 8788
   ```
   Y en otra terminal puedes ejecutar el script de pruebas automatizado:
   ```bash
   ./scripts/test.sh http://localhost:8788
   ```
