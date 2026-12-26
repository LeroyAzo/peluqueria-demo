# NAVAJA & LINO — Web Demo de Peluquería de Autor

Landing page editorial para una peluquería de autor, construida con HTML, CSS y JavaScript vanilla, sin paso de build.

## Ver en local

Doble clic a `servir.cmd` (levanta `http://127.0.0.1:4180/`) o abre `index.html` en un navegador.

## Estructura

- `index.html` — página completa (hero, especialidades, tarifas, protocolo de 60 min, diagnóstico capilar interactivo, reseñas y agenda).
- `styles.css` — tokens de diseño, responsive mobile-first, soporte `prefers-reduced-motion`.
- `main.js` — coreografía GSAP + ScrollTrigger + Lenis, diagnóstico capilar y armador de mensaje de cita (placeholder de WhatsApp).
- `assets/images/` — fotografías reales de stock optimizadas en `.webp` + recorte sin fondo (`shears-cutout.webp`).

## Notas

- El formulario de cita usa `WA_PHONE_PLACEHOLDER` en `main.js`; sustituirlo por el número oficial para abrir WhatsApp real.
- Horarios, precios y nombre del estudio son datos de demostración (`data-assumed`).

## Créditos fotográficos

Rawpixel (CC0), Candace McDaniel, Nick Demou & Robin Vanden Berghe / StockSnap (CC0), Pittigrilli & geehairimages / Wikimedia Commons (CC BY-SA 4.0 / CC BY 2.0), MartinThoma / Wikimedia Commons (CC0).
