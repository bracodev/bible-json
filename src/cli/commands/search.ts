/**
 * search command - Search for a word in the Bible
 */
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DIST_DIR = join(__dirname, '..', '..', '..', 'dist');

export function runSearch(query: string, options: { book?: string; json?: boolean }) {
    const indexPath = join(DIST_DIR, 'index.json');

    if (!existsSync(indexPath)) {
        console.error('❌ Build primero: bible-json build');
        process.exit(1);
    }

    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
    const results: Array<{ book: string; chapter: number; verse: number; text: string }> = [];

    const booksToSearch = options.book
        ? index.books.filter((b: { name: string }) => b.name.toLowerCase() === options.book!.toLowerCase())
        : index.books;

    for (const bookInfo of booksToSearch) {
        const bookPath = join(DIST_DIR, 'books', `${bookInfo.name}.json`);
        if (!existsSync(bookPath)) continue;

        const book = JSON.parse(readFileSync(bookPath, 'utf-8'));

        for (let chapterIdx = 0; chapterIdx < book.length; chapterIdx++) {
            const chapter = book[chapterIdx];
            for (let verseIdx = 0; verseIdx < chapter.length; verseIdx++) {
                const text = chapter[verseIdx];
                if (text.toLowerCase().includes(query.toLowerCase())) {
                    results.push({
                        book: bookInfo.name,
                        chapter: chapterIdx + 1,
                        verse: verseIdx + 1,
                        text,
                    });
                }
            }
        }
    }

    if (results.length === 0) {
        console.log(`❌ No se encontró: "${query}"`);
        return;
    }

    if (options.json) {
        console.log(JSON.stringify(results, null, 2));
    } else {
        console.log(`🔍 ${results.length} resultados para "${query}":\n`);
        for (const r of results.slice(0, 50)) {
            console.log(`  ${r.book} ${r.chapter}:${r.verse} - ${r.text.slice(0, 80)}...`);
        }
        if (results.length > 50) {
            console.log(`  ... y ${results.length - 50} más`);
        }
    }
}