# Contributing to bible-json

¡Gracias por tu interés en contribuir! 🎉

## Cómo contribuir

### 1. Reportar bugs

Usa los [issues](https://github.com/bracodev/bible-json/issues) para reportar bugs. Incluye:
- Descripción clara del problema
- Pasos para reproducir
- Expected vs actual behavior

### 2. Sugerir features

Antes de crear un PR grande, crea un issue para discutir la idea.

### 3. Pull Requests

1. Fork el repositorio
2. Crea una rama: `git checkout -b feat/mi-feature`
3. Haz tus cambios
4. Asegúrate que tests y lint pasen
5. Commit con mensajes claros
6. Push y crea un Pull Request

```bash
# Development workflow
npm test        # Run tests
npm run lint    # Lint
npm run format  # Format
npm run build   # Build
```

### 4. Áreas que necesitan ayuda

- [ ] CLI básico ([Issue #4](https://github.com/bracodev/bible-json/issues/4))
- [ ] Búsqueda de versículos
- [ ] Más traducciones (NVI, LBLA, etc.)
- [ ] Tests adicionales
- [ ] Documentación

## Estándares de código

- Usamos Prettier para formateo
- Usamos oxlint para linting
- TypeScript con strict mode
- Tests requeridos para nueva funcionalidad

## Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: resolve bug
docs: update documentation
test: add tests
refactor: code refactoring
```

## Código de conducta

Sé respetuoso y constructivo. Welcome to all contributions!