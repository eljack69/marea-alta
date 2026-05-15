# Marea Alta · Surf, islas y mar

Landing estática de demostración para una agencia de viajes ficticia especializada
en retiros isleños de surf, vela y free dive (Polinesia Francesa, Fiji, Hawái,
Maldivas y Mentawai).

> **Aviso:** Marea Alta es una **marca ficticia** creada únicamente como pieza
> de portafolio. Dirección, teléfono, correos y redes sociales son **placeholders
> verosímiles** y no corresponden a ninguna empresa real.

## Stack
- HTML5 semántico (sin frameworks, sin build step).
- CSS moderno (custom properties, grid, flexbox, `clamp()`).
- JavaScript vanilla (menú móvil, filtro de olas, animaciones IntersectionObserver).
- Fuentes vía Google Fonts: DM Sans, Familjen Grotesk, Big Shoulders Display.
- Imágenes desde Unsplash CDN (URLs estables con parámetros `auto=format&fit=crop`).

## Estructura
```
marea-alta/
├── index.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/styles.css
    └── js/main.js
```

## Secciones
1. **Nav** sticky con menú móvil hamburguesa.
2. **Hero** fullbleed con foto de ola tropical + dos CTAs + métricas rápidas.
3. **Retiros** — 4 cards (Mentawai, Bora Bora, Maldivas, Fiji) con tag por tipo.
4. **Catálogo de olas** — lista editorial filtrable por dificultad (chips/tabs).
5. **Filosofía / Slow surf** — collage de 2 imágenes + manifiesto + bullet list.
6. **Cita de viajera** sobre fondo oscuro contrastado.
7. **Reservar** — bloque cyan/gradiente con CTA a correo placeholder.
8. **Footer** con contacto, redes y boletín.

## Identidad visual
- **Paleta:** cyan/turquesa `#2dc1d6` + `#4fd6c2`, coral `#ff6b5b`, blanco arena
  `#fbf6ee`, gris piedra océano `#324b53`, amarillo sol `#ffc756`.
- **Mood:** fresco minimalista veraniego, surf-shop premium, retiro insular.
- **Tipografía:** sans humanista (DM Sans) + display grotesque (Familjen Grotesk)
  con acentos en Big Shoulders Display para números/eyebrows.

## Accesibilidad
- `lang="es"`, jerarquía de encabezados correcta, `aria-label` en botones-icono.
- Skip-link al contenido principal.
- Foco visible con outline coral.
- `prefers-reduced-motion` respetado (anula animaciones y zoom de hero).
- Contraste AA en todas las combinaciones de texto sobre fondo.

## SEO
- `<title>`, `<meta description>`, Open Graph y Twitter Cards.
- `<link rel="canonical">` a `https://eljack69.github.io/marea-alta/`.
- `robots.txt` + `sitemap.xml`.

## Performance
- `fetchpriority="high"` en imagen hero.
- `loading="lazy"` en el resto de imágenes.
- `defer` en el JS.
- Preconnect a Google Fonts y Unsplash CDN.
- Sin dependencias externas más allá de fuentes y CDN de imagen.

## Despliegue
Pensado para `https://eljack69.github.io/marea-alta/` (GitHub Pages).
El deploy lo gestiona el dueño del proyecto; este directorio solo contiene
los archivos estáticos.

## Datos ficticios (placeholders)
- **Dirección:** Av. del Mar 88, Punta Hermosa — Lima, Perú.
- **Teléfono:** +51 1 555 0144.
- **Correo:** hola@mareaalta.demo · boletin@mareaalta.demo.
- **Redes:** @mareaalta.surf (Instagram), YouTube · Marea Alta, Spotify · Tide Sessions.
- **Testimonio:** “Lucía Mendiola” — personaje inventado.
