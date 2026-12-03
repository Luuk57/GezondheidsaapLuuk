# Vocht & Dialyse Monitor (PWA op GitHub Pages)

Deze map bevat een echte Progressive Web App (PWA) met `manifest.json`, `sw.js` (Service Worker) en echte PNG-appiconen (`192x192`, `512x512` en `apple-touch-icon.png`), gekoppeld aan je Google Spreadsheet via Google Apps Script.

## 1. Plaatsen op GitHub Pages
1. Maak een nieuwe repository aan op GitHub (bijv. `vocht-dialyse-monitor`).
2. Upload alle bestanden uit dit pakket (`index.html`, `manifest.json`, `sw.js`, `apps-script-bridge.gs` en de map `icons/`) naar de hoofdmap van de repository.
3. Ga op GitHub naar **Settings > Pages**, kies onder *Branch* **main** en **/ (root)** en sla op. Je PWA krijgt dan een `https://<gebruikersnaam>.github.io/<repo-naam>/` URL.

## 2. Koppelen met je Google Sheet
1. Voeg de functie `doPost(e)` uit `apps-script-bridge.gs` toe aan je bestaande `Code.gs` in Apps Script.
2. Klik op **Implementeren > Implementaties beheren > Potloodje > Nieuwe versie** (zet *Wie heeft toegang* op **Iedereen**, zodat de GitHub PWA verzoeken kan sturen).
3. Open je GitHub Pages URL, plak de `.../exec`-link in de balk bovenaan en klik op **Koppel & Sync**.
