/**
 * Bible JSON CLI
 * Command-line interface for Bible JSON package
 */
import { Command } from 'commander';

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const packageJson = JSON.parse(
    readFileSync(join(__dirname, '..', '..', 'package.json'), 'utf-8'),
);

// Import commands
import { runBuild } from './commands/build.js';
import { runList } from './commands/list.js';
import { runInfo } from './commands/info.js';
import { runSearch } from './commands/search.js';
import { runRandom } from './commands/random.js';

const program = new Command();

program
    .name('bible-json')
    .description('Biblia Reina Valera 1960 en JSON - CLI')
    .version(packageJson.version);

// Build command
program
    .command('build')
    .description('Generar archivos JSON de la Biblia')
    .argument('[book]', 'Libro específico (opcional)')
    .action((book) => {
        runBuild(book);
    });

// List command
program
    .command('list')
    .description('Listar todos los libros disponibles')
    .action(() => {
        runList();
    });

// Info command
program
    .command('info')
    .description('Mostrar información de un libro')
    .argument('<book>', 'Nombre del libro')
    .action((book) => {
        runInfo(book);
    });

// Search command
program
    .command('search')
    .description('Buscar una palabra en la Biblia')
    .argument('<query>', 'Palabra a buscar')
    .option('-b, --book <book>', 'Buscar solo en un libro específico')
    .option('-j, --json', 'Salida en formato JSON')
    .option('-c, --context <lines>', 'Número de versículos de contexto', '0')
    .action((query, options) => {
        runSearch(query, {
            book: options.book,
            json: options.json,
            context: parseInt(options.context, 10),
        });
    });

// Random command
program
    .command('random')
    .description('Mostrar un versículo aleatorio')
    .option('-b, --book <book>', 'Buscar solo en un libro específico')
    .option('-j, --json', 'Salida en formato JSON')
    .action((options) => {
        runRandom({ book: options.book, json: options.json });
    });

program.parse();