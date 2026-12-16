# luogo-del-cuore · v0.4
Places with Heart. Homes with Soul.

Website-Entwurf für Emotional Interior Consulting. Die Startseite führt Gastgeber von der Philosophie über drei Leistungsstufen und illustrative Interior-Welten zur direkten E-Mail-Kontaktaufnahme und lokalen Anfragevorschau. Impressum und Datenschutz sind direkt erreichbare interne Entwürfe.

## Lokal starten

Node.js 24 und npm verwenden. Im Projektverzeichnis ausführen:

```sh
npm ci
npm run dev
```

Die lokale Adresse steht in der Terminalausgabe. Für die Produktionsvorschau:

```sh
npm run build
npm run preview
```

## Aufbau und Weiterentwicklung

Vite baut vier statische HTML-Einstiegspunkte mit relativen Assetpfaden. HTML hält alle redaktionellen Inhalte auch ohne JavaScript lesbar. Die seitenübergreifende Sticky-Navigation und der Zurück-nach-oben-Pfeil liegen in src/navigation.ts; das lokale Formular in src/main.ts. Designvariablen stehen in src/style.css, lokal optimierte Bilder in public/images. Die Konfiguration in src/config.ts dokumentiert Kontaktmodus, bestätigte E-Mail-Adresse und Produktions-URL. Die sichtbaren E-Mail-Links funktionieren auch ohne JavaScript.

Der Anfrageentwurf bleibt im Arbeitsspeicher. Zwischenablage und Textdownload entstehen auf ausdrückliche Aktion. Direkte E-Mail: ciao@luogodelcuore.com; der Mailto-Link öffnet das eigene E-Mail-Programm, sendet nicht automatisch und überträgt keine Formulardaten. Für automatischen Versand zunächst Empfänger, Rechtsgrundlage und Löschfristen bestätigen. Anschließend den lokalen Submit-Handler um einen separat geprüften Server-Endpunkt mit serverseitiger Validierung ergänzen, Fehler- und Bestätigungszustände testen und erst dann Formularhinweis und Kontaktmodus ändern. Zugangsdaten gehören ausschließlich auf den Server.

## Qualitätssicherung

```sh
npm run lint
npm run typecheck
npx playwright install chromium
npm test
```

Bei vorhandenem System-Chromium alternativ CHROMIUM_PATH setzen. Der Test startet eine Produktionsvorschau auf Loopback-Port 4173 unter /luogo-del-cuore/. Bildschirmaufnahmen entstehen in test-results/. Die CI führt dieselben Prüfungen aus.

## GitHub Pages

Die separate öffentliche Konzeptvorschau `preview-v0.2` bleibt bis zur ausdrücklichen Freigabe einer neuen Vorschau eingefroren.

Die Website ist für den Projektpfad /luogo-del-cuore/ vorbereitet; als finale Produktions-URL ist https://luogodelcuore.com/ vorgesehen. Die Domain ist noch nicht über diesen Commit mit Pages verbunden. DNS- und Mail-Einstellungen bleiben unverändert. Der CI-Workflow prüft Pushes und Pull Requests. Der separate Pages-Workflow kann nach rechtlicher und redaktioneller Freigabe auf main manuell gestartet werden. Er prüft und baut die Website erneut und veröffentlicht nur dist/. In Settings → Pages muss GitHub Actions als Quelle ausgewählt sein.

Impressum und Datenschutz sind Entwürfe. Der Veröffentlichungsstatus und die ausstehenden Entscheidungen stehen in docs/RELEASE_CHECKLIST.md.

Die Seite «Menschen» ist eine redaktionelle Konzeptvorlage. Namen, persönliche Daten, Porträts und verbindliche Rollen werden erst nach ausdrücklicher Freigabe ergänzt; bis dahin stehen dort neutrale Platzhalter und bestehende Inspirationsmotive.
