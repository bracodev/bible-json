/**
 * list command - List all available books
 */
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';
import { DIST_DIR } from '../../parser.js';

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