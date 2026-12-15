# CHAOS ARENA – Adventure 2.1

## GitHub Pages
ZIP entpacken. index.html, README.md und optional .nojekyll direkt in das Repository hochladen (nicht in einen Unterordner). Commit changes. Settings → Pages → Deploy from a branch → main (oder master) → / (root) → Save.

## Multiplayer
Alle öffnen dieselbe veröffentlichte Spieladresse und laden die neue Version 2.1. Host gibt Nickname ein, erstellt Lobby und wartet auf Online. Gäste geben Nickname und sechsstelligen Code ein. Host bleibt im Browser und startet erst, wenn alle Namen angezeigt werden. Maximal sechs Spieler insgesamt.

PeerJS nutzt einen externen Signalisierungsdienst und WebRTC. GitHub Pages hostet nur die statischen Dateien. Internet und erlaubte WebRTC-Verbindungen sind nötig; restriktive Netzwerke oder NAT können direkte Verbindungen verhindern. Kein eigener TURN-Relay eingerichtet. Geräteübergreifende Verbindung nicht getestet. Solo-Fortschritt und Belohnungen werden lokal im Browser gespeichert.
