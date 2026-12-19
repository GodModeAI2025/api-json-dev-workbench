# DevWerk — API-, JSON-, JWT- & Entwickler-Workbench

Eine vollständig im Browser laufende **Single-File-HTML-Entwickler-Workbench** für HTTP-API-Tests, JSON-Formatierung/Tree-Ansicht/Diff, clientseitige JWT-Inspektion, Regex-Tests sowie Base64-, SHA-256/512-, UUID- und Cron-Helfer — ohne Installation, ohne Account und ohne externe Abhängigkeiten.

## In einer Minute ausprobieren
1. `index.html` direkt im Browser öffnen — realistische Beispiel-Requests, JSON-Strukturen, ein Beispiel-JWT und Regex-Vorlagen sind sofort bereit.
2. Im Tab **API-Client** Requests (GET/POST/PUT/DELETE) mit eigenen Headern und Body absenden, Antwortzeit & Header inspizieren oder Requests in der lokalen Sammlung (`IndexedDB`) speichern.
3. Im Tab **JSON-Werkzeug** JSON formatieren, minifizieren, als interaktiven Baum durchsuchen oder zwei JSON-Dokumente per strukturellem Diff vergleichen.
4. Im Tab **JWT-Inspektor** beliebige JWTs lokal dekodieren (Header, Payload, Ablaufzeit `exp`/`iat`).
5. In **Regex-Tester** und **Krypto & Helfer** reguläre Ausdrücke live testen, Base64/URL kodieren, echte `SHA-256`/`SHA-512`-Hashes über die `Web Crypto API` berechnen, UUIDs erzeugen und Cron-Ausdrücke lesbar erklären lassen.

## Funktionsumfang
- **HTTP/CORS Request Builder:** GET, POST, PUT, PATCH, DELETE; dynamische Header-Paare; JSON/Text-Body; Status-Badge, Antwortzeit in ms, Antwort-Header, formatierter Body, integrierter CORS-Hinweis-Assistent und gespeicherte Sammlungen in `IndexedDB`.
- **JSON Formatter, Tree Viewer & Diff:** Validierung mit Fehleranzeige, Pretty-Print/Minify, aufklappbarer JSON-Baum und direkter Vergleich zweier JSON-Objekte (Hinzugefügt / Geändert / Entfernt).
- **JWT Decoder:** 100 % clientseitige Base64URL-Dekodierung von Header & Payload, automatische Prüfung von `exp` / `nbf` / `iat` Zeitstempeln.
- **Regex Tester:** Live-Highlighting aller Treffer, konfigurierbare Flags (`g`, `i`, `m`, `s`) und Tabelle aller Capture Groups.
- **Base64 / Hash / UUID / Cron-Helfer:** UTF-8-sicheres Base64, `SHA-256` & `SHA-512` via `crypto.subtle.digest`, `crypto.randomUUID()`-Generator und deutscher Cron-Ausdruck-Erklärer.
- **Import/Export & Sync:** JSON-Sammlungen exportieren/importieren/zusammenführen (UUID-Merge), Multi-Tab-Sync via `BroadcastChannel`.

## Abgedeckte Top-100-Business-Kategorien
- API-Testing & REST-Client
- JSON-Formatter, -Validator & -Diff
- JWT-Inspektor & Regex-Debugger
- Entwickler-Utilities (Hash, Base64, UUID, Cron)

## Datenschutz & Lizenz
Alle Sammlungen und Eingaben bleiben lokal im Browser (`IndexedDB`). Nur beim expliziten Klick auf „Request senden“ im API-Client wird die vom Nutzer eingegebene Ziel-URL per `fetch()` kontaktiert. Veröffentlicht unter der **MIT-Lizenz** (siehe `LICENSE`).
