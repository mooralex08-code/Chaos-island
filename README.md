# FORMORA – 3D-Manufaktur

[Shop öffnen](https://formora-studio-83f6.spicy-dell-5915.chatgpt.site/) · [Admin öffnen](https://formora-studio-83f6.spicy-dell-5915.chatgpt.site/admin.html)

## Auf GitHub hochladen

1. ZIP entpacken und den Ordner FORMORA öffnen.
2. Auf GitHub ein neues Repository erstellen. Für die Quellcode-Sicherung empfiehlt sich ein privates Repository.
3. Über „Add file“ und „Upload files“ den Inhalt von FORMORA hochladen. Im Hauptverzeichnis müssen index.html, README.md und src liegen. Änderungen mit „Commit changes“ speichern. Für eine vollständige Kopie einschließlich versteckter Dateien Git oder GitHub Desktop verwenden.

## Optionaler Einstieg über GitHub Pages

Wenn Pages im Repository verfügbar ist, in den Einstellungen unter Pages den Branch main und das Stammverzeichnis / (root) auswählen. Für eine reine Weiterleitung reicht die index.html allein in einem separaten Pages-Repository. So bleibt der Quellcode privat.

Die Startdatei leitet zum bestehenden privaten Shop weiter. Der Zugang bleibt eingeschränkt. GitHub Pages führt den Servercode nicht aus. Änderungen in diesem Repository aktualisieren die bestehende Website nicht automatisch.

## Projektaufbau

- src/pages enthält die Seitenvorlagen. Zum Bearbeiten der Verwaltung dient src/pages/admin.html.
- src/theme.css, src/responsive.css und src/orders.css enthalten die ergänzenden Stile.
- src/api.js, src/catalog.js und src/orders.js enthalten den Servercode.
- src/drizzle enthält die SQL-Migrationen für Bewertungen, Aufträge, Katalog und Bilder.
- src/build.mjs erzeugt src/worker/index.js. Die erzeugte Datei nicht direkt bearbeiten.

## Lokal prüfen

Mit Node.js 24 und Bash im Ordner src ausführen.

```sh
npm run build
npm run validate
node local.mjs --test
```

Die Tests verwenden eine temporäre SQLite-Datenbank. Der lokale Testserver ist nur für eine isolierte Entwicklung gedacht. Nicht öffentlich bereitstellen.

## Betrieb und Daten

Der Server benötigt eine D1-Datenbank mit dem Namen DB als Bindung und die Anmeldefunktionen der bisherigen Hosting-Plattform. Bei einem Umzug müssen die Anmeldung und die serverseitige Prüfung des Inhaberkontos angepasst werden. Identitätsheader dürfen ausschließlich von einer vertrauenswürdigen Anmeldeschicht stammen. Keine ungeprüften Header aus dem Browser übernehmen.

Das Archiv enthält den Quellcode mit dem Ausgangssortiment. Es enthält keine Datenbankinhalte, hochgeladenen Produktfotos, Bestellungen, Bewertungen oder Zugangsdaten. Für eine Sicherung der aktuellen Produkte und Bilder im Admin-Bereich „Datensicherung“ und dann „Backup herunterladen“ wählen. Diese Sicherung getrennt vom öffentlichen Repository aufbewahren.
