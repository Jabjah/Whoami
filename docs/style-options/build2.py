"""Assemble the round-two style fragments (s6..s10.html) into one review page."""
import pathlib
import re

here = pathlib.Path(__file__).parent
opts = [
    ("s6", "two-ink-comic", "F", "Two-Ink Origin Issue", False,
     "Option C pushed into a superhero comic: two spot inks, halftone, angled panels.",
     "Keeps the print look you liked; chapters become issues, bosses become villains.",
     "Two inks limit how much colour can signal growth from chapter to chapter."),
    ("s7", "splash-page", "G", "Full-Colour Splash Page", True,
     "Modern comic splash page in D's bright daytime palette, inked and cel-shaded.",
     "Origin story, villains and level-ups all have a native comic form; reads fresh to an AI-heavy room.",
     "The hero figure carries the page, so the illustration has to be good."),
    ("s8", "champion-select", "H", "Champion Select", False,
     "Arena-game champion screen: faceted hero, ability bar, cut-corner gold UI.",
     "Skills as Q/W/E/R abilities is a strong, compact way to show what you do.",
     "Assumes the room knows the genre; darker than D."),
    ("s9", "arena-roguelite", "I", "Arena Roguelite", False,
     "Run-summary screen of an arena survivor: round hero, orbiting gear, upgrade cards.",
     "Most fun, and choosing an upgrade each level maps neatly to career moves.",
     "The most playful of the five; could undercut seniority."),
    ("s10", "raid-log", "J", "Raid Log and System Messages", False,
     "Fantasy MMO character pane over D's isometric world, with dry System pop-ups.",
     "Talent tree, item tooltip and achievement toasts give every content type a home.",
     "Busiest layout; needs discipline to stay light on text."),
]

fonts = []
body = []
nav = []
for key, slug, letter, name, rec, what, plus, minus in opts:
    src = (here / f"{key}.html").read_text()
    m = re.match(r"\s*<!--\s*fonts:\s*(.*?)\s*-->", src, re.S)
    if m:
        for fam in m.group(1).split("|"):
            fam = fam.strip()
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
head = head.replace("<title>Whoami Style Options</title>", "<title>Whoami Style Round Two</title>")
head = re.sub(r"<h1>.*?</h1>", "<h1>Round two: comics and the games you play</h1>", head, flags=re.S)
head = re.sub(r"(<header class=\"pg-intro\">.*?)<p>.*?</p>",
              r"\1<p>Five more looks for the same character-sheet screen, built from the two-ink print of option C and the bright palette of option D. Each is drawn at the 16:9 size you will share. All characters and interfaces are original.</p>",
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
out = here / "style-round-two.html"
out.write_text(head + "".join(body) + tail)
print(out, len(out.read_text()), "bytes; fonts:", fonts)
