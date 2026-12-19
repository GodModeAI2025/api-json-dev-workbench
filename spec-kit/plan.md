# Technischer Umsetzungsplan — DevWerk

## Phase 1: Design-System & Navigation
- GodModeAI2025 House Design System mit 5 Werkzeug-Tabs (*API-Client*, *JSON & Diff*, *JWT-Decoder*, *Regex-Tester*, *Helfer*), Sammlungs-Export/-Import und Druckansicht.

## Phase 2: HTTP/CORS Request Builder & IndexedDB-Sammlungen
- `fetch()`-Runner mit `performance.now()`-Timing, Header-Inspektion und hilfreicher CORS-Fehlerdiagnose.
- Persistente Request-Sammlung in `IndexedDB` (Fallback `localStorage`) + `BroadcastChannel`-Sync.

## Phase 3: JSON-Baum/Diff, JWT, Regex & Krypto-Helfer
- Rekursiver JSON-Tree-Renderer & struktureller JSON-Diff.
- UTF-8-sicherer Base64URL-JWT-Decoder inkl. `exp`-Validierung.
- Live-Regex-Highlighter mit Schutz gegen Endlosschleifen bei leeren Matches.
- `crypto.subtle.digest('SHA-256' / 'SHA-512')`, `crypto.randomUUID()` und 5-Feld-Cron-Parser.
