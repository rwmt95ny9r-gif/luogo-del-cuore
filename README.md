# luogo-del-cuore
Places with Heart. Homes with Soul.

Website-Entwurf für Emotional Interior Consulting. Die Startseite führt Gastgeber von der Philosophie über drei Leistungsstufen und illustrative Interior-Welten zur lokalen Anfragevorschau. Impressum und Datenschutz sind direkt erreichbare interne Entwürfe.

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

Vite baut drei statische HTML-Einstiegspunkte mit relativen Assetpfaden. HTML hält alle redaktionellen Inhalte auch ohne JavaScript lesbar. Für Menü und Formular genügt ein kleines TypeScript-Modul ohne UI-Framework. Designvariablen stehen in src/style.css, lokal optimierte Bilder in public/images. Die Konfiguration in src/config.ts hält Kontaktmodus und künftige Produktions-URL getrennt vom Inhalt.

Der Anfrageentwurf bleibt im Arbeitsspeicher. Zwischenablage und Textdownload entstehen auf ausdrückliche Aktion. Für echten Versand zunächst Empfänger, Rechtsgrundlage und Löschfristen bestätigen. Anschließend den lokalen Submit-Handler um einen separat geprüften Server-Endpunkt mit serverseitiger Validierung ergänzen, Fehler- und Bestätigungszustände testen und erst dann Formularhinweis und Kontaktmodus ändern. Zugangsdaten gehören ausschließlich auf den Server.

## Qualitätssicherung

```sh
npm run lint
npm run typecheck
npx playwright install chromium
npm test
```

Bei vorhandenem System-Chromium alternativ CHROMIUM_PATH setzen. Der Test startet eine Produktionsvorschau auf Loopback-Port 4173 unter /luogo-del-cuore/. Bildschirmaufnahmen entstehen in test-results/. Die CI führt dieselben Prüfungen aus.

## GitHub Pages

Die Website ist für den Projektpfad /luogo-del-cuore/ vorbereitet. Der CI-Workflow prüft Pushes und Pull Requests. Der separate Pages-Workflow kann nach rechtlicher und redaktioneller Freigabe auf main manuell gestartet werden. Er prüft und baut die Website erneut und veröffentlicht nur dist/. In Settings → Pages muss GitHub Actions als Quelle ausgewählt sein.

Impressum und Datenschutz sind Entwürfe. Der Veröffentlichungsstatus und die ausstehenden Entscheidungen stehen in docs/RELEASE_CHECKLIST.md.
