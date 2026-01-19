import { Buffer } from 'buffer';

// Some ported tests use Node's Buffer API (e.g. base64 decode).
// Provide a minimal global polyfill for the browser Vitest environment.
globalThis.Buffer = Buffer;
