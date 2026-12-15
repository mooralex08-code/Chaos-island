# CHAOS ARENA

Browser-Partyspiel für PC, Handy und Tablet.

## Veröffentlichung
1. Ein öffentliches GitHub-Repository namens `chaos-arena` erstellen.
2. `index.html`, `README.md` und optional `.nojekyll` ins Hauptverzeichnis hochladen.
3. Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Nach dem Deployment: https://DEIN-NAME.github.io/chaos-arena/

## Multiplayer
Bis zu sechs Spieler pro Lobby. Nickname eingeben, Lobby erstellen oder mit sechsstelligen Code beitreten. Der Host startet die Runde. PeerJS wird über unpkg geladen und benötigt Internet sowie einen erreichbaren Signalisierungsdienst. GitHub Pages hostet nur die statische Website. Schulnetzwerke können PeerJS/WebRTC blockieren. Geräteübergreifender Multiplayer wurde nicht praktisch getestet.

## Steuerung
PC: WASD/Pfeiltasten und Leertaste. Mobil: Touch-Steuerung.
