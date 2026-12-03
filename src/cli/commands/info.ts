/**
 * info command - Show info about a specific book
 */
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';

import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DIST_DIR = join(__dirname, '..', '..', '..', 'dist');

export function runInfo(bookName: string) {
    const booksDir = join(DIST_DIR, 'books');
    const bookPath = join(booksDir, `${bookName}.json`);

    if (!existsSync(bookPath)) {
        console.error(`❌ Libro no encontrado: ${bookName}`);
        console.log('💡 Ejecuta: bible-json build');
        process.exit(1);
    }

    const book = JSON.parse(readFileSync(bookPath, 'utf-8'));

    const chapterCount = book.length;
    const verseCount = book.reduce((sum, chapter) => sum + chapter.length, 0);

    console.log(`📖 ${bookName}`);
    console.log(`   Capítulos: ${chapterCount}`);
    console.log(`   Versículos: ${verseCount}`);
}