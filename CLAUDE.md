# YouTube-Workout-App
Read-only-Player für eine kuratierte Liste von YouTube-Workout-Videos.
Zielgerät: iPad, Safari-PWA vom Home-Bildschirm.

## Regeln
- Datenquelle ist `videos.json`. Niemals Videos in der App hinzufügen/löschen.
- Vanilla HTML/CSS/JS. Keine Dependencies, kein npm, kein Build-Step, kein Framework.
- `videos.json` niemals selbst mit Inhalten füllen – YouTube-IDs kommen ausschließlich
  vom Nutzer. Erfundene IDs sind der schlimmste mögliche Fehler in diesem Projekt.
- localStorage nur für Zustand (z. B. zuletzt geschaut), nie für die Videoliste.
- Embed-URL: `https://www.youtube-nocookie.com/embed/<ID>?rel=0&playsinline=1`
  `modestbranding` ist wirkungslos (2023 abgeschafft), `rel=0` schaltet Vorschläge
  nicht ab. Nicht "verbessern".
- `videos.json` immer mit `{ cache: 'no-cache' }` laden (GitHub-Pages-CDN).
- Lokale Vorschau nur über `python -m http.server`, nicht per `file://`.

## Nicht tun
- Keine Tests, kein Linter, keine Build-Tools einrichten.
- Keine README/Doku generieren, wenn nicht ausdrücklich gefragt.
- Keine Refactorings über die aktuelle Aufgabe hinaus.
