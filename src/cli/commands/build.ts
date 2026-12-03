/**
 * build command - Generate Bible JSON files
 */
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { processAllBooks, getBookNames, DIST_DIR } from '../../parser.js';

export function runBuild(bookName?: string) {
    console.log('⚡ Procesando Biblia Reina Valera 1960...\n');

    if (!existsSync(DIST_DIR)) {
        mkdirSync(DIST_DIR, { recursive: true });
    }

    const bible = processAllBooks();
    const bookNames = getBookNames();

    if (bookName) {
        // Build specific book
        const normalizedBook = bookName.toLowerCase();
        const matchedBook = bookNames.find(
            (b) => b.toLowerCase() === normalizedBook,
        );

        if (!matchedBook) {
            console.error(`❌ Libro no encontrado: ${bookName}`);
            console.log(
                `📚 Disponible: ${bookNames.slice(0, 5).join(', ')}...`,
            );
            process.exit(1);
        }

        const booksDir = join(DIST_DIR, 'books');
        if (!existsSync(booksDir)) {
            mkdirSync(booksDir, { recursive: true });
        }

        const bookPath = join(booksDir, `${matchedBook}.json`);
        writeFileSync(
            bookPath,
            JSON.stringify(bible[matchedBook], null, 2),
            'utf-8',
        );

        const chapterCount = bible[matchedBook].length;
        const verseCount = bible[matchedBook].reduce(
            (sum, ch) => sum + ch.length,
            0,
        );

        console.log(
            `✅ ${matchedBook}: ${chapterCount} capítulos, ${verseCount} versículos`,
        );
        console.log(`📁 Guardado en: ${bookPath}`);
    } else {
        // Build all books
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

        // Generate index.json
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

        for (const name of bookNames) {
            const bookPath = join(booksDir, `${name}.json`);
            writeFileSync(bookPath, JSON.stringify(bible[name], null, 2), 'utf-8');
        }

        console.log(
            `✅ Generado: ${bookNames.length} archivos individuales en ${booksDir}/`,
        );
    }

    console.log('\n✨ ¡Procesamiento completo!');
}