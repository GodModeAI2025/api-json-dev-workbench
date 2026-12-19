# Architektur-Dokumentation — DevWerk

## Modulare Struktur in `index.html`
1. **Collection Store (`IndexedDB` + `localStorage`):** Speichert benannte HTTP-Request-Definitionen inkl. Methode, URL, Headern und Body.
2. **HTTP Engine:** Nutzt `fetch()` im Browser, misst die Latenz via `performance.now()`, erkennt JSON-Antworten automatisch für Pretty-Print und liefert bei `TypeError` konkrete CORS-Diagnosehinweise (`Access-Control-Allow-Origin`).
3. **JSON Engine:** `renderJsonTree()` erzeugt aufklappbare `<details>`-Knoten; `diffJson(a, b)` vergleicht Pfade rekursiv nach hinzugefügten, entfernten und geänderten Schlüsseln.
4. **JWT Engine:** Base64URL → UTF-8 Dekodierung ohne externe Bibliotheken, Auswertung von `exp`, `iat` und `nbf`.
5. **Crypto & Utility Engine:** Native `crypto.subtle.digest` für SHA-256/SHA-512, `crypto.randomUUID()`, UTF-8-Base64 und regelbasierter deutscher 5-Feld-Cron-Erklärer.
