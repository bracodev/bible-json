# bible-json

[![npm version](https://img.shields.io/npm/v/bible-json.svg)](https://www.npmjs.com/package/bible-json)
[![npm license](https://img.shields.io/npm/l/bible-json.svg)](https://opensource.org/licenses/MIT)
[![npm downloads](https://img.shields.io/npm/dm/bible-json.svg)](https://www.npmjs.com/package/bible-json)
[![Bundle size](https://img.shields.io/bundlejs/size/bible-json)](https://bundlejs.com/?q=bible-json)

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

## CLI

### Instalación global

```bash
npm install -g bible-json
```

### Uso

```bash
bible-json --help
bible-json --version

# Listar todos los libros disponibles
bible-json list

# Ver información de un libro
bible-json info juan

# Buscar una palabra en toda la Biblia
bible-json search "amor"

# Buscar en un libro específico
bible-json search "fe" --book genesis

# Salida en formato JSON
bible-json search "esperanza" --json

# Generar archivos JSON (primera vez o actualizar)
bible-json build

# Generar solo un libro específico
bible-json build juan
```

### Desarrollo local

```bash
# Desde el proyecto
./bin/bible-json --help

# O con npx (después de instalar dependencias)
npx bible-json --help
```

## Comandos de desarrollo

```bash
npm run build     # Genera los JSON
npm run build:bin # Compila el CLI
npm test          # Ejecuta tests
npm run lint      # Lintea código
npm run format    # Formatea código
```

## Contribuir

Ver [CONTRIBUTING.md](./CONTRIBUTING.md).

## Licencia

MIT