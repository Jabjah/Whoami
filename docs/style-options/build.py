"""Assemble the five style fragments (s1..s5.html) into one review page."""
import pathlib
import re

here = pathlib.Path(__file__).parent
opts = [
    ("s1", "night-cartridge", "A", "Night Cartridge", True,
     "16-bit console status menu: bevelled windows, pixel hero, gold XP.",
     "Reads as a game in one second and holds contrast on a compressed call.",
     "The most expected take on the theme."),
    ("s2", "phosphor-vector", "B", "Phosphor Vector", False,
     "Glowing wireframe line art on a dark vector-arcade display.",
     "Looks technical and precise; suits the data and AI chapters.",
     "Thin lines soften under video compression; less warmth."),
    ("s3", "riso-quest-log", "C", "Riso Quest Log", False,
     "Two-ink printed tabletop character sheet. The only light option.",
     "Most distinctive, and bright screens share well.",
     "Leans tabletop more than video game; animation has less to play with."),
    ("s4", "sunlit-isometric", "D", "Sunlit Isometric", False,
     "Bright isometric dioramas, catalog as a growing warehouse of crates.",
     "Friendliest, and the catalog growing is very literal and easy to follow.",
     "Risks reading as casual or young for a senior audience."),
    ("s5", "foil-deck", "E", "Foil Deck", False,
     "Collectible card table: everything is a card, hero in holographic foil.",
     "Best fit for the catalog thread, since a catalog is made of product cards.",
     "Less obviously a hero's journey; stat changes feel less like levelling."),
]

fonts = []
body = []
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
    body.append(f"""
  <article class="opt" id="{slug}">
    <div class="opt-head"><h2><span class="opt-letter">{letter}</span> {name}</h2>{chip}</div>
    <div class="opt-notes"><div><b>Look.</b> {what}</div><div><b>For.</b> {plus}</div><div><b>Against.</b> {minus}</div></div>
    <div class="frame">{src}</div>
  </article>""")

head = (here / "_head.html").read_text().replace(
    "__FONTS__", "&".join("family=" + f for f in fonts))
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
out = here / "style-options.html"
out.write_text(head + "".join(body) + tail)
print(out, len(out.read_text()), "bytes; fonts:", fonts)
