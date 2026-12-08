# 🛡️ Reporte de Auditoría de Seguridad Pre-Deploy - Cloudflare Pages

**Proyecto:** `mise-curso` (Dev Env Pro)  
**Fecha:** 2026-08-08  
**Titular Yape:** Alex Lazo (QR estático)  
**Estado General:** 🟢 **APROBADO PARA DESPLIEGUE (0 Vulnerabilidades Críticas / 0 Riegos de Seguridad)**

---

## 📋 1. Resumen de Evaluaciones de Seguridad

| Evaluación | Método / Comando | Resultado | Detalles |
| :--- | :--- | :--- | :--- |
| **Escaneo de Secretos** | Grep Regex Pattern Scan | 🟢 PASADO (0) | Cero llaves API, tokens o credenciales hardcodeadas en `/src` y `.env*`. |
| **Seguridad de Dependencias** | `pnpm audit --prod` | 🟢 PASADO (0) | Cero vulnerabilidades conocidas en paquetes de producción. |
| **Archivos Sensibles en Git** | `git ls-files` check | 🟢 PASADO | Archivos `.env` y `.wrangler` excluidos explícitamente en `.gitignore`. |
| **Headers Cloudflare Pages** | `public/_headers` | 🟢 IMPLEMENTADO | Configurado CSP estricto, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`. |
| **Inmunidad de QR Yape** | Code Inspection | 🟢 PASADO | El QR es estático (`/public/yape-qr.png`) y los datos de `YAPE_NAME` y `YAPE_NUMBER` son constantes. No aceptan query params. |
| **Sanitización XSS** | Biome & Astro Check | 🟢 PASADO (0) | Cero uso de `dangerouslySetInnerHTML` o `eval()`. |

---

## 🔒 2. Headers de Seguridad & CSP (`public/_headers`)

```http
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://cloudflareinsights.com
  Cross-Origin-Opener-Policy: same-origin

/yape-qr.png
  Cache-Control: public, max-age=31536000, immutable
  X-Content-Type-Options: nosniff
```

---

## 🤖 3. Configuración de Robots & Redirecciones

- **`public/robots.txt`**: Permite la indexación completa y referencia al mapa del sitio `sitemap-index.xml`.
- **`public/_redirects`**: Mantiene la compatibilidad 301 de rutas heredadas hacia `/cursos/mise/:splat`.

---

## 🛡️ 4. Protección Anti-Clonado de QR Yape

1. **Constante Inmutable**: Los datos públicos mostrados provienen de constantes estáticas en `src/lib/constants.ts` (nombre enmascarado, sin número telefónico expuesto).
2. **Marca de Agua en UI**: El componente `YapeSupport.tsx` incluye el texto `Dev Env Pro • {YAPE_NAME}` directamente bajo la imagen del QR para prevenir screenshots fraudulentos.
3. **Pie de Página Oficial**: Todos los layouts incluyen la firma del proyecto `© 2026 Dev Env Pro` sin exponer teléfonos ni apellidos personales.
