# 🗺️ Roadmap — `bible-json`

Evolución de **bible-json**, desde sus orígenes como conjunto de archivos JSON hasta convertirse en una API y plataforma bíblica ultrarrápida, gratuita, multiversión y multilingüe (+300 idiomas).

---

## 📜 Del inicio hasta ahora

### Fase 0 · Origen (2018)
- [x] Creación del repositorio original por **José Vladimir Vanegas Pila** bajo licencia **MIT**.
- [x] Transcripción y estructuración inicial de la **Biblia Reina Valera 1960 (RVR1960)** desde archivos `.txt` a JSON.
- [x] Primera distribución en CommonJS (`index.js` y carpeta `procesados/`).

### Fase 1 · Rescate, TypeScript y CLI (2026)
- [x] Migración a **TypeScript** (`strict mode`) y mantenimiento por **Brayan Rincón (`bracodev`)**.
- [x] Incorporación de **Type Guards** (`isBibleJson`, `isBook`) y **Helpers** (`getTotalBooks`, `getTotalChapters`, `getVerseCount`).
- [x] Implementación de la **CLI** (`list`, `info`, `search`, `build`) con búsqueda global, por libro y salida JSON.
- [x] Integración de pruebas automatizadas, **Prettier** y **oxlint**.

### Fase 2 · Refactorización estructural y gobernanza (`v1.2.0` — Actual)
- [x] **Arquitectura TypeScript real:** nuevo punto de entrada (`src/library.ts` y `tsconfig.json`) compilando `.js` y `.d.ts` reales en `dist/`.
- [x] **Exportaciones modernas (`exports`):** soporte completo para `./books/*.json`, `./books` y `./biblia.json` en Node.js moderno y bundlers.
- [x] **Build limpio:** eliminación del `dist/package.json` hardcodeado y limpieza automática de `dist/` antes de compilar.
- [x] **Migración exclusiva a `pnpm`:** eliminación de `package-lock.json` en favor de `pnpm-lock.yaml`.
- [x] **Limpieza y estandarización:** eliminación de código legado (`index.js`, `procesados/`) y renombre de `origen/` a `origin/`.
- [x] **Posicionamiento en npm y GitHub:** metadatos completos (`homepage`, `author.url`, `repository`, `bugs`), keywords ES/EN y topics en GitHub apuntando a [braco.dev](https://braco.dev).
- [x] **Documentación y comunidad bilingüe:** `README`, `CONTRIBUTING`, `CODE_OF_CONDUCT`, `SECURITY`, `NOTICE`, plantillas de *Issues*/*PRs*, `CODEOWNERS` y automatizaciones en `.github/` (`labeler` y `welcome`).

---

## 🚀 Lo que viene

### Fase 3 · Arquitectura de datos multiversión y esquema estándar
- [ ] Definir un **esquema JSON único y versionado** (JSON Schema) compatible con múltiples traducciones e idiomas.
- [ ] Estandarizar identificadores de idioma con **`BCP 47` / `ISO 639`** y códigos únicos por versión (`rvr1960`, `kjv`, etc.).
- [ ] Diseñar el **índice maestro de metadatos** (versión, idioma, licencia, libros, capítulos, versículos y hash de integridad).
- [ ] Garantizar retrocompatibilidad con la estructura actual de `v1.2.0`.

### Fase 4 · Pipeline automatizado de ingestión y validación
- [ ] Construir un pipeline para importar, limpiar y normalizar nuevas fuentes (`.txt`, `.xml`, `.osis`, `.usfm`, `.json`).
- [ ] Añadir validadores automáticos de integridad: conteo de libros, capítulos, versículos vacíos, codificación UTF-8 y caracteres especiales.
- [ ] Documentar el proceso para auditar **licencias y dominio público** antes de aceptar cualquier traducción.
- [ ] Automatizar la compilación y verificación mediante **GitHub Actions** en cada Pull Request de datos.

### Fase 5 · Expansión de versiones en español y base multiversión
- [ ] Integrar nuevas versiones bíblicas compatibles (p. ej. **RV1909**, **Sagradas Escrituras**, **BES**, y otras de dominio público o licencia abierta).
- [ ] Habilitar subrutas de importación en npm por versión y libro para mantener **tree-shaking** y bajo peso de bundle.
- [ ] Añadir utilidades para **comparar versículos** entre dos o más traducciones en la misma llamada.

### Fase 6 · CLI v2 y herramientas de desarrollador
- [ ] Añadir soporte en la CLI para seleccionar versión e idioma (`--version`, `--lang`).
- [ ] Incorporar búsqueda por **rango de pasajes** (ej. `juan 3:16-18`), expresiones exactas y paginación.
- [ ] Permitir exportación directa en múltiples formatos (`json`, `csv`, `txt`, `md`).
- [ ] Añadir caché local opcional para consultas instantáneas offline.

### Fase 7 · Diseño y especificación de la API REST (sencilla y fácil de usar)
- [ ] Diseñar endpoints REST claros, predecibles y consistentes (versiones, libros, capítulos, versículos, rangos y búsqueda).
- [ ] Redactar la especificación completa en **OpenAPI 3.1 / Swagger**.
- [ ] Definir un formato uniforme de respuestas JSON, paginación y manejo de errores descriptivos.
- [ ] Establecer política de versionado estable (`/v1/...`) para no romper integraciones existentes.

### Fase 8 · Motor ultrarrápido y despliegue Edge/CDN (gratuito)
- [ ] Implementar la API sobre infraestructura **Edge / CDN** con latencia ultrabaja y replicación global.
- [ ] Configurar caché agresiva, encabezados `ETag` / `Cache-Control` y compresión **Brotli / Gzip**.
- [ ] Garantizar acceso **100% gratuito**, sin tarjeta ni barreras de presupuesto para proyectos personales, educativos o comerciales.
- [ ] Optimizar tiempos de respuesta en frío (*cold starts*) y lectura directa de artefactos estáticos/indexados.

### Fase 9 · Fiabilidad, observabilidad y protección de servicio
- [ ] Configurar monitoreo continuo de **uptime**, métricas de latencia (p50/p95/p99) y alertas automáticas.
- [ ] Añadir endpoints de `health` y una página pública de estado del servicio (*Status Page*).
- [ ] Implementar pruebas de carga y estrés para validar estabilidad bajo tráfico concurrente.
- [ ] Aplicar *rate limiting* justo y protección anti-abuso que mantenga la API libre y estable para todos.

### Fase 10 · Expansión multilingüe — Ola 1 (idiomas principales)
- [ ] Incorporar traducciones de referencia en idiomas de alta demanda (**inglés, portugués, francés, italiano, alemán, ruso, chino, árabe**, entre otros).
- [ ] Localizar nombres de libros, abreviaturas y metadatos de navegación por idioma.
- [ ] Validar renderizado y normalización para alfabetos no latinos y escrituras de derecha a izquierda (**RTL**).

### Fase 11 · Expansión global — +300 idiomas y comunidad i18n
- [ ] Escalar el catálogo de forma progresiva hacia **más de 300 idiomas y traducciones**.
- [ ] Habilitar flujo comunitario de propuestas y revisión de traducciones mediante plantillas **i18n** dedicadas.
- [ ] Optimizar búsqueda textual multilingüe (insensible a acentos, lematización básica y equivalencias de nombres de libros).
- [ ] Publicar estadísticas y cobertura de idiomas/versiones actualizadas automáticamente.

### Fase 12 · Documentación exhaustiva, playground y ecosistema
- [ ] Lanzar un sitio de documentación completo con guías paso a paso, referencias y **playground interactivo**.
- [ ] Publicar ejemplos listos para copiar en **JavaScript/TypeScript, Node.js, Python, Go, PHP y cURL**.
- [ ] Crear guías de buenas prácticas (caché en cliente, uso offline, integración en apps móviles y web).
- [ ] Evaluar SDKs ligeros oficiales o plantillas de inicio rápido para frameworks populares.

---

## 🤝 ¿Quieres aportar al roadmap?

- 🐛 Reporta un error o propón una mejora en [Issues](https://github.com/bracodev/bible-json/issues).
- 🌍 Propón una nueva traducción o idioma usando la plantilla de **i18n**.
- 🌐 Conoce más del proyecto y su autor en [braco.dev](https://braco.dev).