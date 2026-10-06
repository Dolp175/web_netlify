import { fileURLToPath } from 'node:url';
import { validateRoutingArtifact } from './lib/routing-validation.mjs';

await validateRoutingArtifact(fileURLToPath(new URL('../dist', import.meta.url)));
console.log('PASS: dist/.htaccess presente, copia exacta y contrato estructural de routing verificado.');
