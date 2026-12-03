import { describe, it, expect } from 'vitest';
import {
    isVerse,
    isChapter,
    isBook,
    isBibleJson,
    getVerseCount,
    getChapterCount,
    getTotalBooks,
    getTotalChapters,
    getTotalVerses,
    type BibleJson,
} from '../src/types.js';

describe('Type guards', () => {
    describe('isVerse', () => {
        it('should return true for valid Verse', () => {
            const verse = { book: 1, chapter: 1, verse: 1, text: 'Test' };
            expect(isVerse(verse)).toBe(true);
        });

        it('should return false for invalid Verse', () => {
            expect(isVerse(null)).toBe(false);
            expect(isVerse({ book: 1 })).toBe(false);
            expect(isVerse('not an object')).toBe(false);
        });
    });

    describe('isChapter', () => {
        it('should return true for valid Chapter', () => {
            const chapter = ['verse1', 'verse2', 'verse3'];
            expect(isChapter(chapter)).toBe(true);
        });

        it('should return false for invalid Chapter', () => {
            expect(isChapter(['verse', 123])).toBe(false);
            expect(isChapter('not an array')).toBe(false);
        });
    });

    describe('isBook', () => {
        it('should return true for valid Book', () => {
            const book = [['verse1', 'verse2'], ['verse3']];
            expect(isBook(book)).toBe(true);
        });

        it('should return false for invalid Book', () => {
            expect(isBook([['verse'], 123])).toBe(false);
            expect(isBook({})).toBe(false);
        });
    });

    describe('isBibleJson', () => {
        it('should return true for valid BibleJson', () => {
            const bible: BibleJson = {
                genesis: [['verse1'], ['verse2']],
                exodo: [['verse3']],
            };
            expect(isBibleJson(bible)).toBe(true);
        });

        it('should return false for invalid BibleJson', () => {
            expect(isBibleJson(null)).toBe(false);
            expect(isBibleJson({ genesis: 'not a book' })).toBe(false);
        });
    });
});

describe('Helper functions', () => {
    const sampleBible: BibleJson = {
        genesis: [
            ['En el principio', 'Y la tierra'],
            ['Segundo capítulo'],
        ],
        exodo: [['Éxodo 1']],
    };

    describe('getVerseCount', () => {
        it('should return correct verse count', () => {
            expect(getVerseCount(sampleBible, 'genesis')).toBe(3);
            expect(getVerseCount(sampleBible, 'exodo')).toBe(1);
            expect(getVerseCount(sampleBible, 'nonexistent')).toBe(0);
        });
    });

    describe('getChapterCount', () => {
        it('should return correct chapter count', () => {
            expect(getChapterCount(sampleBible, 'genesis')).toBe(2);
            expect(getChapterCount(sampleBible, 'exodo')).toBe(1);
            expect(getChapterCount(sampleBible, 'nonexistent')).toBe(0);
        });
    });

    describe('getTotalBooks', () => {
        it('should return correct total', () => {
            expect(getTotalBooks(sampleBible)).toBe(2);
        });
    });

    describe('getTotalChapters', () => {
        it('should return correct total', () => {
            expect(getTotalChapters(sampleBible)).toBe(3);
        });
    });

    describe('getTotalVerses', () => {
        it('should return correct total', () => {
            expect(getTotalVerses(sampleBible)).toBe(4);
        });
    });
});