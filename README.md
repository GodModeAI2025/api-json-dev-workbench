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

## WebMCP nutzen

Wähle oben **WebMCP**. Dort siehst du, ob dein Browser die Werkzeuge dieser App registriert hat. WebMCP ist eine experimentelle Schnittstelle für KI-Assistenten. Die App funktioniert auch ohne sie.

1. Öffne diese Seite in einem Browser mit WebMCP und nutze einen kompatiblen Assistenten für den aktuellen Tab.
2. Wähle **Beispiel kopieren**, schließe die Hilfe und füge den Text beim Assistenten ein. Je nach Anbieter können Anfragen und Ergebnisse verarbeitet werden.
3. Falls **Hier testen** angezeigt wird, kannst du die Leseabfrage direkt im Browser ohne KI-Assistenten ausführen. Die Schaltfläche ruft nur das registrierte Werkzeug dieser Seite auf.

- **JSON prüfen** (`check_json`) – „Ist {"stadt":"Köln"} gültiges JSON?“ Das Werkzeug prüft nur den übergebenen Text. Es meldet, ob die Syntax stimmt, und liest den Editor nicht aus.

[WebMCP in Chrome testen](https://developer.chrome.com/docs/ai/webmcp?hl=de#local_webmcp) · [WebMCP-Spezifikation](https://webmachinelearning.github.io/webmcp/)

Mit Node.js und Playwright prüft `node tests/webmcp-help.cjs` die Hilfe in Chromium und WebKit. Der Test simuliert die WebMCP-Schnittstellen und die Zwischenablage.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).

## Nach einem Tab-Absturz

Öffne dieselbe Seite im selben Browserprofil. Bei einer lokalen HTML-Datei verwende den bisherigen Speicherort. Wenn beim Absturz ein Speichervorgang ausstand, prüft die App die letzte Zwischenkopie. Passt sie zum gespeicherten Ausgangsstand, übernimmt die App die Änderung automatisch.

Sind inzwischen andere Änderungen gespeichert, bleibt der aktuelle Stand erhalten. Klicke **Zwischenstand als JSON sichern** und vergleiche die Datei mit dem aktuellen Inhalt, bevor du etwas verwirfst. **Hinweis schließen** blendet die Meldung vorübergehend aus. **Zwischenstand verwerfen** löscht die betreffende Kopie erst nach Bestätigung.

Gesichert wird die bereinigte Vorlage. Kopfzeilen, Anfrageinhalt und Abfrageparameter werden nicht in die Zwischenkopie übernommen. Trage keine Zugangsdaten in den Namen oder den URL-Pfad ein.

Diese Hilfe gilt für Änderungen, die in den Speichervorgang gelangt sind. Offene Dialogentwürfe können verloren gehen. Die Zwischenkopie liegt vorübergehend im lokalen Browserspeicher. Ist dieser voll oder gesperrt, beachte die Warnung. Ohne Web Locks kann nach einem Absturz eine Wartezeit von 30 Sekunden mit erneutem Öffnen nötig sein. Sichere wichtige Daten zusätzlich als Datei. Das Löschen der Browserdaten kann auch die Zwischenkopie entfernen.

## Quellen und Lizenzen

Über **Quellen & Lizenzen** findest du die Lizenztexte auch in der heruntergeladenen HTML-Datei. Das [Quellenverzeichnis](docs/QUELLEN.md) trennt eingebettete Bestandteile, Referenzen, Dienste und Prüfwerkzeuge. Die [Testanleitung](docs/TESTS.md) erklärt die Prüfungen zur Wiederherstellung und zur Offline-Ansicht.
