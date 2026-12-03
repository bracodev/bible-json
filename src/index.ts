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
    console.log('\n✨ ¡Procesamiento completo!');
}

main();