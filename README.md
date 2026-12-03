# bible-json

Biblia Reina Valera 1960 en formato JSON.

## Instalación

```bash
npm install bible-json
```

## Uso

### Importar toda la Biblia

```javascript
import bible from 'bible-json';

const genesis = bible.genesis;       // Array de capítulos
const chapter1 = genesis[0];          // Array de versículos
const verse1 = chapter1[0];           // "En el principio creó Dios los cielos y la tierra."
```

### Importar un libro específico

```javascript
import genesis from 'bible-json/books/genesis.json';
import exodo from 'bible-json/books/exodo.json';
```

### Usar desde URL (sin instalar)

```javascript
const response = await fetch('https://raw.githubusercontent.com/bracodev/bible-json/master/dist/biblia.json');
const bible = await response.json();
```

## Estructura

```
origen/           # Archivos fuente .txt
dist/             # Output JSON
├── biblia.json   # Todos los libros
├── index.json    # Índice de libros
├── books/        # Archivos individuales
│   ├── genesis.json
│   ├── exodo.json
│   └── ...
└── package.json  # Config npm
```

## API

### Type Guards

```typescript
import { isBibleJson, isBook, type BibleJson } from 'bible-json';

if (isBibleJson(data)) {
    // TypeScript sabe que data es BibleJson
}
```

### Helpers

```typescript
import { getTotalBooks, getTotalChapters, getVerseCount } from 'bible-json';

getTotalBooks(bible);          // 66
getTotalChapters(bible);       // 1189
getVerseCount(bible, 'genesis'); // 1533
```

## Comandos

```bash
npm run build     # Genera los JSON
npm test          # Ejecuta tests
npm run lint      # Lintea código
npm run format    # Formatea código
```

## Contribuir

Ver [CONTRIBUTING.md](./CONTRIBUTING.md).

## Issues

- [CLI básico](https://github.com/bracodev/bible-json/issues/4)

## Licencia

MIT