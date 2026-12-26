# 📖 bible-json

> [Español](./README.md) | **English**

[![npm version](https://img.shields.io/npm/v/bible-json.svg)](https://www.npmjs.com/package/bible-json)
[![npm license](https://img.shields.io/npm/l/bible-json.svg)](https://opensource.org/licenses/MIT)
[![npm downloads](https://img.shields.io/npm/dm/bible-json.svg)](https://www.npmjs.com/package/bible-json)
[![Bundle size](https://img.shields.io/bundlejs/size/bible-json)](https://bundlejs.com/?q=bible-json)

The **Reina Valera 1960** Bible in JSON format, ready to use in your projects with TypeScript support and a built-in CLI. ✨

---

## 📦 Installation

```bash
npm install bible-json
```

## 🚀 Usage

### 1. Import the entire Bible

```javascript
import bible from 'bible-json';

const genesis = bible.genesis;       // Array of chapters
const chapter1 = genesis[0];          // Array of verses
const verse1 = chapter1[0];           // "En el principio creó Dios los cielos y la tierra."
```

### 2. Import a specific book

```javascript
import genesis from 'bible-json/books/genesis.json';
import exodo from 'bible-json/books/exodo.json';
```

### 3. Use from URL (no installation required)

```javascript
const response = await fetch('https://raw.githubusercontent.com/bracodev/bible-json/master/dist/biblia.json');
const bible = await response.json();
```

## 🗂️ Structure

```text
origin/           # Source .txt files
dist/             # JSON output
├── biblia.json   # All books
├── index.json    # Books index
├── books/        # Individual files
│   ├── genesis.json
│   ├── exodo.json
│   └── ...
└── package.json  # npm config
```

## 🧩 API

### 🛡️ Type Guards

```typescript
import { isBibleJson, isBook, type BibleJson } from 'bible-json';

if (isBibleJson(data)) {
    // TypeScript knows data is BibleJson
}
```

### 🛠️ Helpers

```typescript
import { getTotalBooks, getTotalChapters, getVerseCount } from 'bible-json';

getTotalBooks(bible);          // 66
getTotalChapters(bible);       // 1189
getVerseCount(bible, 'genesis'); // 1533
```

## 💻 CLI

### Global installation

```bash
npm install -g bible-json
```

### Commands

```bash
bible-json --help
bible-json --version

# List all available books
bible-json list

# Show information about a book
bible-json info juan

# Search for a word across the entire Bible
bible-json search "amor"

# Search within a specific book
bible-json search "fe" --book genesis

# JSON output format
bible-json search "esperanza" --json

# Generate JSON files (first time or update)
bible-json build

# Generate only a specific book
bible-json build juan
```

### Local development

```bash
# From the project directory
./bin/bible-json --help

# Or using npx (after installing dependencies)
npx bible-json --help
```

## ⚙️ Development commands

```bash
npm run build     # Generates JSON files
npm run build:bin # Compiles the CLI
npm test          # Runs tests
npm run lint      # Lints code
npm run format    # Formats code
```

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome!

- Check out the guidelines in [CONTRIBUTING.md](./CONTRIBUTING.md).
- Found an issue or have an idea? Open an [Issue on GitHub](https://github.com/bracodev/bible-json/issues).

## 👨‍💻 Author

Created by **[bracodev](https://braco.dev)** 🌐

## 📄 License

Distributed under the [MIT](https://opensource.org/licenses/MIT) License.