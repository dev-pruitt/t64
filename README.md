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

## DNS cutover (pending)

t64.org has no A/CNAME record right now (Cloudflare zone `t64.org`, NS margaret/koa).
When ready:

1. Restore `docs/CNAME` (contains `t64.org`) and push.
2. Set the Pages custom domain (repo Settings → Pages → custom domain `t64.org`).
3. In Cloudflare DNS for t64.org add:
   - `A  @  185.199.108.153` / `.109.153` / `.110.153` / `.111.153`
   - `CNAME  www  dev-pruitt.github.io`
4. Wait for the certificate, verify `https://t64.org` and `https://www.t64.org`.

## Projects hub

Edit `HUB` in `gen.py` to add a subdomain card on `/projects/`.
