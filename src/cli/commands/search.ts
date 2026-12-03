/**
 * search command - Search for a word in the Bible
 */
import { join } from 'path';
import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { colors } from '../utils/colors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DIST_DIR = join(__dirname, '..', '..', '..', 'dist');

// Helper to normalize text (remove accents for fuzzy search)
function normalizeText(text: string): string {
    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

function highlightMatch(text: string, query: string): string {
    const normalized = normalizeText(text);
    const normalizedQuery = normalizeText(query);
    const index = normalized.indexOf(normalizedQuery);
    
    if (index === -1) return text;
    
    return (
        text.slice(0, index) +
        colors.success(text.slice(index, index + query.length)) +
        text.slice(index + query.length)
    );
}

export function runSearch(
    query: string,
    options: { book?: string; json?: boolean; context?: number },
) {
    const indexPath = join(DIST_DIR, 'index.json');

    if (!existsSync(indexPath)) {
        console.error(colors.error('❌ Build primero: bible-json build'));
        process.exit(1);
    }

    const index = JSON.parse(readFileSync(indexPath, 'utf-8'));
    const results: Array<{
        book: string;
        chapter: number;
        verse: number;
        text: string;
    }> = [];

    const booksToSearch = options.book
        ? index.books.filter(
              (b: { name: string }) =>
                  b.name.toLowerCase() === options.book!.toLowerCase(),
          )
        : index.books;

    for (const bookInfo of booksToSearch) {
        const bookPath = join(DIST_DIR, 'books', `${bookInfo.name}.json`);
        if (!existsSync(bookPath)) continue;

        const book = JSON.parse(readFileSync(bookPath, 'utf-8'));

        for (let chapterIdx = 0; chapterIdx < book.length; chapterIdx++) {
            const chapter = book[chapterIdx];
            for (let verseIdx = 0; verseIdx < chapter.length; verseIdx++) {
                const text = chapter[verseIdx];
                const normalizedText = normalizeText(text);
                
                if (normalizedText.includes(normalizeText(query))) {
                    // Get context verses if requested
                    const contextSize = options.context || 0;
                    const contextVerses: string[] = [];
                    
                    for (let c = -contextSize; c <= contextSize; c++) {
                        if (c === 0) {
                            contextVerses.push(text);
                        } else {
                            const contextVerseIdx = verseIdx + c;
                            if (contextVerseIdx >= 0 && contextVerseIdx < chapter.length) {
                                contextVerses.push(chapter[contextVerseIdx]);
                            }
                        }
                    }
                    
                    results.push({
                        book: bookInfo.name,
                        chapter: chapterIdx + 1,
                        verse: verseIdx + 1,
                        text: contextSize > 0 ? contextVerses.join('\n') : text,
                    });
                }
            }
        }
    }

    if (results.length === 0) {
        console.log(colors.warning(`❌ No se encontró: "${query}"`));
        return;
    }

    if (options.json) {
        console.log(JSON.stringify(results, null, 2));
    } else {
        const contextSize = options.context || 0;
        console.log(
            colors.info(`🔍 ${results.length} resultados para "${query}"`) +
                (contextSize > 0 ? colors.dim(` (contexto: ±${contextSize})`) : '') +
                '\n',
        );
        
        for (const r of results.slice(0, 50)) {
            if (contextSize > 0) {
                console.log(colors.title(`${r.book} ${r.chapter}:${r.verse}`));
                const verses = r.text.split('\n');
                verses.forEach((v, i) => {
                    const prefix = i === Math.floor(verses.length / 2) ? '→ ' : '  ';
                    console.log(`  ${prefix}${v.slice(0, 100)}${v.length > 100 ? '...' : ''}`);
                });
                console.log('');
            } else {
                const highlighted = highlightMatch(r.text, query);
                console.log(
                    `  ${colors.subtitle(r.book)} ${r.chapter}:${r.verse} - ${highlighted.slice(0, 80)}...`,
                );
            }
        }
        
        if (results.length > 50) {
            console.log(colors.dim(`  ... y ${results.length - 50} más`));
        }
    }
}