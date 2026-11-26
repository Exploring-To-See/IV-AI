// Loads src/theme/tokens.ts (TypeScript) from plain Node scripts.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const jiti = require('jiti')(import.meta.url.replace('file://', ''));

/** @type {typeof import('../../src/theme/tokens')} */
export const tokens = jiti('../../src/theme/tokens.ts');
