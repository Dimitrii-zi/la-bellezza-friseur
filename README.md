# La Bellezza Friseur – Website

Statische Website des Friseursalons **La Bellezza**, Traunufer Arkade 1, 4600 Thalheim bei Wels.
HTML, CSS und Vanilla JavaScript, gebaut mit Vite. Die Logo-Dateien in `public/` stammen aus dem
Logo des Salons.

## Entwicklung

```sh
bun install
bun run dev
```

## Build

```sh
bun run build
```

Erstellt `dist/` – diesen Ordner kann jeder Static Host ausliefern.

## Veröffentlichung

- **GitHub Pages:** `.github/workflows/deploy-pages.yml` baut bei jedem Push auf `main` und
  veröffentlicht `dist/`. Einmalig im Repository unter *Settings → Pages* als Quelle
  *GitHub Actions* wählen.
- **Freebuff Sites:** `deploy.json` beschreibt Worker + `dist/`; der kleine Worker in
  `worker/index.js` liefert die Dateien über die `ASSETS`-Binding.

## Aufbau

- `index.html` – Inhalt der Seite (Deutsch, österreichische Schreibweise)
- `src/style.css` – Gestaltung: Papier-/Tinten-Palette, Typografie, responsives Raster
- `src/main.js` – Header-Status beim Scrollen, Einblendungen, Mobiles Menü, aktives Menü
- `public/` – Logo (Marke und Wortmarke) und Favicon

## Offene Punkte

- Preise unter „Leistungen & Preise“ sind Richtwerte, keine bestätigten Salonpreise.
- Impressum und Datenschutzerklärung fehlen noch (in Österreich verpflichtend).
- E-Mail-Adresse ist noch nicht hinterlegt.
- Salonfotos fehlen; die Seite ist derzeit rein typografisch.
