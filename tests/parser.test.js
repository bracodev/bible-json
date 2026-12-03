import { describe, it, expect } from 'vitest';

/**
 * Parser de tuplas bíblicas
 * Formato fuente: (book, chapter, verse, 'text')
 */

function parseVerse(line) {
    // Formato: (1, 1, 1, 'En el principio...'),
    const match = line.match(/^\((\d+),\s*(\d+),\s*(\d+),\s*'(.+)'\),?$/);
    if (!match) return null;

    return {
        book: parseInt(match[1]),
        chapter: parseInt(match[2]),
        verse: parseInt(match[3]),
        text: match[4],
    };
}

function parseBookFile(content) {
    const lines = content.trim().split('\n');
    const verses = [];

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

function groupByChapter(verses) {
    const chapters = {};

    for (const verse of verses) {
        if (!chapters[verse.chapter]) {
            chapters[verse.chapter] = [];
        }
        chapters[verse.chapter].push(verse.text);
    }

    // Convertir a array ordenado
    const maxChapter = Math.max(...Object.keys(chapters).map(Number));
    const result = [];
    for (let i = 1; i <= maxChapter; i++) {
        result.push(chapters[i] || []);
    }

    return result;
}

// ============================================
// TESTS
// ============================================

describe('parseVerse', () => {
    it('debería parsear una línea válidad', () => {
        const result = parseVerse("(1, 1, 1, 'En el principio creó Dios los cielos y la tierra.')");

        expect(result).toEqual({
            book: 1,
            chapter: 1,
            verse: 1,
            text: 'En el principio creó Dios los cielos y la tierra.',
        });
    });

    it('debería manejar versículos con comillas simples en el texto', () => {
        const result = parseVerse("(1, 1, 1, 'Y dijo: No hurtarás.')");

        expect(result).not.toBeNull();
        expect(result.text).toBe('Y dijo: No hurtarás.');
    });

    it('debería retornar null para línea inválida', () => {
        const result = parseVerse('línea inválida');
        expect(result).toBeNull();
    });

    it('debería manejar línea sin coma final', () => {
        const result = parseVerse("(1, 1, 1, 'Texto de prueba')");

        expect(result).toEqual({
            book: 1,
            chapter: 1,
            verse: 1,
            text: 'Texto de prueba',
        });
    });
});

describe('parseBookFile', () => {
    it('debería parsear un archivo completo', () => {
        const content = `(1, 1, 1, 'En el principio...'),
(1, 1, 2, 'Y la tierra estaba...'),
(1, 2, 1, 'Segundo capítulo...')`;

        const result = parseBookFile(content);

        expect(result).toHaveLength(3);
        expect(result[0].book).toBe(1);
        expect(result[1].verse).toBe(2);
        expect(result[2].chapter).toBe(2);
    });

    it('debería ignorar líneas vacías', () => {
        const content = `(1, 1, 1, 'Verso 1'),

(1, 1, 2, 'Verso 2')`;

        const result = parseBookFile(content);
        expect(result).toHaveLength(2);
    });
});

describe('groupByChapter', () => {
    it('debería agrupar versículos por capítulo', () => {
        const verses = [
            { book: 1, chapter: 1, verse: 1, text: 'Verso 1' },
            { book: 1, chapter: 1, verse: 2, text: 'Verso 2' },
            { book: 1, chapter: 2, verse: 1, text: 'Verso 3' },
        ];

        const result = groupByChapter(verses);

        expect(result).toHaveLength(2);
        expect(result[0]).toEqual(['Verso 1', 'Verso 2']);
        expect(result[1]).toEqual(['Verso 3']);
    });

    it('debería manejar capítulos vacíos', () => {
        const verses = [
            { book: 1, chapter: 1, verse: 1, text: 'Verso 1' },
            { book: 1, chapter: 3, verse: 1, text: 'Verso 2' },
        ];

        const result = groupByChapter(verses);

        expect(result).toHaveLength(3);
        expect(result[0]).toEqual(['Verso 1']);
        expect(result[1]).toEqual([]);
        expect(result[2]).toEqual(['Verso 2']);
    });
});

// Exportar funciones para uso en build (fase 2)
export { parseVerse, parseBookFile, groupByChapter };
