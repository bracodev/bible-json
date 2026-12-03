#!/usr/bin/env node
// src/cli/index.ts
import { Command } from "commander";
import { createRequire } from "module";

// src/cli/commands/build.ts
import { existsSync, mkdirSync, writeFileSync } from "fs";
import { join as join2 } from "path";

// src/parser.ts
import { readFileSync, readdirSync } from "fs";
import { join, basename, extname, dirname } from "path";
import { fileURLToPath } from "url";
function getDir() {
  return dirname(fileURLToPath(import.meta.url));
}
function resolveDir(relativePath) {
  const baseDir = getDir();
  let projectRoot;
  if (baseDir.includes("/cli/") || baseDir.includes("\\cli\\")) {
    projectRoot = join(baseDir, "..", "..");
  } else {
    projectRoot = join(baseDir, "..");
  }
  return join(projectRoot, relativePath);
}
var ORIGIN_DIR = resolveDir("origen");
var DIST_DIR = resolveDir("dist");
function parseVerse(line) {
  const match = line.match(/^\((\d+),\s*(\d+),\s*(\d+),\s*'(.+)'\),?$/);
  if (!match) return null;
  return {
    book: parseInt(match[1], 10),
    chapter: parseInt(match[2], 10),
    verse: parseInt(match[3], 10),
    text: match[4]
  };
}
function parseBookFile(content) {
  const lines = content.trim().split("\n");
  const verses = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parsed = parseVerse(trimmed);
    if (parsed) {
      verses.push(parsed);
    }
  }
  return verses;
}
function groupByChapter(verses) {
  const chapters = {};
  for (const verse of verses) {
    if (!chapters[verse.chapter]) {
      chapters[verse.chapter] = [];
    }
    chapters[verse.chapter].push(verse.text);
  }
  const maxChapter = Math.max(...Object.keys(chapters).map(Number), 0);
  const result = [];
  for (let i = 1; i <= maxChapter; i++) {
    result.push(chapters[i] || []);
  }
  return result;
}
function getBookName(filename) {
  return basename(filename, extname(filename));
}
function processAllBooks() {
  const bible = {};
  const files = readdirSync(ORIGIN_DIR).filter((f) => f.endsWith(".txt"));
  for (const file of files) {
    const bookName = getBookName(file);
    const filePath = join(ORIGIN_DIR, file);
    const content = readFileSync(filePath, "utf-8");
    const verses = parseBookFile(content);
    const chapters = groupByChapter(verses);
    bible[bookName] = chapters;
  }
  return bible;
}
function getBookNames() {
  return readdirSync(ORIGIN_DIR).filter((f) => f.endsWith(".txt")).map((f) => getBookName(f));
}

// src/cli/commands/build.ts
function runBuild(bookName) {
  console.log("\u26A1 Procesando Biblia Reina Valera 1960...\n");
  if (!existsSync(DIST_DIR)) {
    mkdirSync(DIST_DIR, { recursive: true });
  }
  const bible = processAllBooks();
  const bookNames = getBookNames();
  if (bookName) {
    const normalizedBook = bookName.toLowerCase();
    const matchedBook = bookNames.find(
      (b) => b.toLowerCase() === normalizedBook
    );
    if (!matchedBook) {
      console.error(`\u274C Libro no encontrado: ${bookName}`);
      console.log(
        `\u{1F4DA} Disponible: ${bookNames.slice(0, 5).join(", ")}...`
      );
      process.exit(1);
    }
    const booksDir = join2(DIST_DIR, "books");
    if (!existsSync(booksDir)) {
      mkdirSync(booksDir, { recursive: true });
    }
    const bookPath = join2(booksDir, `${matchedBook}.json`);
    writeFileSync(
      bookPath,
      JSON.stringify(bible[matchedBook], null, 2),
      "utf-8"
    );
    const chapterCount = bible[matchedBook].length;
    const verseCount = bible[matchedBook].reduce(
      (sum, ch) => sum + ch.length,
      0
    );
    console.log(
      `\u2705 ${matchedBook}: ${chapterCount} cap\xEDtulos, ${verseCount} vers\xEDculos`
    );
    console.log(`\u{1F4C1} Guardado en: ${bookPath}`);
  } else {
    const outputPath = join2(DIST_DIR, "biblia.json");
    writeFileSync(outputPath, JSON.stringify(bible, null, 2), "utf-8");
    console.log(`\u2705 Generado: ${outputPath}`);
    console.log(`\u{1F4DA} Libros procesados: ${bookNames.length}`);
    console.log(
      `\u{1F4D6} Total cap\xEDtulos: ${Object.values(bible).reduce(
        (sum, chapters) => sum + chapters.length,
        0
      )}`
    );
    const indexPath = join2(DIST_DIR, "index.json");
    const index = {
      version: "RV1960",
      books: bookNames.map((name) => ({
        name,
        chapters: bible[name]?.length || 0
      }))
    };
    writeFileSync(indexPath, JSON.stringify(index, null, 2), "utf-8");
    console.log(`\u2705 Generado: ${indexPath}`);
    const booksDir = join2(DIST_DIR, "books");
    if (!existsSync(booksDir)) {
      mkdirSync(booksDir, { recursive: true });
    }
    for (const name of bookNames) {
      const bookPath = join2(booksDir, `${name}.json`);
      writeFileSync(bookPath, JSON.stringify(bible[name], null, 2), "utf-8");
    }
    console.log(
      `\u2705 Generado: ${bookNames.length} archivos individuales en ${booksDir}/`
    );
  }
  console.log("\n\u2728 \xA1Procesamiento completo!");
}

// src/cli/commands/list.ts
import { join as join3 } from "path";
import { readFileSync as readFileSync2, existsSync as existsSync2 } from "fs";
function runList() {
  const indexPath = join3(DIST_DIR, "index.json");
  if (!existsSync2(indexPath)) {
    console.error("\u274C Build primero: bible-json build");
    process.exit(1);
  }
  const index = JSON.parse(readFileSync2(indexPath, "utf-8"));
  console.log(`\u{1F4DA} ${index.books.length} libros disponibles:
`);
  for (const book of index.books) {
    console.log(`  - ${book.name} (${book.chapters} cap\xEDtulos)`);
  }
}

// src/cli/commands/info.ts
import { join as join4 } from "path";
import { readFileSync as readFileSync3, existsSync as existsSync3 } from "fs";
function runInfo(bookName) {
  const booksDir = join4(DIST_DIR, "books");
  const bookPath = join4(booksDir, `${bookName}.json`);
  if (!existsSync3(bookPath)) {
    console.error(`\u274C Libro no encontrado: ${bookName}`);
    console.log("\u{1F4A1} Ejecuta: bible-json build");
    process.exit(1);
  }
  const book = JSON.parse(readFileSync3(bookPath, "utf-8"));
  const chapterCount = book.length;
  const verseCount = book.reduce((sum, chapter) => sum + chapter.length, 0);
  console.log(`\u{1F4D6} ${bookName}`);
  console.log(`   Cap\xEDtulos: ${chapterCount}`);
  console.log(`   Vers\xEDculos: ${verseCount}`);
}

// src/cli/commands/search.ts
import { join as join5 } from "path";
import { readFileSync as readFileSync4, existsSync as existsSync4 } from "fs";
function runSearch(query, options) {
  const indexPath = join5(DIST_DIR, "index.json");
  if (!existsSync4(indexPath)) {
    console.error("\u274C Build primero: bible-json build");
    process.exit(1);
  }
  const index = JSON.parse(readFileSync4(indexPath, "utf-8"));
  const results = [];
  const booksToSearch = options.book ? index.books.filter((b) => b.name.toLowerCase() === options.book.toLowerCase()) : index.books;
  for (const bookInfo of booksToSearch) {
    const bookPath = join5(DIST_DIR, "books", `${bookInfo.name}.json`);
    if (!existsSync4(bookPath)) continue;
    const book = JSON.parse(readFileSync4(bookPath, "utf-8"));
    for (let chapterIdx = 0; chapterIdx < book.length; chapterIdx++) {
      const chapter = book[chapterIdx];
      for (let verseIdx = 0; verseIdx < chapter.length; verseIdx++) {
        const text = chapter[verseIdx];
        if (text.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            book: bookInfo.name,
            chapter: chapterIdx + 1,
            verse: verseIdx + 1,
            text
          });
        }
      }
    }
  }
  if (results.length === 0) {
    console.log(`\u274C No se encontr\xF3: "${query}"`);
    return;
  }
  if (options.json) {
    console.log(JSON.stringify(results, null, 2));
  } else {
    console.log(`\u{1F50D} ${results.length} resultados para "${query}":
`);
    for (const r of results.slice(0, 50)) {
      console.log(`  ${r.book} ${r.chapter}:${r.verse} - ${r.text.slice(0, 80)}...`);
    }
    if (results.length > 50) {
      console.log(`  ... y ${results.length - 50} m\xE1s`);
    }
  }
}

// src/cli/index.ts
var require2 = createRequire(import.meta.url);
var packageJson = require2("../package.json");
var program = new Command();
program.name("bible-json").description("Biblia Reina Valera 1960 en JSON - CLI").version(packageJson.version);
program.command("build").description("Generar archivos JSON de la Biblia").argument("[book]", "Libro espec\xEDfico (opcional)").action((book) => {
  runBuild(book);
});
program.command("list").description("Listar todos los libros disponibles").action(() => {
  runList();
});
program.command("info").description("Mostrar informaci\xF3n de un libro").argument("<book>", "Nombre del libro").action((book) => {
  runInfo(book);
});
program.command("search").description("Buscar una palabra en la Biblia").argument("<query>", "Palabra a buscar").option("-b, --book <book>", "Buscar solo en un libro espec\xEDfico").option("-j, --json", "Salida en formato JSON").action((query, options) => {
  runSearch(query, { book: options.book, json: options.json });
});
program.parse();
