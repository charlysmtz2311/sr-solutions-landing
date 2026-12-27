# SR Solutions — Landing Page Oficial

Landing page one-page moderna, responsive (mobile-first) y orientada a conversión para **SR Solutions** (Consultoría Digital, Desarrollo Web, Cotizadores Digitales, Aplicaciones a la Medida en AppSheet/Google Workspace, Kommo CRM Certificado, Dashboards en Looker Studio y Marketing Digital).

Operando desde **Morelia, Michoacán** con atención remota en **todo México**.

## Dominio e infraestructura registrada
- **Dominio oficial (producción):** `srsolutionsmx.com` (adquirido y administrado en **Cloudflare Registrar**)
- **Vista previa temporal (staging):** `https://charlysmtz2311.github.io/sr-solutions-landing/` (GitHub Pages en rama `main`)
- **Repositorio GitHub:** `charlysmtz2311/sr-solutions-landing`

## Estructura del proyecto

```text
.
├── index.html          # Estructura semántica, SEO (canonical srsolutionsmx.com) y JSON-LD
├── robots.txt          # Directivas de indexación y ruta al sitemap
├── sitemap.xml         # Mapa del sitio para https://srsolutionsmx.com/
├── css/
│   └── styles.css      # Sistema visual (azul marino #081B33 y dorado #F5A623)
├── js/
│   └── main.js         # Canvas animado, filtros, modal de video y mini-cotizador WhatsApp
└── assets/
    ├── logos/          # Logotipos oficiales, isotipo limpio y GIF animado
    └── redes/          # Piezas gráficas de servicios, comparativas, FAQ y video showcase
```

## Cómo publicar en `srsolutionsmx.com` con Cloudflare Pages (cuando terminen los ajustes)
1. Entra a [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Selecciona **`charlysmtz2311/sr-solutions-landing`** (rama `main`).
3. Configuración de build:
   - **Framework preset:** `None`
   - **Build command:** *(dejar vacío)*
   - **Build output directory:** `/`
4. Haz clic en **Save and Deploy**.
5. Dentro del proyecto de Pages, ve a **Custom domains** → **Set up a custom domain**:
   - Agrega `srsolutionsmx.com` (Cloudflare creará los registros DNS y el certificado SSL automáticamente porque el dominio ya está en tu misma cuenta).
   - Opcionalmente agrega `www.srsolutionsmx.com` para redirigir al dominio principal.
6. *(Opcional recomendado)* En **Email → Email Routing** dentro de `srsolutionsmx.com` en Cloudflare puedes activar gratis un correo profesional como `contacto@srsolutionsmx.com` reenviado a `charlysmtz.2311@gmail.com`.

## Contacto
- **Web:** `https://srsolutionsmx.com`
- **WhatsApp:** [443 246 7109](https://wa.me/524432467109)
- **Correo:** charlysmtz.2311@gmail.com
- **Ubicación:** Morelia, Michoacán, México
