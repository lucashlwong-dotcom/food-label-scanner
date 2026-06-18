/** Windows win-train Ollama LAN endpoint (port proxy 11435 → 11434) */
export const OLLAMA_BASE_URL = 'http://192.168.8.121:11435';
export const OLLAMA_MODEL = 'llava:7b';
/** llava:7b ~10–20s per image; allow headroom */
export const OLLAMA_TIMEOUT_MS = 35_000;
