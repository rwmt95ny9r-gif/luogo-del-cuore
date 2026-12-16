# Abnahme v0.1

Saubere Installation mit npm ci, ESLint, TypeScript und Vite-Produktionsbuild erfolgreich. Entwicklungsserver über Loopback mit HTTP 200 geprüft. Fünf Playwright-Tests bestanden in System-Chromium. Die Produktionstests liefen unter dem Unterpfad /luogo-del-cuore/.

Vier Layoutprüfungen deckten 320, 390, 768 und 1440 Pixel ab. Geprüft wurden Seitenbreite, mobile Menübedienung, Philosophie-Anker, Kontakt-CTA, FAQ, geladene Bilder mit Alternativtext sowie direkter Aufruf und Rücknavigation beider rechtlichen Entwürfe. Die Ganzseitenaufnahmen wurden visuell auf Bildausschnitte, Textfluss und Abschnittswechsel kontrolliert. Kopien liegen in docs/abnahme/.

Der fünfte Test prüfte fehlenden Namen, ungültige E-Mail-Adresse, lokale Vorschau, Inhalt der Zwischenablage, Inhalt der heruntergeladenen Textdatei und Zurücksetzen der Vorschau bei einer Bearbeitung. Während der Formularinteraktion wurden ausschließlich lokale statische Bild- und Icon-Abrufe zugelassen. Kein Versand beobachtet.

Die Browserabnahme umfasst Chromium. Eine vollständige WCAG-Prüfung sowie Safari- und Firefox-Tests stehen aus. Der Status der Remote-Prüfungen ist im Actions-Tab des Repositorys einsehbar.

## Prüfauftrag v0.2

Erweiterte Browser-Tests prüfen die E-Mail-Links in Kontakt, Fußbereich und Impressum bei vier Breiten, kanonische URLs, Social-Metadaten und den unveränderten Indexierungsschutz. Die ursprüngliche lokale Formularprüfung bleibt erhalten. Der tatsächliche Status ist im CI-Lauf zur jeweiligen Commit-SHA zu kontrollieren; die Zustellung einer E-Mail ist nicht Gegenstand der Browserprüfung.

## Prüfauftrag v0.3

Zusätzliche Browser-Tests prüfen die fixierte Kopfzeile, Menübedienung und den Nach-oben-Pfeil auf Startseite, Impressum und Datenschutz (schmales Viewport; reduzierte Bewegung), den Abstand der Sprungmarken zur Kopfzeile und klar gekennzeichnete Impressumsplatzhalter. Der CI-Status ist im jeweiligen Pull Request zu prüfen. Vorschau-Branch v0.2 bleibt unverändert.

## Prüfauftrag v0.4

Direkter und menügeführter Aufruf der Menschen-Seite, responsive Breiten 320/390/768/1440, Bildladen, Platzhalter und CTA zurück zur Startseite. Die seitenübergreifende Sticky-Navigation und der Nach-oben-Pfeil werden auch auf der neuen Seite geprüft. Der öffentliche Vorschau-Branch 0.2 bleibt eingefroren.
