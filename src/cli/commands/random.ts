/**
 * random command - Show a random verse
 */
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DIST_DIR = join(__dirname, '..', '..', '..', 'dist');

export function runRandom(options: { book?: string; json?: boolean }) {
    const indexPath = join(DIST_DIR, 'index.json');

    if (!existsSync(indexPath)) {
        console.error('❌ Build primero: bible-json build');
        process.exit(1);
    }

    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));

    let booksToUse = index.books;
    if (options.book) {
        booksToUse = index.books.filter(
            (b: { name: string }) => b.name.toLowerCase() === options.book!.toLowerCase(),
        );
        if (booksToUse.length === 0) {
            console.error(`❌ Libro no encontrado: ${options.book}`);
            process.exit(1);
        }
    }

    // Pick random book
    const randomBook = booksToUse[Math.floor(Math.random() * booksToUse.length)];
    const bookPath = join(DIST_DIR, 'books', `${randomBook.name}.json`);
    const book = JSON.parse(readFileSync(bookPath, 'utf-8'));

    // Pick random chapter
    const randomChapterIdx = Math.floor(Math.random() * book.length);
    const chapter = book[randomChapterIdx];

    // Pick random verse
    const randomVerseIdx = Math.floor(Math.random() * chapter.length);
    const verse = chapter[randomVerseIdx];

    const result = {
        book: randomBook.name,
        chapter: randomChapterIdx + 1,
        verse: randomVerseIdx + 1,
        text: verse,
    };

    if (options.json) {
        console.log(JSON.stringify(result, null, 2));
    } else {
        console.log(`\n📖 ${result.book} ${result.chapter}:${result.verse}\n`);
        console.log(`   "${result.text}"\n`);
    }
}