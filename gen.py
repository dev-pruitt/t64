#!/usr/bin/env python3
"""Generate the static t64.org site from the Squarespace-exported content JSON.

Run:  python3 gen.py
Output: site/  (index.html, per-page dirs, sitemap.xml, robots.txt)
"""
import json, os, re, shutil, datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
OUT = os.path.join(ROOT, "docs")

SITE_URL = "https://t64.org"

home = json.load(open(os.path.join(SRC, "home.json")))
pages = json.load(open(os.path.join(SRC, "pages.json")))
details = json.load(open(os.path.join(SRC, "details.json")))


def path_of(rec):
    return re.sub(r"^https?://[^/]+", "", rec["url"])


detail_paths = {path_of(r) for r in details}

PROJECT_SLUGS = {
    "/project-portfolio/from-cash-only-to-click-and-pin-launching-debit-payments-in-a-pandemic-89jys": "from-cash-only-to-click-and-pin",
    "/project-portfolio/eliminating-manual-menu-syncing-direct-marketplace-integration-at-scale-hkdah": "eliminating-manual-menu-syncing",
    "/project-portfolio/scaling-customer-service-building-a-call-center-for-high-volume-inquiries-6zwzw": "scaling-customer-service",
    "/project-portfolio/navigating-vendor-disruption-seamless-migration-without-losing-marketplace-reach-423gc": "navigating-vendor-disruption",
    "/project-portfolio/from-chaos-to-cohesion-consolidating-20-locations-under-a-single-platform-m67b2": "from-chaos-to-cohesion",
    "/project-portfolio/tailored-music-strategy-for-multi-location-cannabis-retail-exn24-wljtx": "tailored-music-strategy",
    "/project-portfolio/deploying-real-time-digital-menus-across-in-store-screens-6nftm": "real-time-digital-menus",
    "/project-portfolio/multilingual-native-e-commerce-strategy-2c94k": "multilingual-e-commerce",
    "/project-portfolio/dutchie-hub-pay-by-bank-deployment-jxmez": "dutchie-hub-deployment",
    "/work-experience/systems-administrator-the-east-initiative-dnr5w": "systems-administrator-east-initiative",
    "/work-experience/machine-technician-branding-outlet-ruidoso-6mt67": "machine-technician-branding-outlet",
    "/work-experience/pecos-valley-production-awmdg": "pecos-valley-production",
}

project_pages = [d for d in details if path_of(d).startswith("/project-portfolio/")]
work_pages = [d for d in details if path_of(d).startswith("/work-experience/")]

for d in project_pages:
    d["slug"] = PROJECT_SLUGS[path_of(d)]
    d["href"] = f"project-portfolio/{d['slug']}/"
for d in work_pages:
    d["slug"] = PROJECT_SLUGS[path_of(d)]
    d["href"] = f"work-experience/{d['slug']}/"


def slug_of(rec):
    p = path_of(rec)
    return p.strip("/")


def esc(s):
    return (s or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


# ---------------------------------------------------------------- content helpers

def clean_title(t):
    t = re.sub(r"\s*\(Copy\)", "", t or "", flags=re.I)
    t = re.sub(r" \| Operations & Implementation Specialist$", "", t)
    t = re.sub(r" — Devin Pruitt$", "", t)
    t = re.sub(r" — Secure$", "", t)
    return t.strip()


def body_blocks(rec):
    text = (rec.get("text") or "").strip()
    p = path_of(rec)
    if p.startswith("/project-portfolio/"):
        text = re.sub(r"\nPecos-Valley\n[\s\S]*$", "", text)
        text = re.sub(r"^.*?\nProjects\n", "", text, count=1)
    if p.startswith("/work-experience/"):
        text = re.sub(r"\n(?:Previous|Next)\n[\s\S]*$", "", text)
    text = re.sub(r"\n(?=[A-Z0-9 .&|–—:'‑\-]{4,}\n)", "\n\n", text)

    heading_set = {h.strip().upper() for h in rec.get("headings") or [] if h}
    out = []
    for blob in re.split(r"\n\s*\n", text):
        blob = blob.strip()
        if not blob:
            continue
        is_heading = blob.upper() in heading_set or bool(re.fullmatch(r"[A-Z0-9 .&|–—:'‑\-]{4,}", blob))
        out.append({"text": blob, "heading": is_heading})
    return out


def asset_for(src):
    return src if src and src.startswith("/assets/") else None


def project_image_for(rec):
    title = (next((h for h in rec["headings"] if h), None) or rec["title"]).strip().lower()
    for im in home["images"]:
        if (im.get("alt") or "").strip().lower() == title:
            return im
    for im in rec["images"]:
        if asset_for(im.get("src")):
            return im
    return None


def canonical_hero_image(rec):
    """Image for detail page hero/cta etc."""
    for im in rec["images"]:
        if asset_for(im.get("src")):
            return im
    return None


# ---------------------------------------------------------------- chrome

def header(root):
    return (
        '<header class="site-header">'
        f'<a class="brand" href="{root}index.html" aria-label="Devin Pruitt home">Devin Pruitt</a>'
        "</header>"
    )


def footer(root):
    return f"""<footer class="site-footer">
      <div class="footer-divider" aria-hidden="true">
        <svg viewBox="0 0 1000 77" preserveAspectRatio="none">
          <path class="footer-divider-fill" d="M0 38 C125 0 250 0 375 38 S625 76 750 38 S875 0 1000 38 L1000 77 L0 77 Z" />
          <path class="footer-divider-stroke" d="M0 38 C125 0 250 0 375 38 S625 76 750 38 S875 0 1000 38" />
        </svg>
      </div>
      <div class="footer-person">
        <h2><a class="footer-brand" href="{root}index.html">Devin Pruitt</a></h2>
        <p><strong>Implementation &amp; Operations Specialist</strong><br />Albuquerque, New Mexico</p>
        <p><a href="mailto:hello@devinpruitt.com">hello@devinpruitt.com</a><br /><a href="tel:+15758025082">(575) 802-5082</a></p>
      </div>
      <nav class="footer-links footer-links-primary" aria-label="Primary footer navigation">
        <a href="{root}index.html">Home</a>
        <a href="{root}about-me/">About</a>
        <a href="{root}project-portfolio/">Project Portfolio</a>
        <a href="{root}my-certificates-and-licenses/">Certificates</a>
        <a href="{root}work-experience/">Work Experience</a>
        <a href="{root}projects/">Projects</a>
      </nav>
      <nav class="footer-links footer-links-secondary" aria-label="Secondary footer navigation">
        <a href="{root}resume-and-references/">Résumé &amp; References</a>
        <a href="{root}book-a-meeting-with-devin/">Contact</a>
        <a href="{root}privacy-policy/">Privacy Policy</a>
        <a href="{root}professional-consulting-services-agreement/">Terms of Service</a>
        <a href="{root}sitemap.xml">Site Map</a>
      </nav>
      <p class="footer-note"><strong>Always</strong> made with purpose.<br /><strong>Strategically</strong> built to last. 💚<br /><br />© {datetime.date.today().year} Devin Pruitt. All rights reserved.</p>
    </footer>"""


def cal_script():
    return """<script>
(function(C,A,L){let p=function(a,ar){a.q.push(ar)};let d=C.document;C.Cal=C.Cal||function(){let cal=C.Cal;let ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];d.head.appendChild(d.createElement("script")).src=A;cal.loaded=true}if(ar[0]===L){const api=function(){p(api,arguments)};const namespace=ar[1];api.q=api.q||[];if(typeof namespace==="string"){cal.ns[namespace]=cal.ns[namespace]||api;p(cal.ns[namespace],ar);p(cal,["initNamespace",namespace])}else p(cal,ar);return}p(cal,ar)};})(window,"https://app.cal.com/embed/embed.js","init");
Cal("init","30min",{origin:"https://app.cal.com"});
(function wait(){if(window.Cal&&window.Cal.ns&&window.Cal.ns["30min"]){Cal.ns["30min"]("inline",{elementOrSelector:"#my-cal-inline-30min",config:{layout:"month_view"},calLink:"devinpruitt/30min"});Cal.ns["30min"]("ui",{hideEventTypeDetails:false,layout:"month_view"})}else{setTimeout(wait,50)}})();
</script>"""


def booking_section(root, compact=False):
    cls = "booking-section home-booking" + (" booking-compact" if compact else "")
    return f"""<section class="{cls}" id="lets-chat">
      <h2>Ready to work?</h2>
      <h3>If you’re building the future, let’s talk about what’s <span class="booking-highlight">possible.</span></h3>
      <div id="my-cal-inline-30min" class="cal-inline-container"></div>
      <p>I'm all-in on the work that matters. Pick a time that works for you and we’ll map out what we’re building next. I reply to every message.</p>
    </section>"""


def page(title, description, body, root, canonical, extra_head="", body_class=""):
    body = body.replace('"/assets/', f'"{root}assets/').replace("('/assets/", f"('{root}assets/")
    glass = ""
    if "glass-cta" in body or "home-hero-actions" in body:
        glass = (
            f'\n<link rel="stylesheet" href="{root}glass/glass.css" />'
            f'\n<script type="module" src="{root}glass/glass.js"></script>'
        )
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}" />
<link rel="canonical" href="{SITE_URL}{canonical}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Devin Pruitt" />
<meta property="og:title" content="{esc(title)}" />
<meta property="og:description" content="{esc(description)}" />
<meta property="og:url" content="{SITE_URL}{canonical}" />
<meta property="og:image" content="{SITE_URL}/og.png" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="{root}favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="{root}styles.css" />
<link rel="stylesheet" href="{root}motion.css" />
{extra_head}{glass}
</head>
<body{(' class="' + body_class + '"') if body_class else ''}>
{body}
<script src="{root}vendor/particles.min.js" defer></script>
<script src="{root}vendor/gsap.min.js" defer></script>
<script src="{root}vendor/ScrollTrigger.min.js" defer></script>
<script src="{root}motion.js" defer></script>
</body>
</html>
"""


# ---------------------------------------------------------------- blocks

def render_prose(rec, skip_title=True, blocks=None):
    blocks = list(blocks) if blocks is not None else body_blocks(rec)
    title = (next((h for h in rec["headings"] if h), "") or "").strip().upper()
    parts = []
    for i, b in enumerate(blocks):
        if skip_title and i == 0 and b["text"].strip().upper() == title:
            continue
        if b["heading"]:
            parts.append(f"<h2>{esc(b['text'])}</h2>")
        elif b["text"].startswith("Updated: "):
            parts.append(f"<p><strong>Updated:</strong>{esc(b['text'][len('Updated:'):])}</p>")
        else:
            parts.append(f"<p>{esc(b['text'])}</p>")
    return '<div class="prose-body">' + "\n".join(parts) + "</div>"


def render_gallery(rec):
    imgs = [(asset_for(im.get("src")), im.get("alt") or "") for im in rec["images"]]
    imgs = [(s, a) for s, a in imgs if s]
    if not imgs:
        return ""
    single = "single-image" if len(imgs) == 1 else ""
    figs = []
    for i, (s, a) in enumerate(imgs):
        lazy = ' loading="lazy"' if i > 1 else ""
        figs.append(f'<figure><img src="{s}" alt="{esc(a)}"{lazy} /></figure>')
    return f'<div class="image-gallery {single}">' + "".join(figs) + "</div>"


def render_project_grid(root, limit=None, variant="default"):
    items = project_pages[:limit] if limit else project_pages
    out = []
    for i, rec in enumerate(items):
        img = project_image_for(rec)
        src = asset_for(img.get("src")) if img else None
        title = next((h for h in rec["headings"] if h), rec["title"])
        href = root + rec["href"]
        if variant == "home":
            tone = f"project-tone-{i % 4}"
            missing = "" if src else " project-image-missing"
            img_html = f'<img src="{src}" alt="{esc(img.get("alt") if img else "")}" />' if src else f'<img src="/assets/music-project-pecos.jpg" alt="" />'
            out.append(
                f'<article class="project-card project-card-home">'
                f'<a href="{href}" aria-label="{esc(title)}">'
                f'<div class="project-image {tone}{missing}">{img_html}</div>'
                f"<h3>{esc(title)}</h3>"
                f'<p class="project-taxonomy"><span>Pecos-Valley</span><span>Projects</span></p>'
                f"</a></article>"
            )
        else:
            tone = f"project-tone-{i % 4}"
            inner = f'<img src="{src}" alt="{esc(img.get("alt") if img else "")}" />' if src else f"<span>Project {i+1:02d}</span>"
            out.append(
                f'<article class="project-card">'
                f'<a href="{href}" aria-label="{esc(title)}">'
                f'<div class="project-image {tone}">{inner}</div>'
                f'<p class="project-meta">Implementation · Operations</p>'
                f"<h3>{esc(title)}</h3>"
                f'<span class="project-link">Read project →</span>'
                f"</a></article>"
            )
    cls = "project-grid project-grid-home" if variant == "home" else "project-grid"
    return f'<div class="{cls}">' + "\n".join(out) + "</div>"


# --- rewrite absolute asset urls in the stylesheet to document-relative (works at t64.org and under /t64/)
_css_path = os.path.join(OUT, "styles.css")
if os.path.exists(_css_path):
    _css = open(_css_path).read()
    _css = _css.replace("url(/fonts/", "url(fonts/").replace("url('/fonts/", "url('fonts/")
    open(_css_path, "w").write(_css)

# ---------------------------------------------------------------- sanity: every asset exists

referenced = set(re.findall(r"/assets/[A-Za-z0-9_.\-]+", json.dumps([home, pages, details])))
for r in referenced:
    if not os.path.exists(os.path.join(OUT, r.lstrip("/"))):
        raise SystemExit(f"missing asset: {r}")


# ---------------------------------------------------------------- pages

written = []

def write(relpath, html):
    full = os.path.join(OUT, relpath)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w") as f:
        f.write(html)
    written.append(relpath)


def rel_root(depth):
    return "" if depth == 0 else "../" * depth


# --- home
home_hero_bg = asset_for(next((im["src"] for im in home["images"] if im.get("src") and "20140228" in im["src"]), None))
portrait = next((im for im in home["images"] if im.get("alt") and "profile image" in (im.get("alt") or "").lower() or "home-profile" in (im.get("src") or "")), home["images"][1])

home_body = f"""{header('')}
<main>
  <section class="home-hero" style="background-image:url('{home_hero_bg}')">
    <div class="home-wash"></div>
    <div id="hero-particles" aria-hidden="true"></div>
    <div class="home-hero-grid">
      <div class="portrait-wrap"><img src="{portrait['src']}" alt="{esc(portrait['alt'])}" /></div>
      <div class="home-copy">
        <h1><span>I help build technology</span> <span>infrastructures.</span></h1>
        <h2>By humans, <span>for humans.</span></h2>
        <p><strong>I don&apos;t do things halfway.</strong> When I take on a project — whether it&apos;s 22-location software migration, payment system integration, or scaling operations across multiple locations — I&apos;m all in. I care about the building, the planning, and the successful execution.</p>
        <p><strong>I work best with teams that are committed to the same goal.</strong> When everyone&apos;s focused and aligned, that&apos;s when the real work happens. No excuses, no settling for &quot;good enough.&quot; I approach every implementation with structure, strategic thinking, and a commitment to actually shipping results that matter.</p>
        <p><strong>I don&apos;t have a wall of certifications or diplomas.</strong> What I have is a track record: 22 locations migrated, 200+ people coordinated, systems that work. <strong class="hand-underline">That&apos;s my credential.</strong></p>
        <div class="home-hero-actions">
          <a href="about-me/">About me</a>
          <a href="my-certificates-and-licenses/">Certificates</a>
          <a href="work-experience/">Experience</a>
          <a href="#lets-chat">Let&apos;s chat</a>
        </div>
      </div>
    </div>
  </section>

  <div class="home-ticker" aria-hidden="true">
    <div class="tick">
      <div class="tick-track" id="tick-track">
        <span>22 locations migrated</span><span>200+ people coordinated</span><span>Payments</span><span>POS</span><span>E-commerce</span><span>Digital menus</span><span>Music strategy</span><span>Call centers</span><span>Vendor migrations</span><span>Uptime</span><span>Albuquerque, New Mexico</span><span>Systems that work</span>
        <span>22 locations migrated</span><span>200+ people coordinated</span><span>Payments</span><span>POS</span><span>E-commerce</span><span>Digital menus</span><span>Music strategy</span><span>Call centers</span><span>Vendor migrations</span><span>Uptime</span><span>Albuquerque, New Mexico</span><span>Systems that work</span>
      </div>
    </div>
  </div>

  <section class="projects-section home-projects">
    <div class="home-section-divider" aria-hidden="true">
      <svg viewBox="0 0 1000 77" preserveAspectRatio="none">
        <path class="home-section-divider-fill" d="M0 38 C125 0 250 0 375 38 S625 76 750 38 S875 0 1000 38 L1000 77 L0 77 Z" />
        <path class="home-section-divider-stroke" d="M0 38 C125 0 250 0 375 38 S625 76 750 38 S875 0 1000 38" />
      </svg>
    </div>
    <div class="section-heading">
      <h2>What are we building next?</h2>
    </div>
    {render_project_grid('', limit=8, variant='home')}
  </section>

  {booking_section('')}
</main>
{footer('')}
{cal_script()}
"""
write("index.html", page(
    "Devin Pruitt | Operations & Implementation Specialist",
    "Implementation, technology, and operations leadership built for real people and real businesses.",
    home_body, "", "/"))


# --- standard pages
def standard(path):
    return next(p for p in pages if path_of(p) == path)


def build_standard(rec):
    path = path_of(rec)
    slug = path.strip("/")
    root = rel_root(1)
    title = clean_title(rec["title"])
    desc = re.sub(r"\s+", " ", rec["text"]).strip()[:155]

    if path == "/about-me":
        first = next((h for h in rec["headings"] if h and "build systems" in h), "I build systems that keep real people working—under pressure, at scale, with")
        tail = next((h for h in rec["headings"] if h and h.strip().lower() == "zero fluff."), "")
        headline = (first.rstrip() + " " + tail.strip()).strip()
        # the export repeats this headline as the first prose blob plus a giant "ABOUT ME" label — drop both
        drop = ("ABOUT ME", "ZERO FLUFF.", "LETS CHAT")
        blocks = [b for b in body_blocks(rec) if b["text"].strip().upper() not in drop and not b["text"].strip().upper().startswith("ABOUT ME")]
        body = f"""{header(root)}
<main>
  <section class="page-hero page-hero-standard"><div><h1>{esc(headline)}</h1></div></section>
  <section class="content-layout about-content">
    {render_prose(rec, blocks=blocks)}
    {render_gallery(rec)}
  </section>
</main>
{footer(root)}"""
        write(f"{slug}/index.html", page("About Me | Devin Pruitt", desc, body, root, f"/{slug}/"))
        return

    if path == "/project-portfolio":
        paras = [b for b in body_blocks(rec) if not b["heading"]]
        extra = "".join(f"<p>{esc(b['text'])}</p>" for b in paras[3:])
        body = f"""{header(root)}
<main>
  <section class="portfolio-top"><h1>PROJECT PORTFOLIO.</h1></section>
  <section class="portfolio-intro">
    <p><strong>Every project here is a real problem solved. Real stakes. Real outcomes. Real lessons learned.</strong></p>
    <p>These aren&apos;t case studies about what <em>could</em> happen if you implement a system correctly.</p>
    <p>They&apos;re documentation of what <em>actually happened</em> when strategy met execution, when teams committed to solving problems at scale, and when technology was deployed as a tool for operational excellence—not as an end in itself.</p>
  </section>
  <section class="projects-section inner-projects">{render_project_grid(root)}</section>
  <section class="longform-section">{extra}</section>
</main>
{footer(root)}"""
        write(f"{slug}/index.html", page("Project Portfolio | Devin Pruitt", desc, body, root, f"/{slug}/"))
        return

    if path == "/work-experience":
        cards = []
        for i, w in enumerate(work_pages):
            t = next((h for h in w["headings"] if h), clean_title(w["title"]))
            cards.append(f'<article><a class="work-card-link" href="../{w["href"]}" aria-label="View {esc(t)}"><h2>{esc(t)}</h2></a></article>')
        body = f"""{header(root)}
<main>
  <section class="work-page">
    <h1>Work Experience</h1>
    <section class="work-grid">{''.join(cards)}</section>
  </section>
</main>
{footer(root)}"""
        write(f"{slug}/index.html", page("Work Experience | Devin Pruitt", desc, body, root, f"/{slug}/"))
        return

    if path == "/my-certificates-and-licenses":
        gallery = render_gallery(rec)
        body = f"""{header(root)}
<main>
  <section class="cert-page">
    <h1>PROFESSIONAL DEVELOPMENT</h1>
    {render_prose(rec, skip_title=True)}
    {gallery}
  </section>
</main>
{footer(root)}"""
        write(f"{slug}/index.html", page("Professional Development | Devin Pruitt", desc, body, root, f"/{slug}/"))
        return

    if path == "/book-a-meeting-with-devin":
        img = canonical_hero_image(rec)
        body = f"""{header(root)}
<main>
  <section class="booking-page">
    <div class="booking-page-grid">
      <div class="booking-page-copy">
        <h1>READY TO GET STARTED?</h1>
        <p><strong>You won&apos;t be disappointed in this conversation</strong> — whether it&apos;s ideas we bring to the table or potential project opportunities, I&apos;m all ears.</p>
        <p>Schedule a session and get honest feedback that moves the needle. You want results. I help deliver them.</p>
        <p>Schedule a 30-minute consultation with Devin Pruitt. Discuss POS migrations, implementation strategy, and operations. Available for cannabis retail tech and more.</p>
      </div>
      {f'<img class="booking-page-image" src="{img["src"]}" alt="{esc(img["alt"])}" />' if img else ''}
    </div>
    <iframe class="booking-page-embed" title="Book a 30-minute meeting with Devin Pruitt" src="https://app.cal.com/devinpruitt/30min/embed?layout=month_view&embedType=inline&embed=30min" loading="lazy"></iframe>
  </section>
</main>
{footer(root)}"""
        write(f"{slug}/index.html", page("Book a Meeting | Devin Pruitt", desc, body, root, f"/{slug}/"))
        return

    if path == "/privacy-policy":
        h1 = next((h for h in rec["headings"] if h), "Privacy policy.")
        body = f"""{header(root)}
<main>
  <section class="legal-page legal-privacy">
    <div class="legal-title"><h1>{esc(h1)}</h1></div>
    <div class="legal-body">{render_prose(rec)}</div>
  </section>
</main>
{footer(root)}"""
        write(f"{slug}/index.html", page("Privacy Policy | Devin Pruitt", desc, body, root, f"/{slug}/"))
        return

    if path == "/professional-consulting-services-agreement":
        h1 = next((h for h in rec["headings"] if h), "Professional Services Agreement.")
        body = f"""{header(root)}
<main>
  <section class="legal-page legal-terms">
    <div class="legal-title"><h1>{esc(h1)}</h1></div>
    <div class="legal-body">{render_prose(rec)}</div>
  </section>
</main>
{footer(root)}"""
        write(f"{slug}/index.html", page("Professional Services Agreement | Devin Pruitt", desc, body, root, f"/{slug}/"))
        return

    raise SystemExit("unhandled standard page " + path)


for rec in pages:
    if path_of(rec) in ("/resume-and-references",):
        continue
    build_standard(rec)


# --- project detail pages
def build_project_detail(rec):
    root = rel_root(2)
    h1 = next((h for h in rec["headings"] if h), clean_title(rec["title"]))
    desc = re.sub(r"\s+", " ", rec["text"]).strip()[:155]
    blocks = body_blocks(rec)
    # drop the leading title block (same as hero heading)
    blocks = [b for b in blocks if not (b["text"].strip().upper() == h1.strip().upper())]
    prose = []
    for b in blocks:
        if b["heading"]:
            prose.append(f"<h2>{esc(b['text'])}</h2>")
        else:
            prose.append(f"<p>{esc(b['text'])}</p>")
    body = f"""{header(root)}
<main>
  <div class="detail-page">
    <section class="page-hero page-hero-detail"><div><h1>{esc(h1)}</h1><p class="eyebrow">Projects</p></div></section>
    <section class="content-layout">
      <div class="prose-body">{''.join(prose)}</div>
    </section>
    <section class="detail-cta">
      <p class="eyebrow">Need this kind of work?</p>
      <h2>Let&apos;s build what comes next.</h2>
      <a class="glass-cta" href="{root}#lets-chat">Book a conversation →</a>
    </section>
  </div>
</main>
{footer(root)}"""
    write(f"{rec['href']}index.html", page(f"{h1} | Devin Pruitt", desc, body, root, f"/{rec['href']}"))


for rec in project_pages:
    build_project_detail(rec)


# --- work detail pages
def build_work_detail(rec):
    root = rel_root(2)
    h1 = rec["headings"][0] if rec["headings"] else clean_title(rec["title"])
    left = [h for h in rec["headings"][1:3] if h]
    desc = re.sub(r"\s+", " ", rec["text"]).strip()[:155]
    blocks = [b for b in body_blocks(rec) if not b["heading"] and b["text"].strip()]
    blocks = blocks[1:]
    support = rec["images"][1] if len(rec["images"]) > 1 else None
    support_src = asset_for(support.get("src")) if support else None
    body = f"""{header(root)}
<main>
  <section class="work-detail-page">
    <section class="work-detail-hero"><h1>{esc(h1)}</h1></section>
    <section class="work-detail-content">
      <div class="work-detail-left">
        {''.join(f'<h2>{esc(h)}</h2>' for h in left)}
        {f'<img class="work-detail-image" src="{support_src}" alt="{esc(support.get("alt") or "")}" />' if support_src else ''}
      </div>
      <div class="work-detail-right">
        {''.join(f'<p>{esc(b["text"])}</p>' for b in blocks)}
      </div>
    </section>
  </section>
</main>
{footer(root)}"""
    write(f"{rec['href']}index.html", page(f"{h1} | Devin Pruitt", desc, body, root, f"/{rec['href']}"))


for rec in work_pages:
    build_work_detail(rec)


# --- resume gate replacement (static hosting cannot do server-side auth)
write("resume-and-references/index.html", page(
    "Résumé & References | Devin Pruitt",
    "Request the full résumé and references from Devin Pruitt.",
    f"""{header('../')}
<main>
  <section class="resume-gate">
    <div>
      <p class="resume-gate-title">RESUME &amp; REFERENCES.</p>
      <h1>PRIVATE MATERIAL.</h1>
      <p>My full résumé and references are shared directly so the contact details stay private.</p>
      <p><a class="glass-cta" href="mailto:hello@devinpruitt.com?subject=R%C3%A9sum%C3%A9%20%26%20references%20request">Email me for access</a></p>
    </div>
  </section>
</main>
{footer('../')}""",
    "../", "/resume-and-references/"))

# --- 404
write("404.html", page(
    "Page not found | Devin Pruitt",
    "The page you were looking for moved.",
    f"""{header('/')}
<main class="locked-page">
  <p class="eyebrow">404</p>
  <h1>That page moved.</h1>
  <p>The work is still here. Start from the project portfolio.</p>
  <a class="glass-cta" href="/project-portfolio/">View projects</a>
</main>
{footer('/')}""",
    "/", "/404.html"))



# --- projects hub (subdomains)
HUB = [
    {"name": "Stagelight", "url": "https://www.stagelight.t64.org/", "tag": "Event screen",
     "desc": "A free event countdown and waiting screen with music, for Zoom, Google Meet, Teams and more."},
    {"name": "Back Seat", "url": "https://www.rideshare.t64.org/", "tag": "Rideshare",
     "desc": "The passenger screen for rideshare drivers — music, watch, trip map and places along the way."},
    {"name": "Devin's Printer", "url": "https://3dprint.t64.org/", "tag": "3D printing",
     "desc": "Live status for the 3D printer — job progress, temps and camera."},
    {"name": "Cam", "url": "https://cam.t64.org/", "tag": "Camera",
     "desc": "Parking lot camera with motion and person detection recordings."},
]


def build_hub():
    root = rel_root(1)
    cards = []
    for h in HUB:
        cards.append(
            f'<article class="hub-card"><p class="project-meta">{esc(h["tag"])}</p>'
            f'<h3><a href="{h["url"]}">{esc(h["name"])} →</a></h3><p>{esc(h["desc"])}</p></article>'
        )
    body = f"""{header(root)}
<main>
  <section class="page-hero page-hero-standard"><div><h1>Projects</h1></div></section>
  <section class="hub-grid">{''.join(cards)}</section>
</main>
{footer(root)}"""
    write("projects/index.html", page("Projects | t64.org", "Projects built on t64.org — Stagelight, Back Seat, 3D printing and more.", body, root, "/projects/"))


build_hub()

# --- sitemap + robots + CNAME
public_paths = ["/", "/about-me/", "/project-portfolio/", "/my-certificates-and-licenses/",
                "/work-experience/", "/book-a-meeting-with-devin/", "/privacy-policy/",
                "/professional-consulting-services-agreement/", "/projects/"]
public_paths += [f"/{r['href']}" for r in project_pages] + [f"/{r['href']}" for r in work_pages]

sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
today = datetime.date.today().isoformat()
for p in public_paths:
    sm.append(f"<url><loc>{SITE_URL}{p}</loc><lastmod>{today}</lastmod></url>")
sm.append("</urlset>")
write("sitemap.xml", "\n".join(sm))

write("robots.txt", f"User-agent: *\nAllow: /\nDisallow: /resume-and-references/\n\nSitemap: {SITE_URL}/sitemap.xml\n")
write("CNAME", "t64.org\n")

print(f"wrote {len(written)} files")
for w in written[:60]:
    print("  ", w)
