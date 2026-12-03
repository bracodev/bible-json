# AGENTS.md

## Descripción del proyecto

Bible JSON - traducción Reina Valera 1960. Cada libro es un archivo separado.

## Estructura

```
origen/         # Archivos .txt fuente con versículos: (libro, capítulo, versículo, 'texto')
procesados/     # Archivos .js procesados (actualmente vacíos/defectuosos)
dist/           # Output JSON generado (futuro)
src/            # Código TypeScript (futuro)
```

## Roadmap (4 fases)

### Fase 1: Tests + Tooling

- Tests con Vitest
- ESLint + Prettier
- **NO modificar el código existente todavía**

### Fase 2: TypeScript + Script

- Migrar a TypeScript (`src/index.ts`)
- Procesar todos los libros → JSON

### Fase 2.5: Types + Tipado

- Interfaces para validar estructura JSON

### Fase 3: Mejoras

- Archivo por libro, API npm, CLI

### Fase 4: README

- Documentación completa

## Datos fuente

- 66 libros en `origen/*.txt`
- Formato: `(1, 1, 1, 'En el principio...')`
- 22 arrays para 22 capítulos de Apocalipsis (referencia)

## Comandos (post-fase 1)

```bash
npm test      # Ejecutar tests
npm run lint  # Lintear código
npm run build # Generar JSON (fase 2+)
```

## Cosas que un agente podría perder

- El `index.js` actual solo procesa "apocalipsis", no es genérico
- Los archivos en `procesados/` están vacíos
- Primero hay que agregar tests (fase 1) antes de tocar código
