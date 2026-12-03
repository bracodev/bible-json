/**
 * list command - List all available books
 */
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DIST_DIR = join(__dirname, '..', '..', '..', 'dist');

export function runList() {
    const indexPath = join(DIST_DIR, 'index.json');

    if (!existsSync(indexPath)) {
        console.error('❌ Build primero: bible-json build');
        process.exit(1);
    }

    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));

    console.log(`📚 ${index.books.length} libros disponibles:\n`);
    for (const book of index.books) {
        console.log(`  - ${book.name} (${book.chapters} capítulos)`);
    }
}