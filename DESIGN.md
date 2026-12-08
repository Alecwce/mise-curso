# DESIGN.md - MISE CURSO DEV + ANIME TERMINAL

## Visual Theme & Atmosphere
Vibe: Terminal de dev pro de noche, con alma anime. Dark void #0A0A0B, bloques de código como en Warp, tipografía brutalista de Vercel. Animado, no estático. Sensación de estar hackeando tu entorno.

## Color Palette
- bg: #0A0A0B (void black)
- surface: #15151A (card)
- border: #232326
- text-primary: #EDEDEF
- text-muted: #9CA3AF
- accent-cyan: #22D3EE (comandos mise)
- accent-lime: #A3E635 (success, installed ✓)
- accent-pink: #F472B6 (anime glow, hover)

## Typography
- Display: Geist Sans 800 (títulos)
- Mono: Geist Mono / JetBrains Mono (todo código y terminal)
- Body: Inter 400

## Component Stylings
- Cards: bg surface, border 1px, rounded 12px, con glow en hover (pink/cyan)
- Buttons: pill 999px, bg white text black, hover scale 1.02 + glow
- Terminal Blocks: estilo Warp, bloques con header (punto rojo/amarillo/verde), prompt $ en cyan, salida en muted. Animación de typing.
- Badges: mono, uppercase, bg accent con opacidad 15%

## Layout Principles
- Grid 12 cols, max-w 1200px, centrado
- Secciones con mucho aire (py-24)
- Manga halftone pattern sutil en el fondo del hero (opacidad 4%)

## Animation (IMPORTANTE - todo piola)
- Hero: terminal escribiendo `mise use node@26` con efecto typewriter
- Scroll reveal con framer-motion (stagger 0.1)
- Cards con tilt en hover + border glow animado
- Fondo con grid que se mueve lento

## Do's and Don'ts
- DO: mucho código, mucho mono, mucho negro
- DON'T: colores de cocina, fotos de comida, ilustraciones corporate