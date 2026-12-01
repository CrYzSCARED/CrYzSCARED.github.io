# Dein Adventskalender

Öffne `index.html` per Doppelklick. Keine Installation, kein Build und keine externen Schriftarten oder Dienste nötig. Alle Dateien müssen zusammenbleiben.

## Auf GitHub hochladen

1. ZIP entpacken. Den **Inhalt** in dein GitHub-Repository hochladen: `index.html`, `style.css`, `messages.js`, `app.js`, `.nojekyll` und den Ordner `assets`. `index.html` muss direkt im Hauptverzeichnis liegen.
2. Im Repository **Settings → Pages** öffnen.
3. Unter **Build and deployment** die Quelle **Deploy from a branch**, Branch **main** und Ordner **/(root)** auswählen und speichern.
4. Warten, bis GitHub unter Pages die fertige Website-Adresse anzeigt.

## Deine eigene Domain

Die Domain ist noch nicht eingetragen, da du mir keinen Domainnamen genannt hast.

1. In **Settings → Pages → Custom domain** deine Domain eintragen und speichern. Beim Veröffentlichen aus einem Branch legt GitHub die passende `CNAME`-Datei an. Diese Datei bei späteren Uploads behalten.
2. Beim Domainanbieter die DNS-Einträge für GitHub Pages setzen. Für eine Subdomain wie `www.deinedomain.ch` zeigt der **CNAME** auf `DEIN-GITHUB-NAME.github.io` (ohne Repository-Pfad). Für die Hauptdomain die aktuellen A-, ALIAS- oder ANAME-Einträge aus der offiziellen Anleitung übernehmen.
3. Nach erfolgreicher DNS-Prüfung **Enforce HTTPS** aktivieren, sobald verfügbar.

Offizielle Anleitungen:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Persönliche Texte ändern

In `messages.js` stehen 24 fertige Liebesbotschaften. Ändere jeweils `title` und `text`. Die Texte sind Vorschläge und lassen sich mit euren eigenen Erinnerungen ergänzen. Anführungszeichen und Kommas stehen lassen. Ein doppeltes Anführungszeichen innerhalb eines Textes wird als `\"` geschrieben.

Die **tägliche Freigabe ist aktiviert** (`unlockByDate: true`), für Dezember **2026**: Türchen 1 ab dem 1.12., Türchen 2 ab dem 2.12. usw., jeweils ab Mitternacht nach Schweizer Zeit. Zum Testen aller Briefe kannst du vorübergehend `unlockByDate: false` setzen. Die Freigabe richtet sich nach dem Datum in der Zeitzone Europe/Zurich. Bereits vergangene Tage bleiben zugänglich. Die Datumssperre ist nur eine Überraschungsfunktion; die Texte stehen im Quellcode.

## So funktioniert es

- Türchen anklicken: Die Tür klappt auf und der Brief zoomt in die Mitte.
- Schliessen: Kreuz, «Im Herzen behalten», Klick auf den Hintergrund oder Escape.
- Rechts erscheint nach dem Schliessen der zuletzt **neu geöffnete** Brief. Das erneute Lesen eines älteren Briefs ersetzt ihn nicht.
- Geöffnete Türchen tragen ein kleines Häkchen. Der Stand bleibt auf diesem Gerät und in diesem Browser gespeichert. Es gibt keine Synchronisierung zwischen Geräten; beim Wechsel von Vorschau zur Domain entsteht ein neuer Speicherstand.
- Die gesamte Schrift ist Arial. Auch die Türchennummern sind echte Arial-Texte auf kleinen Etiketten.
- Auf dem Handy stehen die Türchen in vier bzw. auf sehr schmalen Geräten in drei Spalten; der letzte Brief steht darunter.
- Die Einstellung «Bewegung reduzieren» des Geräts wird berücksichtigt.

Die Dekoration und Türchen verwenden das ursprüngliche Entwurfsbild als lokal gespeicherte Grafik. Die Briefe sind echter auswählbarer Text und die Türchen echte, per Tastatur bedienbare Schaltflächen.

## Dateien

- `index.html`: Aufbau der Seite
- `style.css`: Darstellung und Animationen
- `messages.js`: deine Texte und Einstellungen
- `app.js`: Türchen, Zoom, Speichern und Bedienung
- `assets/weihnachtsdesign.png`: ursprüngliche Gestaltung
- `assets/herz.svg`: Browser-Icon
- `.nojekyll`: statische Veröffentlichung ohne Jekyll

## Prüfung

JavaScript-Syntax und die Anwendungslogik werden vor Übergabe lokal geprüft. Die integrierte Browser-Vorschau war wegen gesperrter lokaler Netzwerkverbindungen nicht erreichbar. Eine direkte Prüfung im lokalen Browser wurde vom Computer-Use-Werkzeug wegen nicht sicher erkannter Browseradresse gestoppt. Die Handy-Darstellung wurde daher nicht visuell bestätigt. Die Freigaben unmittelbar vor und nach Mitternacht am 1., 2. und 24. Dezember wurden in einer DOM-Simulation geprüft. Vor dem Verschenken bitte `index.html` im eigenen Browser öffnen und den gewünschten Datum-Modus einstellen.
