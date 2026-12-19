# Test- & Verifikationsplan — DevWerk

## 1. Statische Prüfungen
- [x] Alle 9 Projektdateien vorhanden.
- [x] JS-Syntaxprüfung via `new Function(script)` fehlerfrei.
- [x] Null externe `<script>`- oder `<link>`-CDN-Referenzen.

## 2. Funktionale Tests
- **API-Client:** Beispiel-Request anlegen, speichern, Seite neu laden → bleibt in IndexedDB erhalten; JSON-Export & Merge funktionieren zerstörungsfrei.
- **JSON & Diff:** Ungültiges JSON zeigt klare Fehlermeldung; gültiges JSON wird formatiert, als Baum dargestellt und gegen Vergleichs-JSON gedifft.
- **JWT:** Vorinstalliertes Beispiel-JWT zeigt Header (`HS256`), Payload und Ablaufstatus korrekt an.
- **Regex:** Muster `([a-z0-9._%+-]+)@([a-z0-9.-]+)` markiert E-Mail-Adressen live und listet Capture Groups.
- **Web Crypto Hash:** Eingabe „Hallo Welt“ liefert deterministischen SHA-256- und SHA-512-Hex-Digest.
