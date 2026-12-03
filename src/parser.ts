import { readFileSync, readdirSync } from 'fs';
import { join, basename, extname } from 'path';
import type { Verse, BibleJson } from './types.js';

const ORIGIN_DIR = join(import.meta.dirname, '../origen');
const DIST_DIR = join(import.meta.dirname, '../dist');

/**
 * Parse a single verse line
 * Format: (1, 1, 1, 'En el principio...')
 */
export function parseVerse(line: string): Verse | null {
    const match = line.match(/^\((\d+),\s*(\d+),\s*(\d+),\s*'(.+)'\),?$/);
    if (!match) return null;

    return {
        book: parseInt(match[1], 10),
        chapter: parseInt(match[2], 10),
        verse: parseInt(match[3], 10),
        text: match[4],
    };
}

/**
 * Parse entire book file content
 */
export function parseBookFile(content: string): Verse[] {
    const lines = content.trim().split('\n');
    const verses: Verse[] = [];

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

/**
 * Group verses by chapter
 */
export function groupByChapter(verses: Verse[]): string[][] {
    const chapters: Record<number, string[]> = {};

    for (const verse of verses) {
        if (!chapters[verse.chapter]) {
            chapters[verse.chapter] = [];
        }
        chapters[verse.chapter].push(verse.text);
    }

    // Convert to sorted array
    const maxChapter = Math.max(...Object.keys(chapters).map(Number), 0);
    const result: string[][] = [];
    for (let i = 1; i <= maxChapter; i++) {
        result.push(chapters[i] || []);
    }

    return result;
}

/**
 * Convert filename to book name (e.g., "genesis.txt" -> "genesis")
 */
function getBookName(filename: string): string {
    return basename(filename, extname(filename));
}

/**
 * Process all books from origen/ directory
 */
export function processAllBooks(): BibleJson {
    const bible: BibleJson = {};

    const files = readdirSync(ORIGIN_DIR).filter((f) => f.endsWith('.txt'));

    for (const file of files) {
        const bookName = getBookName(file);
        const filePath = join(ORIGIN_DIR, file);
        const content = readFileSync(filePath, 'utf-8');
        const verses = parseBookFile(content);
        const chapters = groupByChapter(verses);

        bible[bookName] = chapters;
    }

    return bible;
}

/**
 * Get book names list
 */
export function getBookNames(): string[] {
    return readdirSync(ORIGIN_DIR)
        .filter((f) => f.endsWith('.txt'))
        .map((f) => getBookName(f));
}

export { ORIGIN_DIR, DIST_DIR };