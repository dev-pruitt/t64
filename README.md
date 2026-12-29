# t64.org

Static site for **t64.org** — Devin Pruitt's portfolio, plus the hub for the projects
that live on subdomains (Stagelight, Back Seat, 3D printer, cam).

- `gen.py` — builds `docs/` from the content JSON in `src/`.
- `docs/` — the published output (GitHub Pages serves this folder).
- `src/` — content captured from the previous Squarespace export (home.json, pages.json, details.json).

## Rebuild

```bash
python3 gen.py
git add -A && git commit -m "…" && git push
```

## Deploy

GitHub Pages: branch `main`, folder `/docs`.
Preview: https://dev-pruitt.github.io/t64/

## DNS / hosting (live)

- GitHub Pages: branch `main`, folder `/docs`, custom domain `t64.org`, HTTPS enforced.
- Cloudflare DNS (zone `t64.org`): `A @` → 185.199.108-111.153 (4 records, DNS only),
  `CNAME www` → `dev-pruitt.github.io` (DNS only). `www` 301s to the apex.
- Zone setting: Always Use HTTPS = on.
- Credentials: global key `~/.cloudflare-token` + `X-Auth-Email: cloudflare.conflict127@aleeas.com`
  (see `~/.agents/skills/cloudflare-api-access/SKILL.md`).

## Projects hub

Edit `HUB` in `gen.py` to add a subdomain card on `/projects/`.
