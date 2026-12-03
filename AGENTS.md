# AGENTS.md

## Descripción del proyecto

Bible JSON - traducción Reina Valera 1960.

## Estructura

```
origen/      # Archivos .txt fuente: (libro, capítulo, versículo, 'texto')
dist/        # Output JSON generado
src/         # Código TypeScript
tests/       # Tests con Vitest
```

## Roadmap

- ✅ Fase 1: Tests + Tooling (Vitest, oxlint, Prettier)
- ✅ Fase 2: TypeScript + Script de procesamiento
- ✅ Fase 2.5: Types + Tipado (type guards + helpers)
- ✅ Fase 3: Mejoras (archivo por libro, API npm, CLI)
- ✅ Fase 4: README

## Comandos

```bash
npm run build   # Generar JSON
npm test        # Ejecutar tests
npm run lint    # Lintear código
npm run format  # Formatear código
```

## Output

- `dist/biblia.json` - Todos los 66 libros (1189 capítulos)
- `dist/index.json` - Lista de libros disponibles

## Cosas que un agente podría perder

- El `index.js` original solo procesa "apocalipsis", no es genérico
- Los archivos en `procesados/` están vacíos (deprecated)
- Build genera JSON en `dist/`, no en `procesados/`