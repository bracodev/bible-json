/**
 * TypeScript types for the Bible JSON project
 */

// Single verse from source
export interface Verse {
    book: number;
    chapter: number;
    verse: number;
    text: string;
}

// A single chapter (array of verses)
export type Chapter = string[];

// A book (array of chapters)
export type Book = Chapter[];

// Complete Bible JSON structure
export interface BibleJson {
    [bookName: string]: Book;
}

// Index file structure
export interface BibleIndex {
    version: string;
    books: BookInfo[];
}

export interface BookInfo {
    name: string;
    chapters: number;
}

// Type guard for Verse
export function isVerse(obj: unknown): obj is Verse {
    return (
        typeof obj === 'object' &&
        obj !== null &&
        typeof (obj as Verse).book === 'number' &&
        typeof (obj as Verse).chapter === 'number' &&
        typeof (obj as Verse).verse === 'number' &&
        typeof (obj as Verse).text === 'string'
    );
}

// Type guard for Chapter
export function isChapter(obj: unknown): obj is Chapter {
    return Array.isArray(obj) && obj.every((item) => typeof item === 'string');
}

// Type guard for Book
export function isBook(obj: unknown): obj is Book {
    return (
        Array.isArray(obj) &&
        obj.every((chapter) => isChapter(chapter))
    );
}

// Type guard for BibleJson
export function isBibleJson(obj: unknown): obj is BibleJson {
    if (typeof obj !== 'object' || obj === null) return false;

    return Object.values(obj).every((book) => isBook(book));
}

// Helper to get verse count
export function getVerseCount(bible: BibleJson, bookName: string): number {
    const book = bible[bookName];
    if (!book) return 0;
    return book.reduce((sum, chapter) => sum + chapter.length, 0);
}

// Helper to get chapter count
export function getChapterCount(bible: BibleJson, bookName: string): number {
    return bible[bookName]?.length ?? 0;
}

// Helper to get total books
export function getTotalBooks(bible: BibleJson): number {
    return Object.keys(bible).length;
}

// Helper to get total chapters
export function getTotalChapters(bible: BibleJson): number {
    return Object.values(bible).reduce((sum, book) => sum + book.length, 0);
}

// Helper to get total verses
export function getTotalVerses(bible: BibleJson): number {
    return Object.values(bible).reduce(
        (sum, book) => sum + book.reduce((chapSum, chapter) => chapSum + chapter.length, 0),
        0,
    );
}