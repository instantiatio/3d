"""Build or check the Garage card section. No network calls or dependencies."""
import argparse
import json
import re
from html import escape
from pathlib import Path
from string import Template

ROOT = Path(__file__).resolve().parents[1]
START = ' <section id="cars">\n'
END = ' </section>'
MODES = {
    "comparison": ("Сравнение", "Compare versions", '<path d="M12 2v20M8 5H3v14h5M16 5h5v14h-5M6 12h2m8 0h2"/>'),
    "configurator": ("Конфигуратор", "Configurator", '<path d="M3 6h5m4 0h9M3 18h2m4 0h12M3 12h11m4 0h3"/><circle cx="10" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="16" cy="12" r="2"/>'),
    "exploded": ("Разборка", "Exploded view", '<path d="M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5"/>'),
    "viewer": ("3D-модель", "3D viewer", '<use href="#cube"/>'),
    "story": ("История", "Story", '<path d="M3 4h18v16H3z M7 9h10M7 13h10M7 17h6"/>'),
}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def label(value):
    require(isinstance(value, str) and value.strip(), f"Expected non-empty text, got {value!r}")
    return escape(value.strip())


def key(value):
    require(isinstance(value, str) and re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", value),
            f"Invalid slug or image name: {value!r}")
    return value


def resource(root, rel):
    path = root / rel
    require(path.resolve().is_relative_to(root) and path.is_file() and path.stat().st_size,
            f"Missing, empty or external file: {rel}")
    return path


def generate(root):
    doc = json.loads((root / "catalog.json").read_text(encoding="utf-8"))
    require(isinstance(doc, dict) and doc.get("version") == 2, "Expected catalog version 2")
    entries = doc.get("entries")
    require(isinstance(entries, list) and entries, "Empty catalog")
    tpl = Template((root / "templates/card.html").read_text(encoding="utf-8"))
    cards, routes = [], set()
    fields = {"slug", "kind", "title", "specs", "gallery"}
    for num, entry in enumerate(entries, 1):
        require(isinstance(entry, dict) and fields <= set(entry) <= fields | {"title_ru"},
                f"Entry {num}: check fields against templates")
        slug, kind = key(entry["slug"]), key(entry["kind"])
        require(kind in MODES, f"{slug}: unknown kind {kind}")
        route = ("stories/" if kind == "story" else "garage/") + slug + "/"
        require(route not in routes, f"Duplicate route: {route}")
        routes.add(route)
        resource(root, route + "index.html")
        gallery = entry["gallery"]
        require(isinstance(gallery, list) and len(gallery) == 3, f"{slug}: expected three views")
        for name in gallery:
            resource(root, f"assets/{key(name)}.jpg")
        require(len(set(gallery)) == 3, f"{slug}: repeated gallery image")
        specs = entry["specs"]
        require(isinstance(specs, list) and len(specs) == 2, f"{slug}: expected two specs")
        alternate = ' data-ru="' + label(entry['title_ru']) + '"' if 'title_ru' in entry else ''
        ru, en, icon = MODES[kind]
        cards.append(tpl.substitute(route=route, title=label(entry["title"]), alternate=alternate,
                                    specs="<i></i>".join(map(label, specs)), gallery=",".join(gallery),
                                    cover=gallery[0], russian=ru, english=en, icon=icon))
    for folder in ("garage", "stories"):
        for p in (root / folder).glob("*/index.html"):
            route = p.parent.relative_to(root).as_posix() + "/"
            require(route in routes, f"Unlisted page: {route}")
    original = (root / "index.html").read_text(encoding="utf-8")
    require(original.count(START) == 1, "Expected one #cars section")
    prefix, rest = original.split(START)
    current, end, suffix = rest.partition(END)
    require(end and "<section" not in current, "Ambiguous #cars boundary")
    return original, prefix + START + "".join(cards) + END + suffix, len(cards)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Update only the homepage card markup")
    args = parser.parse_args()
    try:
        old, new, count = generate(ROOT)
        if new != old:
            require(args.write, "Stale index.html. Run python3 tools/catalog.py --write")
            (ROOT / "index.html").write_text(new, encoding="utf-8")
            print("Updated index.html")
        print(f"Verified {count} cards, page paths and gallery files.")
    except (OSError, ValueError, KeyError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
