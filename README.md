# t64.org

Static site for **t64.org** — Devin Pruitt's portfolio, plus the hub for the projects
that live on subdomains (Stagelight, Back Seat, 3D printer, cam).

- `gen.py` — builds `docs/` from the content JSON in `src/`.
- `docs/` — the published output (GitHub Pages serves this folder).
- `src/` — content captured from the previous Squarespace export (home.json, pages.json, details.json).

## Rebuild

```bash
python3 gen.py            # the static HTML (docs/)
(cd glass && npm run build)   # the Liquid Glass bundle (docs/glass/)
git add -A && git commit -m "…" && git push
```

## Liquid Glass

The CTA buttons (home hero row + every `a.glass-cta`: project detail, résumé gate, 404) are
[Liquid Glass](https://liquidglass.onemorethink.dev) `GlassButton`s from the kit — `button`,
`button-group` and `card` items installed via `shadcn@4.24.1`, files untouched in
`glass/src/components/liquid-glass/`.

- The compiler is `glass/` (Vite + React 19 + Tailwind v4, lib build → `docs/glass/glass.js` + `glass.css`).
- `glass/src/main.tsx` swaps each `.glass-cta` / `.home-hero-actions a` for a `GlassButton asChild`.
- No-JS / pre-mount: the same orange pills are styled in `glass.css` under `html:not(.glass-ready)`.
- `docs/glass/` is built output — never edit by hand; change `glass/src/` and rebuild.

## Motion layer (ported from rideshare.t64.org)

- `docs/motion.css` + `docs/motion.js` — the decoration/motion system, loaded by every
  page after `styles.css`.
- `docs/vendor/` — particles.js, GSAP and ScrollTrigger, vendored verbatim (no CDN).
  Same three files as the rideshare repo; refresh by re-copying from it.
- What it does: hero particle field (`#hero-particles`, a plain `<div>` — particlesJS
  appends its own canvas inside it), hero copy/portrait drift, scroll-linked ride on
  `.project-card` and gallery figures, `.rv` reveals, the `.home-ticker` marquee, the
  Hover.css-style shine on project images, and lift/settle on the glass CTAs.
- Guarded: nothing runs without `window.gsap`, and all of it is off under
  `prefers-reduced-motion`. No element is hidden in CSS — GSAP's `.from()` sets the
  start state, so a failed load or a no-JS crawler still sees the whole page.
- `.rv` is opt-in: add the class to any block in `gen.py` you want to rise in.

## Deploy

GitHub Pages: branch `main`, folder `/docs`.
Preview: https://dev-pruitt.github.io/t64/

## DNS / hosting (live)

- GitHub Pages: branch `main`, folder `/docs`, custom domain `t64.org`, HTTPS enforced.
- Cloudflare DNS (zone `t64.org`): `A @` → 185.199.108-111.153 (4 records, DNS only),
  `CNAME www` → `dev-pruitt.github.io` (DNS only). `www` 301s to the apex.
- Zone setting: Always Use HTTPS = on.
- devinpruitt.com (zone 03afaab4…): proxied `A @ 192.0.2.1` (placeholder origin, never served),
  `CNAME www → devinpruitt.com`, plus a Dynamic Redirect rule: both hostnames 301 →
  `https://t64.org` + same path + query. Mail records (MX/SPF/DKIM/DMARC) untouched.
- Search Console: `sc-domain:t64.org` verified; sitemap submitted 2026-12-29T02:03:48Z (21 URLs, 0 errors).
  OAuth creds now carry full `webmasters` (write) scope — sitemap submits are one API call.
- Credentials: global key `~/.cloudflare-token` + `X-Auth-Email: cloudflare.conflict127@aleeas.com`
  (see `~/.agents/skills/cloudflare-api-access/SKILL.md`).

## Projects hub

Edit `HUB` in `gen.py` to add a subdomain card on `/projects/`.
