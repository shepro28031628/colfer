# COLFEK S.A.S. — Sitio web

Sitio de COLFEK S.A.S. (producción técnica, sonido, iluminación, pantallas LED, estructuras y montaje de escenarios en Bogotá), hecho con [Nuxt 4](https://nuxt.com) y publicado en Vercel.

**Producción:** https://colfek-sas.vercel.app
**Código:** https://github.com/shepro28031628/colfer

## Páginas

| Ruta         | Contenido                                                    |
| ------------ | ------------------------------------------------------------ |
| `/`          | Escenario animado, quiénes somos, servicios, por qué elegirnos |
| `/nosotros`  | Descripción, tipos de evento, misión y visión                |
| `/servicios` | Los 8 servicios                                              |
| `/contacto`  | Teléfonos, Instagram, QR y formulario que abre WhatsApp      |

## Dónde editar

- Textos (servicios, razones, número de WhatsApp): `app/utils/content.ts`
- Páginas: `app/pages/`
- Secciones reutilizables: `app/components/`
- Estilos: `app/assets/css/main.css`
- Logo: `public/logo.webp`

## Créditos

- Sonido de la intro (`public/audio/intro.mp3`): "Epic movie trailer whoosh impact" de [Mixkit](https://mixkit.co/free-sound-effects/cinematic/), bajo la Mixkit Sound Effects Free License (uso comercial gratuito, sin atribución obligatoria).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción (pre-renderiza todas las páginas)
```

## Despliegue

El repositorio está conectado a Vercel: cada `git push` a `main` publica el sitio automáticamente.
Para publicar a mano: `npx vercel deploy --prod`.
