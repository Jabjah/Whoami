"""Assemble the round-two style fragments (s6..s10.html) into one review page."""
import pathlib
import re

here = pathlib.Path(__file__).parent
opts = [
    ("s11", "ink-noir", "K", "Ink Noir", False,
     "Gritty adult comic: heavy blacks, whipping ink lines, one hot accent.",
     "The most grown-up comic take; very strong contrast.",
     "Darkest of the comics; less of the bright colour you liked."),
    ("s12", "kinetic-frame", "L", "Kinetic Frame", False,
     "A frame from a modern stylised superhero animation: curved shapes, misprint colour fringes.",
     "Dynamic and current without reading young.",
     "The print-fringe effect can blur slightly on a compressed call."),
    ("s13", "prestige-graphic-novel", "M", "Prestige Graphic Novel", False,
     "Calm, cinematic graphic novel: clean flowing line, negative space, limited palette.",
     "Most senior and composed; lets the data breathe.",
     "Quietest option; fewer fireworks for level-ups."),
    ("s14", "raid-log-refined", "N", "Raid Log, Refined", False,
     "Option J with your fixes: one stat column, calm backdrop, nothing over the face.",
     "Tooltip, System toasts and stat list each have a clear home.",
     "Fantasy framing is the furthest from your day job."),
    ("s15", "classic-pm", "O", "The Classic Product Manager", False,
     "Champion select as an in-joke: hoodie, jeans, laptop, a copy of Inspired, four AI marks in orbit.",
     "Funny and self-aware; the ability bar says what you do in four words.",
     "The joke carries the screen; needs the room to be in on it."),
    ("s16", "skin-select", "P", "Skin Select", False,
     "Sleek arena UI plus MMO tooltip and toasts, with a strip of four career-stage skins.",
     "The skin strip makes levelling up visible at a glance across the whole story.",
     "More interface than illustration."),
    ("s17", "system-comic", "Q", "The System Comic", True,
     "The surprise: an inked adult comic where a dry game System overlays holographic panels.",
     "Joins the comic art you like to the System messages, tooltip and single stat list.",
     "Two visual languages on one page have to stay disciplined."),
]

fonts = []
body = []
nav = []
for key, slug, letter, name, rec, what, plus, minus in opts:
    src = (here / f"{key}.html").read_text()
    m = re.match(r"\s*<!--\s*fonts:\s*(.*?)\s*-->", src, re.S)
    if m:
        for fam in m.group(1).split("|"):
            fam = fam.strip().replace(" ", "+")
            if fam and fam not in fonts:
                fonts.append(fam)
        src = src[m.end():]
    chip = '<span class="opt-rec">Recommended</span>' if rec else ""
    nav.append(f'<a href="#{slug}">{letter} &middot; {name}</a>')
    body.append(f"""
  <article class="opt" id="{slug}">
    <div class="opt-head"><h2><span class="opt-letter">{letter}</span> {name}</h2>{chip}</div>
    <div class="opt-notes"><div><b>Look.</b> {what}</div><div><b>For.</b> {plus}</div><div><b>Against.</b> {minus}</div></div>
    <div class="frame">{src}</div>
  </article>""")

by = {}
for f in fonts:
    name = f.split(":")[0]
    if name not in by or len(f) > len(by[name]):
        by[name] = f
fonts = list(by.values())
head = (here / "_head.html").read_text()
head = head.replace("__FONTS__", "&".join("family=" + f for f in fonts))
head = head.replace("<title>Whoami Style Options</title>", "<title>Whoami Style Round Three</title>")
head = re.sub(r"<h1>.*?</h1>", "<h1>Round three: closer to you</h1>", head, flags=re.S)
head = re.sub(r"(<header class=\"pg-intro\">.*?)<p>.*?</p>",
              r"\1<p>Seven looks for the same character-sheet screen: three comic styles (K, L, M), three game-interface styles (N, O, P) and one surprise (Q). All use an adult hero with flowing lines drawn from your photo, no capes, calmer backgrounds and a single stat column.</p>",
              head, count=1, flags=re.S)
head = re.sub(r"(<nav class=\"pg-nav\"[^>]*>).*?(</nav>)",
              lambda mm: mm.group(1) + "\n      " + "\n      ".join(nav) + "\n    " + mm.group(2),
              head, flags=re.S)
tail = """
</div>
<script>
  (function () {
    function fit() {
      document.querySelectorAll('.frame').forEach(function (f) {
        var s = f.querySelector(':scope > section');
        if (s) s.style.transform = 'scale(' + (f.clientWidth / 1600) + ')';
      });
    }
    fit();
    window.addEventListener('resize', fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(document.body);
  })();
</script>
"""
out = here / "style-round-three.html"
out.write_text(head + "".join(body) + tail)
print(out, len(out.read_text()), "bytes; fonts:", fonts)
