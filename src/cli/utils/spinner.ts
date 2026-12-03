/**
 * Spinner utilities using Ora
 */
import ora from 'ora';

export function createSpinner(text: string) {
    return ora({
        text,
        color: 'cyan',
    });
}