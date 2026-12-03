/**
 * Bible JSON CLI
 * Command-line interface for Bible JSON package
 */
import { Command } from 'commander';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const require = createRequire(import.meta.url);
const packageJson = require('../package.json');

// Import commands
import { runBuild } from './commands/build.js';
import { runList } from './commands/list.js';
import { runInfo } from './commands/info.js';
import { runSearch } from './commands/search.js';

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
    .action((query, options) => {
        runSearch(query, { book: options.book, json: options.json });
    });

program.parse();