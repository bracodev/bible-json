import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { processAllBooks, getBookNames } from './parser.js';
import { DIST_DIR } from './parser.js';

function main() {
    console.log('⚡ Procesando Biblia Reina Valera 1960...\n');

    // Create dist directory if it doesn't exist
    if (!existsSync(DIST_DIR)) {
        mkdirSync(DIST_DIR, { recursive: true });
    }

    // Process all books
    const bible = processAllBooks();
    const bookNames = getBookNames();

    // Write main bible.json
    const outputPath = join(DIST_DIR, 'biblia.json');
    writeFileSync(outputPath, JSON.stringify(bible, null, 2), 'utf-8');

    console.log(`✅ Generado: ${outputPath}`);
    console.log(`📚 Libros procesados: ${bookNames.length}`);
    console.log(
        `📖 Total capítulos: ${Object.values(bible).reduce(
            (sum, chapters) => sum + chapters.length,
            0,
        )}`,
    );

    // Generate index.json with book list
    const indexPath = join(DIST_DIR, 'index.json');
    const index = {
        version: 'RV1960',
        books: bookNames.map((name) => ({
            name,
            chapters: bible[name]?.length || 0,
        })),
    };
    writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf-8');
    console.log(`✅ Generado: ${indexPath}`);

    // Generate individual book files
    const booksDir = join(DIST_DIR, 'books');
    if (!existsSync(booksDir)) {
        mkdirSync(booksDir, { recursive: true });
    }

    const booksIndex: Record<string, string> = {};
    for (const bookName of bookNames) {
        const bookPath = join(booksDir, `${bookName}.json`);
        writeFileSync(bookPath, JSON.stringify(bible[bookName], null, 2), 'utf-8');
        booksIndex[bookName] = `./books/${bookName}.json`;
    }

    // Generate books/index.json for easy imports
    const booksIndexPath = join(booksDir, 'index.json');
    writeFileSync(booksIndexPath, JSON.stringify(booksIndex, null, 2), 'utf-8');
    console.log(`✅ Generado: ${bookNames.length} archivos individuales en ${booksDir}/`);

    console.log('\n✨ ¡Procesamiento completo!');
}

main();