"""Page generator. Run:  python3 build.py
Day-to-day changes (giving, live, sermons, times) belong in site/assets/js/content.js instead."""
import re, html, pathlib

SRC = pathlib.Path(__file__).resolve().parent
OUT = SRC.parent / "site"
e = html.escape
PHOTOS = {}  # file name -> where it appears

raw = (SRC / "ministries.js").read_text()
MIN = []
for block in re.findall(r"\{(.*?)\n      \}", raw, re.S):
    d = {k: (a or b or c) for k, a, b, c in re.findall(r"(\w+): (?:'([^']*)'|\"([^\"]*)\"|`([^`]*)`)", block)}
    d["slug"] = re.sub(r"[^a-z]+", "-", d["title"].lower().replace("'", "")).strip("-")
    d["key"] = {"Worship": "worship", "Teaching": "teaching", "Visionary": "youth", "Children's": "children", "Men": "men", "Virtuous": "women"}[d["title"].split()[0]]
    MIN.append(d)
assert len(MIN) == 6

PAGE = "index.html"
def photo(name, label, cls=""):
    PHOTOS.setdefault(name, f"{PAGE}: {label}")
    return f'<figure class="ph {cls}" data-photo="{name}" data-label="{e(label)}"><div class="ph-empty"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><b>{e(label)}</b><span>Add photo: {name}.jpg</span></div></figure>'

def a(label, href, kind="primary"):
    ext = ' target="_blank" rel="noopener"' if href.startswith("http") else ""
    return f'<a class="btn {kind}" href="{e(href)}"{ext}>{label}</a>'
ACADEMY_FB = '<a class="btn fb" data-link="academyfb" href="#" target="_blank" rel="noopener">Follow us on Facebook</a>'
def row(*x): return f'<div class="row">{"".join(x)}</div>'
def sec(title, body, intro="", cls="", more="", ident=""):
    i = f' id="{ident}"' if ident else ""
    head = f'<div class="head"><div><h2>{title}</h2>{f"<p>{intro}</p>" if intro else ""}</div>{more}</div>' if title else ""
    return f'<section class="sec {cls}"{i}><div class="wrap">{head}{body}</div></section>'
def cards(items, n=3):
    return f'<div class="grid g{n}">' + "".join(f'<article class="card"><h3>{t}</h3><p>{p}</p></article>' for t, p in items) + "</div>"
def steps(items):
    return '<ol class="steps">' + "".join(f"<li><h3>{t}</h3><p>{p}</p></li>" for t, p in items) + "</ol>"
def faq(items):
    return '<div class="faq">' + "".join(f"<details><summary>{q}</summary><p>{x}</p></details>" for q, x in items) + "</div>"
def split(left, right, rev=False): return f'<div class="split {"rev" if rev else ""}"><div class="copy">{left}</div><div>{right}</div></div>'
def strip(prefix, label, n=4): return '<div class="grid g4 shots">' + "".join(photo(f"{prefix}-{i}", f"{label} {i}", "zoom") for i in range(1, n + 1)) + "</div>"

def form(subject, fields, note):
    out = ""
    for f in fields:
        l, k = f[0], f[1]; req = "" if l.endswith("(optional)") else "required"
        if k == "select": c = f'<select name="{l}">' + "".join(f"<option>{o}</option>" for o in f[2]) + "</select>"
        elif k == "area": c = f'<textarea name="{l}" rows="4" {req}></textarea>'
        else: c = f'<input name="{l}" type="{k}" {req}>'
        out += f'<label class="{"full" if k == "area" else ""}">{l}{c}</label>'
    return f'<form class="enquiry" data-subject="{subject}">{out}<div class="row full"><button class="btn mpesa" name="via" value="whatsapp">Send on WhatsApp</button><button class="btn primary" name="via" value="email">Send by email</button></div><p class="small full">{note} Your message is delivered after you press send in WhatsApp or your email app.</p><p class="status full" role="status"></p></form>'

DECOR_SHAPES = '<div class="gyro" aria-hidden="true"><i></i><i></i><i></i></div><div class="cube3" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="orb" aria-hidden="true"></div>'
DECOR_RIPPLE = '<div class="rip" aria-hidden="true"><i></i><i></i><i></i><b></b></div><div class="rip rip2" aria-hidden="true"><i></i><i></i><i></i></div><div class="motes" aria-hidden="true">' + "<b></b>" * 6 + '</div>'
DECOR_COINS = '<div class="coinstack" aria-hidden="true"><i></i><i></i><i></i></div><div class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'

# Line icons shown at the top of a page until a photo is uploaded for it.
EMBLEMS = {"welfare": '<path d="M12 20s-7.5-4.6-7.5-10.2A4 4 0 0 1 12 7.5a4 4 0 0 1 7.5 2.3C19.500 15.400 12 20 12 20z"/>',
    "about": '<path d="M12 3v18M6.500 8.500h11"/>',
    "services": '<path d="M12 21s-6.500-5.800-6.500-11a6.500 6.500 0 0 1 13 0c0 5.200-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
    "academy": '<path d="M2.500 9 12 4.500 21.500 9 12 13.500zM6.500 11v5c3 2.500 8 2.500 11 0v-5M21.500 9v6"/>',
    "sacco": '<path d="M4 20h16M6.500 17v-4M12 17V9M17.500 17V5"/>',
    "contact": '<path d="M4 5h16v11H10l-5 4v-4H4zM8 10.500h8"/>'}
def icon(paths): return f'<svg viewBox="0 0 24 24" aria-hidden="true">{paths}</svg>'

def hero(title, text, buttons, pic, label, art=None):
    PHOTOS.setdefault(pic, f"{PAGE}: {label}")
    # Each part of the site has its own page-top design (see the "Page-top designs" rules in style.css).
    kind = next((k for k in ("welfare", "about", "services", "ministr", "academy", "sacco", "contact") if PAGE.startswith(k)), "about")
    decor = {"academy": DECOR_SHAPES, "sacco": DECOR_COINS,
             "welfare": '<div class="medals" aria-hidden="true"><i class="w-mod">MOD</i><i class="w-vd">VD</i><i class="w-vkq">VKQ</i></div>'}.get(kind, "")
    return f'<section class="phero h-{kind}"><div class="wrap split"><div class="copy"><h1>{title}</h1><p class="lead">{text}</p>{buttons}</div><div class="stack">{decor}<figure class="ph wide" data-photo="{pic}" data-label="{label}">{art or '<div class="emblem">' + icon(EMBLEMS[kind]) + '</div>'}</figure></div></div></section>'

NAV = [("Home", "index.html"), ("About", "about.html"), ("Ministries", "ministries.html"), ("Welfare", "welfare.html"), ("Live", "live.html"), ("Sermons", "sermons.html"),
       ("Krevia Academy", "academy.html"), ("Kabiria Uzima SACCO", "sacco.html"), ("Gallery", "gallery.html"), ("Contact", "contact.html")]
LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#2451f5"/><path d="M14.4 6h3.2v5h5v3.2h-5V22h-3.2v-7.800h-5V11h5z" fill="#fff"/><path d="M7 25c3-2 6-2 9 0s6 2 9 0" fill="none" stroke="#ffb800" stroke-width="2" stroke-linecap="round"/></svg>'

def page(file, title, desc, body, current=None, extra=""):
    cur = current or file
    nav = "".join(f'<a href="{h}"{" aria-current=page" if h == cur else ""}>{t}</a>' for t, h in NAV)
    col = lambda t, items: f"<div><h2>{t}</h2>" + "".join(f'<a href="{h}">{x}</a>' for x, h in items) + "</div>"
    (OUT / file).write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Kenya Redeemed Church Riruta</title><meta name="description" content="{e(desc)}">
<meta property="og:title" content="{title} | Kenya Redeemed Church Riruta"><meta property="og:description" content="{e(desc)}">
<link rel="icon" href="assets/favicon.svg"><link rel="stylesheet" href="assets/css/style.css"></head>
<body><a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar"><a class="brand" href="index.html">{LOGO}<span><b>Kenya Redeemed Church Riruta</b><small>Oasis of Life</small></span></a>
<nav id="nav" aria-label="Main">{nav}<a class="navgive" href="give.html">Give</a></nav>
<div class="tools"><a class="btn gold" href="give.html">Give</a><button id="menu" class="btn ghost" aria-expanded="false" aria-controls="nav">Menu</button></div></div></header>
<main id="main">{body}</main>
<div class="cta"><div class="wrap"><h2>Join us this week</h2><div class="row"><a class="btn gold" href="live.html">Watch live</a><a class="btn white" href="services.html">Plan your visit</a><a class="btn mpesa" href="give.html">Give by M-Pesa</a><a class="btn primary" href="contact.html#prayer">Request prayer</a><button class="btn ghost light" id="totop" type="button">Back to top</button></div></div></div>
<footer><div class="wrap"><div class="cols"><div><b class="fbrand">Oasis of Life</b><p>Kenya Redeemed Church, Riruta, Nairobi. Raising a Christ-like generation since 1990.</p><div class="row"><a class="btn ghost light" data-link="facebook" target="_blank" rel="noopener">Facebook</a><a class="btn ghost light" data-link="youtube" target="_blank" rel="noopener">YouTube</a></div></div>
{col("Church", [("About us", "about.html"), ("Service times", "services.html"), ("Ministries", "ministries.html"), ("Welfare department", "welfare.html"), ("Gallery", "gallery.html"), ("Give", "give.html")])}
{col("Watch and learn", [("Watch live", "live.html"), ("Sermons", "sermons.html"), ("Krevia Academy", "academy.html"), ("Kabiria Uzima SACCO", "sacco.html")])}
<div><h2>Reach us</h2><a data-link="phone"></a><a data-link="email"></a><a data-link="whatsapp" target="_blank" rel="noopener">WhatsApp us</a><a href="https://www.google.com/maps/search/?api=1&amp;query=Kenya+Redeemed+Church+Kabiria+Riruta+Nairobi" target="_blank" rel="noopener">Find us on the map</a></div></div>
<p class="legal">© <span class="year">2026</span> Kenya Redeemed Church Riruta. All rights reserved.</p></div></footer>
<div class="float"><a class="pray" href="contact.html#prayer"><i aria-hidden="true"></i>Prayer request</a><a class="wafab" data-link="whatsapp" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><span class="wa-ico" aria-hidden="true"></span></a></div>
<dialog id="viewer"><form method="dialog"><button class="btn ghost" aria-label="Close">Close</button></form><div id="viewbody"></div></dialog>
<script src="assets/js/content.js"></script><script src="assets/js/main.js"></script>{extra}</body></html>''')

def start(f):
    global PAGE; PAGE = f

def ministry_cards(filters=False):
    f = ""
    if filters:
        f = '<div class="chips">' + "".join(f'<button class="chip" data-filter="{k}" aria-pressed="{str(k == "all").lower()}">{t}</button>' for k, t in [("all", "All"), ("spiritual", "Worship and Word"), ("generations", "Youth and children"), ("fellowship", "Men and women")]) + "</div>"
    return f + '<div class="grid g3">' + "".join(f'<a class="mcard" data-cat="{m["category"]}" href="ministry-{m["slug"]}.html">{photo("ministry-" + m["key"], m["title"])}<div><h3>{e(m["title"])}</h3><p>{e(m["summary"])}</p><span class="link">See this ministry</span></div></a>' for m in MIN) + "</div>"

PLAYER = '<div class="player" id="player"></div>'
def tile(label, href, colour, icon):
    return f'<a class="tile {colour}" href="{href}"><span class="t3d"><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></span><b>{label}</b></a>'
TILES = '<div class="tiles">' + "".join(tile(*t) for t in [
    ("Watch live", "live.html", "c1", '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'),
    ("Sermons", "sermons.html", "c2", '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zv14"/>'),
    ("Give", "give.html", "c3", '<path d="M12 20S4 15 4 9a4 4 0 018-2 4 4 0 018 2c0 6-8 11-8 11z"/>'),
    ("Plan a visit", "services.html", "c4", '<path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
    ("Krevia Academy", "academy.html", "c5", '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>'),
    ("Kabiria Uzima SACCO", "sacco.html", "c6", '<path d="M4 20V10m5 10V6m6 14v-8m5 8V4M2 20h20"/>')]) + "</div>"
RING = '<div class="stage" id="stage"><div class="ring" id="ring">' + "".join(
    f'<article class="face f{i}"><svg viewBox="0 0 24 24" aria-hidden="true">{m["icon"]}</svg><h3>{e(m["title"])}</h3><p>{e(m["summary"])}</p><a class="btn white" href="ministry-{m["slug"]}.html">Explore</a></article>' for i, m in enumerate(MIN)
) + '</div></div><div class="ringctl"><button class="btn gold" id="prev">Previous</button><button class="btn ghost" id="pause" aria-pressed="false">Pause</button><button class="btn gold" id="next3d">Next</button></div>'

# ---- HOME
start("index.html")
b = f'''<section class="hero"><canvas id="water" aria-hidden="true"></canvas><div class="heroimg on" data-hero="home-hero" style="background-image:url('assets/photos/home-hero.jpg')"></div>
<div class="wrap heroin"><div><h1>Welcome to the Oasis of Life</h1><p class="lead">Kenya Redeemed Church, Riruta. Come worship, grow in the Word and find a family.</p>
{row(a("Watch live", "live.html", "gold"), a("Plan your visit", "services.html", "white"))}</div>
<aside class="next" id="next" aria-live="polite"></aside></div></section>'''
b += sec("What would you like to do?", TILES)
b += sec("This week at church", '<div class="grid g3" id="services"></div>', "Join us in Riruta.", more=a("Plan your visit", "services.html", "ghost"))
b += sec("", split("<h2>A church for the whole family</h2><p>Since 1990 we have preached the Gospel, discipled believers and served our community spiritually, socially and economically.</p>" + row(a("Our story", "about.html"), a("Send a prayer request", "contact.html#prayer", "ghost")), '<div class="mosaic">' + photo("home-1", "Sunday worship", "tall") + photo("home-2", "Church family") + photo("home-3", "Prayer") + "</div>"), cls="white")
b += sec("Watch our service", split(PLAYER, "<h3>Join from wherever you are</h3><p>Watch the service here when we are live, or open it on Facebook or YouTube.</p><div class='watchlinks row'></div>"), cls="dark")
b += sec("Recent messages", '<div class="grid g3 sermons" data-limit="3"></div>', "Catch up on what you missed.", more=a("All sermons", "sermons.html", "ghost"))
b += sec("Our ministries", RING, "Turn the 3D ring and find your place.", "white", more=a("All ministries", "ministries.html", "ghost"))
b += sec("", '<div class="duo">' + "".join(f'<a class="feature" href="{h}">{photo(p, l)}<div><h3>{t}</h3><p>{x}</p><span class="btn gold">{c}</span></div></a>' for h, p, l, t, x, c in [
    ("academy.html", "academy-hero", "Krevia Academy", "Krevia Academy", "Christian education that builds minds and character.", "Visit the academy"),
    ("sacco.html", "sacco-hero", "Kabiria Uzima SACCO", "Kabiria Uzima SACCO", "Save together, borrow wisely and grow.", "Visit the SACCO")]) + "</div>")
b += sec("Moments from church life", strip("church", "Church life"), more=a("Open the gallery", "gallery.html", "ghost"), cls="white")
b += sec("", '<div class="givebar"><div><h2>Give your tithe and offering</h2><p>Give by M-Pesa Paybill, at church or through the bank.</p></div>' + a("See how to give", "give.html", "gold") + "</div>")
page("index.html", "Home", "Kenya Redeemed Church Riruta: service times, live stream, sermons, giving, Krevia Academy and Kabiria Uzima SACCO.", b, extra='<script src="assets/js/water.js"></script>')

# ---- ABOUT
start("about.html")
b = hero("Rooted in faith since 1990", "A Christ-centered church in Riruta, Nairobi, spreading the Gospel, nurturing believers and impacting the community.", row(a("Visit us", "services.html"), a("Our ministries", "ministries.html", "ghost")), "about-church", "Our church")
b += sec("Vision and mission", cards([("Vision", "To raise a Christ-like generation rooted in the Word of God and empowered to transform nations."), ("Mission", "To preach the Gospel of Jesus Christ, disciple believers, promote holistic transformation, and serve communities with love, compassion and excellence.")], 2), cls="white")
b += sec("Our values", cards([("Faith", "Trust in God’s Word, promises and power in every season."), ("Integrity", "Transparency, accountability and righteousness."), ("Love", "Compassion, grace and welcome for every soul."), ("Excellence", "Our best in worship, stewardship and ministry."), ("Servanthood", "Humble service to our church and community.")], 5))
GROUPS = [  # (heading, photo prefix, label, how many, columns)
    ("Reverend and Senior Pastors", None, None, 0, 3),
    ("Senior Elders", "senior-elder", "Senior Elder", 4, 4),
    ("Associate Pastors", "associate-pastor", "Associate Pastor", 4, 4),
    ("Elders", "elder", "Elder", 4, 4),
]
def people(prefix, label, n, cols):
    return f'<div class="people-group"><div class="grid g{cols} people">' + "".join(photo(f"{prefix}-{i}", f"{label} {i}" if n > 1 else label, "portrait") for i in range(1, n + 1)) + "</div></div>"
lead = '<div class="people-group"><h3>Reverend and Senior Pastors</h3><div class="grid g3 people">' + photo("rev-1", "Reverend", "portrait") + photo("senior-pastor-1", "Senior Pastor 1", "portrait") + photo("senior-pastor-2", "Senior Pastor 2", "portrait") + "</div></div>"
for h, pre, lab, n, cols in GROUPS[1:]:
    lead += f'<div class="people-group"><h3>{h}</h3><div class="grid g{cols} people">' + "".join(photo(f"{pre}-{i}", f"{lab} {i}", "portrait") for i in range(1, n + 1)) + "</div></div>"
b += sec("Our leaders", lead, "Meet the leaders who serve our church family.", "white")
page("about.html", "About us", "Our story, vision, mission, values and leaders.", b)

# ---- SERVICES
start("services.html")
b = hero("Plan your visit", "You and your family are welcome this Sunday.", row(a("Get directions", "https://www.google.com/maps/search/?api=1&query=Kenya+Redeemed+Church+Kabiria+Riruta+Nairobi"), a("Tell us you are coming", "#coming", "ghost")), "visit-welcome", "Welcome team")
b += sec("Service times", '<div class="grid g3" id="services"></div>', cls="white")
b += sec("Your first visit", steps([("Arrive", "Come a few minutes early."), ("Say hello", "Tell an usher it is your first time."), ("Worship", "Join the singing, prayer and the Word."), ("Stay connected", "Visit the welcome desk after the service.")]))
b += sec("Common questions", faq([("Where is the church?", "In Riruta, Nairobi. Use the directions button or call us."), ("Is there something for children?", "Yes. Children’s Church runs during the 2nd Family Oasis Service."), ("Can I watch online?", "Yes. See the Live page.")]), cls="white")
b += sec("Tell us you are coming", form("Planning a visit", [("Your name", "text"), ("Phone number", "tel"), ("Message (optional)", "area")], "We will look out for you."), ident="coming")
page("services.html", "Service times", "Sunday and Wednesday services and first visit guide.", b)

# ---- LIVE / SERMONS
start("live.html")
b = f'<section class="sec dark top"><div class="wrap"><div class="head"><div><h1>Watch live</h1><p>Worship with us from wherever you are.</p></div></div><div class="livegrid">{PLAYER}<aside><div class="next" id="next"></div><div class="watchlinks row"></div><a class="btn ghost light" href="give.html">Give online by M-Pesa</a><a class="btn ghost light" href="contact.html#prayer">Ask for prayer</a></aside></div></div></section>'
b += sec("Service times", '<div class="grid g3" id="services"></div>', cls="white")
b += sec("Previous services", '<div class="grid g3 sermons" data-limit="6"></div>', more=a("All sermons", "sermons.html", "ghost"))
page("live.html", "Watch live", "Watch ongoing services online, on Facebook or YouTube.", b)
start("sermons.html")
b = '<section class="sec top"><div class="wrap"><div class="head"><div><h1>Sermons and messages</h1><p>Watch previous services and teachings.</p></div><div class="watchlinks row"></div></div><div class="tools2"><label>Search<input id="q" type="search" placeholder="Title or preacher"></label><label>Series<select id="series"><option value="">All series</option></select></label></div><div class="grid g3 sermons" data-limit="999"></div><p id="none" hidden>No message matches. Try another word or series.</p></div></section>'
page("sermons.html", "Sermons", "Previous sermons and messages.", b)

# ---- MINISTRIES
start("ministries.html")
b = hero("Our ministries", "Six ministries that equip every generation.", row(a("Join a ministry", "contact.html")), "ministries-hero", "Ministries together", '<div class="tiles">' + "".join(f'<a href="ministry-{m["slug"]}.html">{icon(m["icon"])}<span>{e(m["title"])}</span></a>' for m in MIN) + "</div>")
b += sec("Find your place", ministry_cards(True), cls="white")
page("ministries.html", "Ministries", "Worship, teaching, youth, children, men and women.", b)
for m in MIN:
    f = f'ministry-{m["slug"]}.html'; start(f)
    focus = [x.strip(" .").removeprefix("and ").capitalize() for x in m["focus"].split(",")]
    b = hero(e(m["title"]), e(m["summary"]), row(a("Join this ministry", "#join"), a("All ministries", "ministries.html", "ghost")), "ministry-" + m["key"], m["title"], '<div class="emblem">' + icon(m["icon"]) + "</div>")
    b += sec("What we focus on", '<ul class="pills">' + "".join(f"<li>{e(x)}</li>" for x in focus) + "</ul><p>Ask the ministry leaders when and where each activity meets.</p>", cls="white")
    b += sec("Activity photos", strip(m["key"], m["title"].split(" (")[0], 8))
    b += sec("How to join", form("Joining " + e(m["title"]), [("Your name", "text"), ("Phone number", "tel"), ("Message (optional)", "area")], "You can also visit the welcome desk."), cls="white", ident="join")
    page(f, e(m["title"]), m["summary"], b, "ministries.html")

# ---- WELFARE
start("welfare.html")
WD = {
 "mod": ("Brothers standing with one another in faith, family and daily life.",
   ["Men of Destiny welfare brings the men of the church together as brothers who look out for one another. Through this group, members share one another’s joys and burdens, offer prayer and encouragement, and give practical support in times of need.",
    "It also encourages men to be faithful stewards and dependable leaders at home, in church and in the community."]),
 "vd": ("Women caring for one another with prayer, compassion and practical help.",
   ["Virtuous Daughters welfare is a caring sisterhood for the women of the church. Members pray together, encourage one another and stand together through seasons of celebration, illness, bereavement and other needs.",
    "The group seeks to strengthen women and their families so that no sister has to walk alone."]),
 "vkq": ("Young people supporting one another to grow in faith and purpose.",
   ["Visionary Kings and Queens welfare helps young people build a community of genuine care. Members encourage one another, share in life’s milestones and offer support when a member is facing difficulty.",
    "It nurtures responsibility, generosity and friendship as young people grow in Christ and discover their purpose."]),
}
WG = [("mod", "Men of Destiny (MOD)", "MOD welfare group", "men-of-destiny-mod"),
      ("vd", "Virtuous Daughters (VD)", "VD welfare group", "virtuous-daughters-vd"),
      ("vkq", "Visionary Kings and Queens (VKQ)", "VKQ welfare group", "visionary-kings-queens-vkqs")]
from urllib.parse import quote
def wa(text): return "https://wa.me/254726274400?text=" + quote(text)
b = hero("Welfare Department", "Caring for one another in love, through our three welfare groups: MOD, VD and VKQ.", row(a("Talk to welfare", wa("Hello, I would like to ask about the Welfare Department."), "mpesa")), "welfare-hero", "Welfare Department")
tabs = "".join(f'<button class="wtab w-{k}" id="tab-{k}" role="tab" aria-controls="panel-{k}" aria-selected="{str(k == "mod").lower()}" tabindex="{0 if k == "mod" else -1}" data-g="{k}"><span class="coin" aria-hidden="true">{k.upper()}</span><b>{t.rsplit(" (", 1)[0]}</b><small>{WD[k][0]}</small></button>' for k, t, l, m in WG)
panels = "".join(f'<div class="wpanel w-{k}{" on" if k == "mod" else ""}" id="panel-{k}" role="tabpanel" aria-labelledby="tab-{k}"><div class="wtext"><h3>{t}</h3>' + "".join(f"<p>{p}</p>" for p in WD[k][1]) + row(a("Ask about this group", wa(f"Hello, I would like to ask about {t} welfare."), "mpesa"), a("Visit the ministry page", f"ministry-{m}.html", "white")) + '</div><div class="wpics">' + photo("welfare-" + k, t, "zoom lead-pic") + "".join(photo(f"welfare-{k}-{i}", f"{l} {i}", "zoom") for i in range(1, 5)) + "</div></div>" for k, t, l, m in WG)
b += sec("Choose your welfare group", f'<div class="wshow"><div class="wtabs" role="tablist" aria-label="Welfare groups">{tabs}</div><div class="wstage">{panels}</div></div>', "Select a group to see its details.", ident="groups")
b += sec("About the department", '<div class="prose"><p>The Welfare Department is the caring arm of our church family. It helps members stand with one another in times of joy and in times of need, putting Christian love into action through prayer, fellowship, encouragement and practical support.</p><p>“Bear ye one another’s burdens, and so fulfil the law of Christ.” Galatians 6:2 (King James Version)</p></div><div style="height:26px"></div>' + cards([("Care", "Noticing when a member is in need and reaching out with compassion."), ("Fellowship", "Building friendships through meeting, praying and sharing life together."), ("Support", "Standing together in celebration, illness, bereavement and hardship.")]))
b += sec("How to get involved", steps([("Reach out", "Message us or speak to your group leader."), ("Learn more", "Ask how your group’s welfare works and what is expected of members."), ("Join", "Register with your group."), ("Take part", "Attend, pray for one another and help where you can.")]))
b += sec("Contact the Welfare Department", form("Welfare department enquiry", [("Your name", "text"), ("Phone number", "tel"), ("Welfare group", "select", [t for k, t, l, m in WG]), ("Message", "area")], "Please do not include ID numbers or private medical details."), ident="enquire")
page("welfare.html", "Welfare Department", "Welfare groups: Men of Destiny, Virtuous Daughters, and Visionary Kings and Queens.", b)

# ---- ACADEMY
def sub(items, cur): return '<nav class="sub" aria-label="Section"><div class="wrap">' + "".join(f'<a href="{h}"{" aria-current=page" if h == cur else ""}>{t}</a>' for t, h in items) + "</div></nav>"

def prose(*paras): return '<div class="prose">' + "".join(f"<p>{x}</p>" for x in paras) + "</div>"
def checks(items): return '<ul class="checks">' + "".join(f"<li>{x}</li>" for x in items) + "</ul>"
AN = [("Overview", "academy.html"), ("Admissions", "academy-admissions.html"), ("School photos", "gallery.html#academy")]
start("academy.html")
b = hero("Krevia Academy", "Holistic Christian education: strong CBC learning with Christ-centered character, creativity and care.", row(a("Apply for admission", "academy-admissions.html"), a("Call the school", "tel:+254726274400", "ghost"), ACADEMY_FB), "academy-hero", "Krevia Academy") + sub(AN, "academy.html")
b += sec("About Krevia Academy", prose(
    "Krevia Academy is a private, learner-centered educational institution founded in 1990 with a commitment to providing quality, holistic education that nurtures academic excellence, character, and leadership.",
    "Located in Kenya, the Academy offers the Competency-Based Curriculum (CBC) from Early Childhood Development Education (ECDE) through Junior Secondary School. Our programs are designed to equip learners with the knowledge, skills, values, and confidence needed to succeed in school and beyond.",
    "At Krevia Academy, we believe that every child is uniquely gifted and deserves an environment where they can thrive. Through dedicated teachers, modern learning approaches, and a supportive atmosphere, we help learners develop intellectually, socially, emotionally, and morally."), "Our motto: Wisdom, Integrity and Excellence.", "white")
b += sec("What we offer", '<ul class="pills">' + "".join(f"<li>{x}</li>" for x in ["ECDE Education", "Primary School Education", "Junior Secondary School Education", "Competency-Based Curriculum (CBC)", "Co-curricular Activities and Sports", "Leadership and Character Development", "Christian Values and Moral Formation"]) + "</ul>")
b += sec("Why choose Krevia Academy?", checks(["Experienced and dedicated teachers", "Strong academic foundation", "Safe and nurturing learning environment", "Focus on discipline and moral values", "Holistic child development", "Affordable and quality education"]) + prose("For over three decades, Krevia Academy has remained committed to shaping responsible, innovative, and confident learners who are prepared to make a positive impact in their communities and the world."), cls="white")
b += sec("Stay connected", "<p>Follow Krevia Academy on Facebook for news, events and photos from school life.</p><div class=\"row\">" + ACADEMY_FB + "</div>", "", "white")
b += sec("Learning stages", '<div class="duo">' + "".join(f'<article class="mcard">{photo(p, t)}<div><h3>{t}</h3><p>{x}</p></div></article>' for p, t, x in [("academy-early-years", "Early years", "Play, language, numbers and Bible stories in a caring setting."), ("academy-primary", "Primary school", "Competency-Based Curriculum learning that builds confidence and skills.")]) + "</div>")
for key, title, label in [("academy-classroom", "In the classroom", "Classroom"), ("academy-activities", "Sports and activities", "Activity"), ("academy-events", "School events", "School event"), ("academy-facilities", "Our facilities", "Facility")]:
    b += sec(title, strip(key, label), cls="white" if key in ("academy-classroom", "academy-events") else "")
b += sec("School fees", '<div id="academyPay"></div><p>Please ask the school office for the current fee structure.</p>' + row(a("Ask about admission", "academy-admissions.html")), cls="white")
page("academy.html", "Krevia Academy", "Christian CBC education from early years to junior secondary in Riruta.", b)
start("academy-admissions.html")
b = hero("Admissions", "Start your child’s journey at Krevia Academy.", row(a("Send an enquiry", "#enquire"), ACADEMY_FB), "academy-admissions", "Pupils at school") + sub(AN, "academy-admissions.html")
b += sec("How to apply", steps([("Enquire", "Send the form, call or message us."), ("Visit", "See the school with your child."), ("Apply", "Ask the office for the form and documents needed."), ("Join", "The office confirms the place, fees and reporting date.")]), cls="white")
b += sec("Admission enquiry", form("Krevia Academy admission enquiry", [("Parent or guardian name", "text"), ("Phone number", "tel"), ("Class sought", "text"), ("Preferred start term", "select", ["Term 1", "Term 2", "Term 3"]), ("Questions (optional)", "area")], "Please leave out your child’s private details."), ident="enquire")
page("academy-admissions.html", "Academy admissions", "Apply to Krevia Academy.", b, "academy.html")

# ---- SACCO
SN = [("Overview", "sacco.html"), ("Join and calculators", "sacco-join.html")]
start("sacco.html")
b = hero("Kabiria Uzima SACCO", "Save with discipline, access development credit and grow through sound stewardship.", row(a("Join the SACCO", "sacco-join.html"), a("Ask a question", "contact.html", "ghost")), "sacco-hero", "Kabiria Uzima SACCO members") + sub(SN, "sacco.html")
b += sec("About Kabiria Uzima SACCO", prose(
    "Kabiria Uzima SACCO is a dynamic and member-focused Savings and Credit Cooperative Society dedicated to empowering individuals through accessible, affordable, and innovative financial solutions. Founded on the principles of mutual support and financial inclusion, Kabiria Uzima SACCO was established to provide a secure platform where members can save consistently, access credit responsibly, and grow economically.",
    "With a firm commitment to transparency, integrity, and excellence, we offer a wide range of financial products and services tailored to meet the diverse needs of our growing membership base. Whether you’re saving for the future, seeking to expand your business, or pursuing education for your children, Kabiria Uzima SACCO is your trusted financial partner.",
    "Driven by a vision to become a leading SACCO in the region, Kabiria Uzima SACCO embraces modern technology and strategic partnerships to deliver convenient and reliable services. Our operations are guided by cooperative values and a strong governance structure that ensures sustainability and member satisfaction.",
    "At Kabiria Uzima SACCO, we believe in the power of collective growth — when our members prosper, we prosper. Join us today and experience financial solutions that are tailored to uplift and transform lives."))
b += sec("What we offer", cards([("Member savings", "Build a regular saving habit with monthly deposits. Ask about dividends."), ("Development credit", "Loans for business, education and housing, subject to SACCO terms."), ("Stewardship training", "Workshops on budgeting, investment and wise use of money.")]), cls="white")
b += sec("SACCO activities", strip("sacco", "SACCO activity", 8))
b += sec("Member questions", faq([("Who can join?", "Church members and the wider Riruta community. Ask the desk about eligibility."), ("What does it cost?", "Ask for current entry fees, share capital and minimum savings."), ("When can I borrow?", "This depends on SACCO rules. Please ask the desk.")]) + '<div id="saccoPay"></div>', cls="white")
page("sacco.html", "Kabiria Uzima SACCO", "Savings, credit and training.", b)
start("sacco-join.html")
num = lambda i, l, v: f'<label>{l}<input id="{i}" type="number" min="0" step="any" value="{v}"></label>'
calc = f'<div class="grid g2"><div class="card calc"><h3>Savings planner</h3>{num("sMonthly", "Monthly saving (KSh)", 2000)}{num("sMonths", "Months", 12)}<output id="sOut"></output><p class="small">Total deposits. Dividends and charges not included.</p></div><div class="card calc"><h3>Loan estimator</h3>{num("lAmount", "Loan amount (KSh)", 50000)}{num("lRate", "Monthly interest rate (%) quoted to you", 1)}{num("lMonths", "Repayment months", 12)}<output id="lOut"></output><p id="lTotal"></p><p class="small">Reducing balance illustration, not an offer. 1% is only an example.</p></div></div>'
b = hero("Join Kabiria Uzima SACCO", "Plan your savings, then talk to the SACCO desk.", row(a("Membership enquiry", "#enquire")), "sacco-join", "SACCO desk") + sub(SN, "sacco-join.html")
b += sec("How to join", steps([("Ask", "Send the form or visit the desk."), ("Prepare", "The desk will tell you which documents to bring."), ("Register", "Complete the form and pay through official channels only."), ("Save", "Begin regular contributions.")]), cls="white")
b += sec("Plan your money", calc)
b += sec("Membership enquiry", form("Kabiria Uzima SACCO enquiry", [("Your name", "text"), ("Phone number", "tel"), ("I am interested in", "select", ["Membership", "Savings", "A loan", "Training"]), ("Message (optional)", "area")], "Do not include ID, bank or PIN details."), cls="white", ident="enquire")
page("sacco-join.html", "Join Kabiria Uzima SACCO", "Membership steps and calculators.", b, "sacco.html")

# ---- GALLERY
start("gallery.html")
ALBUMS = [("church", "Church building and family"), ("worship", "Sunday worship"), ("events", "Conferences and events"), ("youth", "Youth"), ("children", "Children"), ("men", "Men of Destiny"), ("women", "Virtuous Daughters"), ("outreach", "Community outreach"), ("academy", "Krevia Academy"), ("sacco", "Kabiria Uzima SACCO")]
b = '<section class="sec top"><div class="wrap"><div class="head"><div><h1>Church gallery</h1><p>Photos from our church, school and community. Select a photo to enlarge it.</p></div></div><div class="chips">' + '<button class="chip" data-album="all" aria-pressed="true">All albums</button>' + "".join(f'<button class="chip" data-album="{k}" aria-pressed="false">{t}</button>' for k, t in ALBUMS) + "</div>"
b += "".join(f'<div class="album" id="{k}"><h2>{t}</h2>{strip(k, t, 12 if k in ("church", "worship", "events", "academy") else 8)}</div>' for k, t in ALBUMS) + "</div></section>"
page("gallery.html", "Gallery", "Church, ministry, school and SACCO photos.", b)

# ---- GIVE
start("give.html")
b = '''<section class="sec dark top"><div class="wrap split give"><div class="copy"><h1>Give</h1><p class="lead">“God loves a cheerful giver.” 2 Corinthians 9:7</p><p>Choose what you are giving, then follow the M-Pesa steps.</p><div class="chips" id="purposes"></div><ol class="mp" id="mpSteps"></ol></div><div class="paycard" id="paycard"></div></div></section>'''
b += sec("Other ways to give", '<div class="grid g3"><article class="card"><h3>At church</h3><p>Bring your tithe or offering to any service.</p></article><article class="card" id="bank"></article><article class="card"><h3>Stay safe</h3><p>Check the name M-Pesa shows before entering your PIN. Never share your PIN. If unsure, call the church first.</p></article></div>', cls="white")
page("give.html", "Give", "Pay tithes and offerings by M-Pesa Paybill.", b)

# ---- CONTACT
start("contact.html")
b = hero("Contact us", "Prayer, pastoral care, or questions about the church, academy or SACCO.", row(a("Call 0726 274 400", "tel:+254726274400"), a("WhatsApp", "https://wa.me/254726274400", "mpesa")), "contact-church", "Church entrance")
b += sec("Send a message or prayer request", split(form("Prayer request or message from the website", [("Your name", "text"), ("Phone number", "tel"), ("Topic", "select", ["Prayer request", "Visit", "Ministry", "Krevia Academy", "Kabiria Uzima SACCO"]), ("Message", "area")], ""), '<iframe class="map" title="Map of Riruta, Nairobi" loading="lazy" src="https://maps.google.com/maps?q=Kabiria%20Road%20Riruta%20Nairobi&z=15&output=embed"></iframe><p class="small">The map shows Kabiria Road, Riruta. Call us for exact directions.</p>'), cls="white", ident="prayer")
page("contact.html", "Contact", "Phone, WhatsApp, map and prayer requests.", b)
start("404.html")
page("404.html", "Page not found", "Page not found.", sec("This page may have moved", row(a("Go to the home page", "index.html")), cls="top"))
p = OUT / "404.html"; p.write_text(p.read_text().replace("<head>", '<head><base href="/">'))
(OUT / ".htaccess").write_text("DirectoryIndex index.html\nErrorDocument 404 /404.html\n")
(OUT / "assets/favicon.svg").write_text(LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"', ''))

PHOTOS.setdefault("home-hero", "index.html: large top picture (optional; replaces the 3D water scene)")
lines = ["PHOTO LIST", "", "Put photos in:  assets/photos/", "Use these exact names, all lowercase, ending .jpg (also accepted: .jpeg .png .webp)",
         "Best size: about 1600 pixels wide and under 400 KB. Leaders: upright (portrait) photos.", "Only use photos you have permission to publish, with parental consent for children.", ""]
lines += [f"{n + '.jpg':32} {w}" for n, w in sorted(PHOTOS.items())]
(OUT.parent / "PHOTO-LIST.txt").write_text("\n".join(lines) + "\n")
print(len(list(OUT.glob("*.html"))), "pages,", len(PHOTOS), "photo spaces")
