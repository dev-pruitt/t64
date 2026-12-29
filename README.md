# t64.org

Static site for **t64.org** — Devin Pruitt's portfolio, plus the hub for the projects
that live on subdomains (Stagelight, Rideshare, 3D print, cam…).

- `gen.py` — builds `docs/` from the content JSON in `src/`.
- `docs/` — the published output (GitHub Pages serves this folder).
- `src/` — content captured from the previous Squarespace export (home.json, pages.json, details.json).

## Rebuild

```bash
python3 gen.py
```

## Deploy

GitHub Pages, branch `main`, folder `/site` (older repo settings use `/` — see the
repo Settings → Pages).

## Hub entries

The project hub cards for the subdomains are appended by `gen.py` in `HUB_ENTRIES`
(edit there, re-run, commit).
