# DevWerk

Beim Speichern und Export bleiben Name, Methode und URL-Pfad erhalten. Keine Geheimnisse in den Pfad oder Namen eintragen. Header, Body und URL-Parameter sind für neue Vorlagen flüchtig. JWTs werden ausschließlich dekodiert. Die HTTP-Prüfung verwendet einen kurzlebigen Loopback-Endpunkt und erwartet die CORS-Sperre.

## Bedienung

Vorlagen enthalten nur Name, Methode, Kennung und bereinigte URL. Prüfe alte gespeicherte Sammlungen vor dem Umstieg. Erst die Sendeschaltfläche initiiert eine HTTP-Anfrage. Der Server muss CORS zulassen. Verwende keine produktiven Zugangsdaten in geteilten Vorlagen oder Links. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Neue Anfrage leert die Eingaben und fokussiert die URL. Die JSON-Formatierung benennt die Zahl der Leerzeichen.

Nur Name, Methode und bereinigter Pfad werden abgeglichen. Der Test verwendet lokale Vorlagen ohne Netzwerkaufrufe.

Anfragevorlagen sind als Aktionen mit Zielbezug ausgezeichnet. Eingabetaste und Leertaste öffnen die Auswahl.

## Browser testen

Wähle oben **Browser testen**. Der Test bereitet eine HTTP-Anfrage vor, ohne sie zu versenden. Er prüft auch den Hintergrundprozess für reguläre Ausdrücke, die Hashfunktionen und den UUID-Generator. Die CORS-Freigabe hängt vom jeweiligen Server ab.

**Bestanden** bedeutet, dass ein kurzer Funktionstest gelungen ist. Bei Einschränkungen findest du neben dem Ergebnis einen Hinweis. Nach einer Änderung der Einstellungen kannst du **Erneut testen** wählen. Die Speicherprobe nutzt eine eigene temporäre Datenbank.

Mit Node.js und Playwright lässt sich der Dialog in Chromium und WebKit über `node tests/browser-check.cjs` prüfen.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

WebMCP wird abhängig von der Browserunterstützung registriert. Die Offline-Funktionen arbeiten auch ohne diese Schnittstelle.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).
