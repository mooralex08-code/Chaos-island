# CHAOS ISLAND – Prototyp
GitHub Pages: index.html und config.js in den Hauptordner hochladen. Solo läuft ohne Firebase. Online benötigt eine registrierte Firebase-Web-App: Projekteinstellungen > Allgemein > App hinzufügen > Web. SDK-Konfiguration in config.js als window.FIREBASE_CONFIG einsetzen (inklusive databaseURL). Authentication > Anmeldemethode > Anonym aktivieren. Die beiliegenden Datenbankregeln sind nur ein Prototyp für vertrauenswürdige Testspieler: angemeldete Teilnehmer können fremde Spielzustände manipulieren. Nicht für öffentliche Nutzung freigeben. Vor öffentlichem Multiplayer sind strengere Regeln und Tests erforderlich. Keine privaten Schlüssel hochladen. Multiplayer ist clientseitig, Loot ist lokal, Treffer und Zeit sind nicht serverautoritativ. Host muss geöffnet bleiben. Spiel auf zwei Geräten testen. Spark-Limits beachten.

## Kingdom 1.4
4000 × 3000 Karte, Burg, Dorf, Blumen, Felder, See und Deckung durch Mauern, Häuser und Felsen. Firebase-Konfiguration weiterhin erforderlich.

## Update 1.5
E zum Schießen (halten möglich), Maus zum Zielen. Bots wählen regelmäßig zufällig unter lebenden Gegnern, bevorzugt in Reichweite. Beide Modusanleitungen stehen direkt unter der Auswahl.


## Update 1.6
Ausführliche, aufklappbare Tutorials für beide Modi, Steuerung, Ausrüstung und Fortschritt. Spielmechanik und Firebase-Konfiguration unverändert.


## Symbollexikon
- ❤️ **Herz / Heilung:** Laufe über das Herz. Du erhältst bis zu 30 Lebenspunkte zurück, maximal 100. Sammle es besonders nach einem Kampf.
- 📦 **Waffenkiste:** Laufe darüber, um automatisch zur nächsten Waffe zu wechseln: Blaster → Impuls → Streuer → Laser → Blaster. Nicht jede neue Waffe ist für jede Situation besser.
- 💎 **Kristall:** Laufe darüber, um ihn einzusammeln. In Open World brauchst du 12. Jeder Kristall bringt am Rundenende 5 zusätzliche XP.
- 🟪 **Violetter Sturm:** Nur in Battle Royale: Außerhalb des violetten Kreisrandes verlierst du Leben. Laufe frühzeitig Richtung Kartenmitte.
- 🟩 **Grüner Balken:** Zeigt die verbleibenden Lebenspunkte einer Figur. Bei null scheidet sie aus. Behalte deinen Balken und den deiner Gegner im Blick.
- 🟨 **Gelbe Geschosse:** Das sind Schüsse. Sie können Figuren treffen und Schaden verursachen. Weiche aus oder nutze eine Mauer als Deckung.
- 🏰 **Burg / Häuser / Felsen:** Diese Hindernisse blockieren Bewegungen und Schüsse. Der Burgeingang liegt im Süden. Verstecke dich dahinter, wenn du angegriffen wirst.
- 🌳 **Bäume / Blumen / Felder:** Diese Landschaftselemente dienen der Orientierung und Dekoration. Sie bieten keinen zuverlässigen Schutz vor Schüssen.
- 🌴 **Open World:** Sammle 12 Kristalle und bleibe am Leben. Gut zum Erkunden und Üben ohne Sturm.
- ⚡ **Battle Royale:** Überlebe alle anderen Figuren. Bots kämpfen auch gegeneinander. Nutze Deckung und achte auf den Sturm.
- ⭐ **XP / Level:** Eine beendete Runde bringt 30 XP plus 5 pro Kristall. Je 100 XP steigt dein Level. Der Fortschritt bleibt in deinem Browser gespeichert.
- 👥 **Übrige Spieler:** Die Zahl im Battle-Royale-HUD zählt alle noch lebenden Figuren einschließlich dir. Bei nur noch dir als Überlebendem gewinnst du.
- ⚔ **Angriffstaste:** Auf Touch-Geräten drücken oder halten. Am PC E drücken; mit der Maus zielen. Auf dem Spielfeld antippen ermöglicht ebenfalls Zielen und Schießen.