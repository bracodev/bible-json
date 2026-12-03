/**
 * CLI Utils - Shared utilities for CLI commands
 */
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

/**
 * Get __dirname equivalent in ESM
 */
export function getDirname(metaUrl: string): string {
    return dirname(fileURLToPath(metaUrl));
}

/**
 * Find project root by searching for package.json
 */
export function findProjectRoot(startDir: string): string {
    let current = startDir;
    for (let i = 0; i < 10; i++) {
        try {
            if (existsSync(join(current, 'package.json'))) {
                return current;
            }
        } catch {
            // Ignore errors
        }
        current = join(current, '..');
    }
    return process.cwd();
}

/**
 * Get project root for CLI execution
 */
export function getProjectRoot(callerMetaUrl: string): string {
    const __dirname = getDirname(callerMetaUrl);
    return findProjectRoot(__dirname);
}