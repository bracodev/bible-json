import { describe, it, expect } from 'vitest';
import { readdir, readFile } from 'fs/promises';
import { join } from 'path';
import { parseVerse } from './parser.test.js';

const ORIGIN_DIR = join(import.meta.dirname, '../origen');

describe('Archivos fuente (origen/)', () => {
    it('debería tener archivos .txt en origen/', async () => {
        const files = await readdir(ORIGIN_DIR);
        const txtFiles = files.filter((f) => f.endsWith('.txt'));

        expect(txtFiles.length).toBeGreaterThan(0);
    });

    it('cada archivo debería tener formato de tuplas válido', async () => {
        const files = await readdir(ORIGIN_DIR);
        const txtFiles = files.filter((f) => f.endsWith('.txt'));

        // Tomar una muestra de archivos para validar
        const sampleFiles = txtFiles.slice(0, 5);

        for (const file of sampleFiles) {
            const content = await readFile(join(ORIGIN_DIR, file), 'utf-8');
            const lines = content.trim().split('\n');

            // Validar que al menos algunas líneas sean parseables
            const validLines = lines.filter((line) => {
                const trimmed = line.trim();
                return trimmed && parseVerse(trimmed);
            });

            const validRatio = validLines.length / lines.length;
            expect(validRatio).toBeGreaterThan(0.8); // Al menos 80% válido
        }
    });

    it('genesis debería tener estructura correcta', async () => {
        const content = await readFile(join(ORIGIN_DIR, 'genesis.txt'), 'utf-8');
        const verses = content
            .trim()
            .split('\n')
            .map((l) => parseVerse(l.trim()))
            .filter(Boolean);

        // Génesis tiene 50 capítulos
        const chapters = new Set(verses.map((v) => v.chapter));
        expect(chapters.size).toBeGreaterThanOrEqual(50);

        // Primer versículo debe ser "En el principio"
        expect(verses[0].text).toContain('En el principio');
    });
});

describe('Datos de muestra', () => {
    it('apocalipsis tiene 22 capítulos', async () => {
        const content = await readFile(join(ORIGIN_DIR, 'apocalipsis.txt'), 'utf-8');
        const verses = content
            .trim()
            .split('\n')
            .map((l) => parseVerse(l.trim()))
            .filter(Boolean);

        const chapters = new Set(verses.map((v) => v.chapter));
        expect(chapters.size).toBe(22);
    });
});
