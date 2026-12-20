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

## Anfragevorlagen bereinigen und Regex-Laufzeit begrenzen

Beim Speichern und Export bleiben Name, Methode und URL-Pfad erhalten. Keine Geheimnisse in den Pfad oder Namen eintragen. Header, Body und URL-Parameter sind für neue Vorlagen flüchtig. JWTs werden ausschließlich dekodiert. Die HTTP-Prüfung verwendet einen kurzlebigen Loopback-Endpunkt und erwartet die CORS-Sperre.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Speicherfehler in DevWerk sichtbar machen

Die Anwendung meldet fehlgeschlagene Schreibvorgänge und weist vor dem Verlassen auf ungesicherte Änderungen hin. Ein Testdouble simuliert die gleichzeitige Verweigerung von IndexedDB und localStorage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Regex-Treffer mobil lesbar machen und Werkzeugausgaben prüfen

Die WebMCP-Registrierung beschreibt Eingabe und Ausgabe. Testdoubles prüfen beide API-Profile, Vorrang bei gleichzeitiger Verfügbarkeit und Betrieb ohne Schnittstelle. Tabellen lassen sich lokal horizontal bewegen und bekommen ausreichend breite Zellen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Private Altvorlagen abschirmen und Cron-Zeiten korrekt erklären

Vorlagen enthalten nur Name, Methode, Kennung und bereinigte URL. Prüfe alte gespeicherte Sammlungen vor dem Umstieg. Erst die Sendeschaltfläche initiiert eine HTTP-Anfrage. Der Server muss CORS zulassen. Verwende keine produktiven Zugangsdaten in geteilten Vorlagen oder Links. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Neue Anfrage und Einrückung eindeutig benennen

Neue Anfrage leert die Eingaben und fokussiert die URL. Die JSON-Formatierung benennt die Zahl der Leerzeichen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Gespeicherte Vorlagen feldweise abgleichen

Nur Name, Methode und bereinigter Pfad werden abgeglichen. Der Test verwendet lokale Vorlagen ohne Netzwerkaufrufe.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Anfragevorlagen per Tastatur öffnen

Anfragevorlagen sind als Aktionen mit Zielbezug ausgezeichnet. Eingabetaste und Leertaste öffnen die Auswahl.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.
