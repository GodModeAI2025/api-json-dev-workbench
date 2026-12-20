# Architektur-Dokumentation — DevWerk

## Modulare Struktur in `index.html`
1. **Collection Store (`IndexedDB` + `localStorage`):** Speichert benannte HTTP-Request-Definitionen inkl. Methode, URL, Headern und Body.
2. **HTTP Engine:** Nutzt `fetch()` im Browser, misst die Latenz via `performance.now()`, erkennt JSON-Antworten automatisch für Pretty-Print und liefert bei `TypeError` konkrete CORS-Diagnosehinweise (`Access-Control-Allow-Origin`).
3. **JSON Engine:** `renderJsonTree()` erzeugt aufklappbare `<details>`-Knoten; `diffJson(a, b)` vergleicht Pfade rekursiv nach hinzugefügten, entfernten und geänderten Schlüsseln.
4. **JWT Engine:** Base64URL → UTF-8 Dekodierung ohne externe Bibliotheken, Auswertung von `exp`, `iat` und `nbf`.
5. **Crypto & Utility Engine:** Native `crypto.subtle.digest` für SHA-256/SHA-512, `crypto.randomUUID()`, UTF-8-Base64 und regelbasierter deutscher 5-Feld-Cron-Erklärer.

## Unterbrechung während des Speicherns

Noch vor der asynchronen Übergabe speichert `pendingEdit` die letzte angenommene Änderung samt Ausgangsstand in einem eigenen Eintrag von `localStorage`. Jeder Tab verwendet eine zufällige Kennung unter `api-json-dev-workbench:pending:v1:`. Eine neuere Änderung ersetzt in demselben Tab die vorherige. Nach erfolgreicher Übergabe wird nur die zugehörige Zwischenkopie entfernt. Eine gesperrte oder volle Ablage führt zu einem sichtbaren Hinweis. Die Kopie ist wie die regulären Anwendungsdaten im vertrauenswürdigen Browserprofil lesbar.

Beim Start berücksichtigt die App nur verwaiste Einträge. Sie prüft den Besitz per Web Lock oder verwendet ohne diese API einen Zeitabstand von 30 Sekunden. Bereits vorhandene identische Daten brauchen keine erneute Übernahme. Für die automatische Wiederherstellung müssen geladener Stand, Ausgangsstand und aktuelle Daten innerhalb der IndexedDB-Schreibtransaktion übereinstimmen. Sonst bleibt der gespeicherte Stand bestehen und die Zwischenkopie kann als JSON gesichert werden. Die App verspricht keine Wiederherstellung vor dem Auslösen der Speicherlogik, bei Speichermangel oder nach Löschen der Website-Daten.
