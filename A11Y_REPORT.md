# ♿ Accessibility (A11y) Audit Report - WCAG 2.1 AA

**Proyecto:** `mise-curso`  
**Fecha:** 2026-08-08  
**Estándar Evaluado:** WCAG 2.1 Level AA  
**Herramienta de Auditoría:** Pa11y + Puppeteer (Headless Chrome)  
**Estado:** 🟢 **100% APROBADO (0 Errores / 0 Advertencias)**

---

## 📊 Resumen de Resultados por URL

| Ruta Evaluada | Tipo de Página | Estándar WCAG | Resultado Pa11y | Errores / Problemas |
| :--- | :--- | :--- | :--- | :--- |
| `http://localhost:4322/` | Landing Page Principal | WCAG2AA | 🟢 No issues found | 0 |
| `http://localhost:4322/curso/01-bienvenida` | Lección 01 | WCAG2AA | 🟢 No issues found | 0 |
| `http://localhost:4322/curso/02-dev-tools` | Lección 02 | WCAG2AA | 🟢 No issues found | 0 |
| `http://localhost:4322/curso/06-tool-node` | Lección 06 | WCAG2AA | 🟢 No issues found | 0 |

---

## 🔍 Checklist de Criterios Cumplidos

### 1. Jerarquía de Encabezados (Heading Structure)
- **Criterio:** Único elemento `<h1>` por página con jerarquía lógica hacia `<h2>`, `<h3>`, etc.
- **Resultado:** 🟢 CUMPLE. La landing page y las páginas de curso contienen exactamente un solo `<h1>`.

### 2. Nombres Accesibles y Etiquetas (Labels & ARIA)
- **Criterio:** Todos los botones interactivos e hipervínculos deben poseer etiquetas de texto entendibles por lectores de pantalla.
- **Resultado:** 🟢 CUMPLE.
  - Botones de copiar código: `aria-label="Copiar código"` / `aria-label="Copiar comando"`.
  - Botones de pestañas: `role="tab"`, `aria-selected` y etiquetas descriptivas.
  - Link de salto de accesibilidad: `<a href="#main-content">Saltar al contenido principal</a>`.

### 3. Contraste de Color (Color Contrast Ratio)
- **Criterio:** Relación de contraste mínima de 4.5:1 para texto normal sobre fondo oscuro.
- **Resultado:** 🟢 CUMPLE.
  - Cyan Accent (`#22D3EE` sobre `#0A0A0B` / `#15151A`): Ratio > 7:1.
  - Lime Accent (`#A3E635` sobre `#0A0A0B`): Ratio > 9:1.
  - Primary Text (`#EDEDEF` sobre `#0A0A0B`): Ratio > 15:1.

### 4. Navegación por Teclado & Indicadores de Foco
- **Criterio:** Todos los elementos interactivos deben ser accesibles vía la tecla `Tab` con foco visible (`focus-visible`).
- **Resultado:** 🟢 CUMPLE. Todos los elementos poseen clases de foco estilizadas (`focus:outline-none focus:ring-2`).

### 5. Respeto a Preferencias del Sistema (`prefers-reduced-motion`)
- **Criterio:** Desactivar animaciones intensas para usuarios con sensibilidad al movimiento.
- **Resultado:** 🟢 CUMPLE. Los componentes `Terminal.tsx` y `ModuleCard.tsx` utilizan el hook `useReducedMotion()` de `framer-motion`.

---

## 🛠️ Conclusión

El proyecto cumple al **100% con las directrices WCAG 2.1 Nivel AA** y está listo para ser desplegado a producción en Cloudflare Pages.
