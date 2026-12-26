# 🤝 Contribuir a bible-json

> **Español** | [English](./CONTRIBUTING.en.md)

¡Gracias por tu interés en contribuir a **bible-json**! Tu ayuda hace que este proyecto sea mejor para toda la comunidad. 🎉

---

## 🛠️ Cómo contribuir

### 1. 🐛 Reportar bugs

Usa los [issues](https://github.com/bracodev/bible-json/issues) para reportar errores. Por favor incluye:
- Descripción clara del problema
- Pasos para reproducirlo
- Comportamiento esperado vs. comportamiento actual

### 2. 💡 Sugerir features

Antes de crear un Pull Request grande, abre un [issue](https://github.com/bracodev/bible-json/issues) para discutir la idea y alinearla con la dirección del proyecto.

### 3. 🔀 Pull Requests

1. Haz un fork del repositorio
2. Crea una rama: `git checkout -b feat/mi-feature`
3. Haz tus cambios
4. Asegúrate de que los tests y el lint pasen
5. Haz commit con mensajes claros
6. Haz push y crea un Pull Request

```bash
# Flujo de desarrollo
npm test        # Ejecutar tests
npm run lint    # Ejecutar linter
npm run format  # Formatear código
npm run build   # Compilar proyecto
```

### 4. 🎯 Áreas que necesitan ayuda

- [ ] CLI básico ([Issue #4](https://github.com/bracodev/bible-json/issues/4))
- [ ] Búsqueda de versículos
- [ ] Más traducciones (NVI, LBLA, etc.)
- [ ] Tests adicionales
- [ ] Documentación

---

## 📏 Estándares de código

- Usamos **Prettier** para el formateo de código
- Usamos **oxlint** para linting
- **TypeScript** en modo estricto (`strict: true`)
- Se requieren **tests** para toda nueva funcionalidad

## 💬 Commits

Seguimos la convención [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat: add new feature
fix: resolve bug
docs: update documentation
test: add tests
refactor: code refactoring
```

## ❤️ Código de conducta

Sé respetuoso y constructivo en todas tus interacciones. ¡Toda contribución es bienvenida!

---

Mantenido por **[bracodev](https://braco.dev)** 🌐 · Bajo licencia [MIT](./LICENSE).