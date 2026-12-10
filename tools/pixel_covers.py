"""Turn book cover images into small pixel-art icons for the Math Atlas site.

Usage:
  python3 tools/pixel_covers.py fetch RAW_DIR      # download covers (Open Library) into RAW_DIR, outside the repo
  python3 tools/pixel_covers.py pixel RAW_DIR      # write site/covers/<id>.png and data/covers.csv
  python3 tools/pixel_covers.py check              # every shipped icon is W×H, framed, <= COLORS colours

Only the pixel icons are kept in the repository; the downloaded originals stay in RAW_DIR.
A book with no cover found keeps the site's procedural cover.

Icons share the procedural covers' grid (site/js/covers.js): 32×44 with a one-pixel frame in FRAME,
so a downloaded cover and a drawn one have the same size and pixel density everywhere on the site.
The original is cropped (not stretched) to the 30×42 inside of the frame. A listed cover whose
original is not in RAW_DIR (for example one the user supplied by hand) is rebuilt from the icon
already in site/covers, so running the tool never drops a cover.
"""
import csv, json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter, ImageStat

ROOT = Path(__file__).resolve().parent.parent
W, H = 32, 44
FRAME = (0x1a, 0x14, 0x0e)  # the procedural covers' outline
COLORS = 20  # including the frame
MIN_DETAIL = 6.5  # grey-level std-dev; plainer covers (bare cloth bindings) use the site's drawn cover instead
UA = {"User-Agent": "MathAtlas/0.1 (study map; cover thumbnails)"}


def isbns_for(book):
    found = re.findall(r"97[89]\d{10}", " ".join([book["source"], book["notes"], book["edition"]]))
    sel = ROOT / "data/staging/crossref-selection.txt"
    for line in sel.read_text(encoding="utf-8").splitlines():
        parts = line.split("|")
        if parts[0] == book["id"] and len(parts) > 5:
            found += [i for i in parts[5].split(",") if i]
    zb = ROOT / "data/staging/zb" / f"{book['id']}.json"
    if zb.exists():
        for rec in json.loads(zb.read_text(encoding="utf-8")):
            found += [i.replace("-", "") for i in rec.get("isbn", [])]
    seen = []
    for i in found:
        if i not in seen:
            seen.append(i)
    return seen


def get(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def fetch(raw):
    raw.mkdir(parents=True, exist_ok=True)
    books = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))["books"]
    log_path = raw / "fetch-log.json"
    log = json.loads(log_path.read_text()) if log_path.exists() else {}
    for b in books:
        if b["id"] in log and log[b["id"]].get("file"):
            continue
        entry, data = {"isbns": isbns_for(b)}, None
        for isbn in entry["isbns"]:
            url = f"https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg?default=false"
            try:
                data = get(url)
                if len(data) > 2000:
                    entry.update(method="isbn", isbn=isbn, url=url)
                    break
                data = None
            except Exception:
                data = None
            time.sleep(1.5)
        if "url" not in entry:
            author = re.split(r"[,;&]| and ", b["author"])[0].strip()
            q = urllib.parse.urlencode({"title": b["title"], "author": author, "limit": 5,
                                        "fields": "key,title,author_name,cover_i,first_publish_year"})
            try:
                docs = json.loads(get("https://openlibrary.org/search.json?" + q))["docs"]
                doc = next((d for d in docs if d.get("cover_i")), None)
                if doc:
                    url = f"https://covers.openlibrary.org/b/id/{doc['cover_i']}-L.jpg"
                    data = get(url)
                    entry.update(method="search", url=url, ol=doc["key"], ol_title=doc.get("title"))
            except Exception as e:
                entry["error"] = str(e)[:120]
            time.sleep(1.5)
        if "url" in entry and data:
            f = raw / f"{b['id']}.jpg"
            f.write_bytes(data)
            entry["file"] = f.name
        log[b["id"]] = entry
        log_path.write_text(json.dumps(log, ensure_ascii=False, indent=1))
        print(b["id"], entry.get("method", "none"), flush=True)


def crop_to(src, w, h):
    """Centre-crop src to the aspect ratio w:h. Tall covers lose a little more from the bottom,
    where a title band rarely sits."""
    sw, sh = src.size
    if sw * h > sh * w:  # too wide: trim the sides
        cw = round(sh * w / h)
        x = (sw - cw) // 2
        return src.crop((x, 0, x + cw, sh))
    ch = round(sw * h / w)
    y = (sh - ch) * 2 // 5
    return src.crop((0, y, sw, y + ch))


def framed(inner):
    """Put a W-2 × H-2 RGB image inside the one-pixel frame and limit the palette."""
    inner = inner.quantize(colors=COLORS - 1, method=Image.Quantize.MAXCOVERAGE, dither=Image.Dither.NONE).convert("RGB")
    icon = Image.new("RGB", (W, H), FRAME)
    icon.paste(inner, (1, 1))
    return icon


def pixelate(src):
    src = crop_to(src.convert("RGB"), W - 2, H - 2)
    # Thicken thin strokes (title letters, rules) so they survive the downscale.
    k = max(3, int(src.width / (W - 2) * 0.45) | 1)
    src = src.filter(ImageFilter.MinFilter(k))
    im = src.resize((W - 2, H - 2), Image.BOX)
    im = ImageEnhance.Color(im).enhance(1.35)
    im = ImageEnhance.Contrast(im).enhance(1.1)
    return framed(im)


def regrid(icon):
    """Rebuild an existing icon of another size (no original at hand) on the W×H grid. Deterministic:
    the same input always gives the same output."""
    icon = icon.convert("RGB")
    if icon.size == (W, H):
        return icon
    return framed(crop_to(icon, W - 2, H - 2).resize((W - 2, H - 2), Image.BOX))


def pixel(raw):
    out = ROOT / "site/covers"
    out.mkdir(parents=True, exist_ok=True)
    log = json.loads((raw / "fetch-log.json").read_text())
    overrides = {}
    ov_path = raw / "overrides.json"  # {"id": {"file": "...", "source": "..."}} for covers supplied by hand
    if ov_path.exists():
        overrides = json.loads(ov_path.read_text())
    listed = {}
    csv_path = ROOT / "data/covers.csv"
    if csv_path.exists():
        with open(csv_path, encoding="utf-8", newline="") as f:
            listed = {r["book_id"]: r for r in csv.DictReader(f)}
    rows = {}
    for bid, e in sorted(log.items()):
        e = {**e, **overrides.get(bid, {})}
        if not e.get("file"):
            continue
        icon = pixelate(Image.open(raw / e["file"]))
        target = out / f"{bid}.png"
        if ImageStat.Stat(icon.convert("L")).stddev[0] < MIN_DETAIL and e.get("method") != "manual" and bid not in listed:
            target.unlink(missing_ok=True)
            continue
        icon.save(target, optimize=True)
        rows[bid] = {"book_id": bid, "method": e.get("method", "manual"), "isbn": e.get("isbn", ""),
                     "openlibrary": e.get("ol", ""), "source": e.get("source") or e.get("url", ""),
                     "checked": listed.get(bid, {}).get("checked", "")}
    for bid, row in listed.items():
        target = out / f"{bid}.png"
        if bid in rows or not target.exists():
            continue
        regrid(Image.open(target)).save(target, optimize=True)
        rows[bid] = row
        print(f"{bid}: original not in {raw}, rebuilt from the shipped icon")
    with open(csv_path, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["book_id", "method", "isbn", "openlibrary", "source", "checked"])
        w.writeheader()
        w.writerows(rows[k] for k in sorted(rows))
    print(f"{len(rows)} pixel covers")


def check(_=None):
    """Fail if a shipped icon is off the grid, unframed, has too many colours or is not listed."""
    with open(ROOT / "data/covers.csv", encoding="utf-8", newline="") as f:
        listed = {r["book_id"] for r in csv.DictReader(f)}
    files = {p.stem: p for p in (ROOT / "site/covers").glob("*.png")}
    bad = [f"not in data/covers.csv: {k}" for k in sorted(set(files) - listed)]
    bad += [f"listed but missing: {k}" for k in sorted(listed - set(files))]
    for k, p in sorted(files.items()):
        im = Image.open(p).convert("RGB")
        colors = len(im.getcolors(W * H) or [])
        edge = [im.getpixel((x, y)) for x in range(W) for y in (0, H - 1)] + [im.getpixel((x, y)) for y in range(H) for x in (0, W - 1)]
        if im.size != (W, H):
            bad.append(f"{k}: {im.size[0]}x{im.size[1]}, expected {W}x{H}")
        elif not 1 < colors <= COLORS:
            bad.append(f"{k}: {colors} colours")
        elif any(c != FRAME for c in edge):
            bad.append(f"{k}: frame missing")
    if bad:
        sys.exit("\n".join(bad))
    print(f"{len(files)} covers: {W}x{H}, framed, <= {COLORS} colours")


if __name__ == "__main__":
    cmd = sys.argv[1]
    {"fetch": fetch, "pixel": pixel, "check": check}[cmd](Path(sys.argv[2]) if len(sys.argv) > 2 else None)
