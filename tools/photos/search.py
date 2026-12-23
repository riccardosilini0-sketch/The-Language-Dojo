"""Contact sheets of openly licensed photo candidates (Openverse, Wikimedia Commons)."""
import io, json, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
UA = "LanguageDojoPhotoSearch/1.0 (https://github.com/riccardosilini0-sketch/The-Language-Dojo)"
OUT = Path("photo-candidates"); OUT.mkdir(exist_ok=True)
def get(url, tries=3):
    err = None
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=40) as r:
                return r.read()
        except Exception as e:
            err = e
            if getattr(e, "code", 0) in (401, 403, 404): break
            time.sleep(15 if getattr(e, "code", 0) == 429 else 3)
    print("  !", url[:110], err, flush=True)
def openverse(q):
    p = dict(q=q, license="cc0,pdm,by,by-sa", aspect_ratio="wide", size="large", page_size=20, mature="false")
    b = get("https://api.openverse.org/v1/images/?" + urllib.parse.urlencode(p)); time.sleep(3.5)
    return [dict(src=x["source"], url=x["url"], thumb=x["thumbnail"], page=x["foreign_landing_url"], title=x["title"],
        by=x.get("creator"), lic=f'{x["license"]} {x.get("license_version") or ""}'.strip(), licurl=x.get("license_url"),
        w=x.get("width"), h=x.get("height")) for x in (json.loads(b)["results"] if b else [])]
def commons(q):
    p = dict(action="query", format="json", generator="search", gsrsearch=q + " filetype:bitmap", gsrnamespace=6, gsrlimit=14,
        prop="imageinfo", iiprop="url|size|mime|extmetadata", iiurlwidth=500)
    b = get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)); time.sleep(1)
    r = []
    for x in sorted((json.loads(b).get("query", {}).get("pages", {}) if b else {}).values(), key=lambda x: x["index"]):
        i = x["imageinfo"][0]; m = i["extmetadata"]; g = lambda k: re.sub("<[^>]+>", "", m.get(k, {}).get("value", "")).strip()
        if i["mime"] != "image/jpeg" or i["width"] < 1100 or i["width"] < i["height"] * 1.15: continue
        if not re.match(r"(CC0|Public domain|CC BY)", g("LicenseShortName")): continue
        r.append(dict(src="commons", url=i["url"], thumb=i["thumburl"], page=i["descriptionurl"], title=x["title"][5:],
            by=g("Artist"), lic=g("LicenseShortName"), licurl=g("LicenseUrl"), w=i["width"], h=i["height"]))
    return r
def thumb(c):
    b = get(c["thumb"], 2)
    try: return Image.open(io.BytesIO(b)).convert("RGB")
    except Exception: return None
Q = json.loads(Path(sys.argv[1]).read_text()); font = ImageFont.load_default(20)
for name, qs in Q.items():
    lists = [openverse(q) for q in qs] + [commons(qs[0])]
    seen, cands = set(), []
    for row in range(20):                      # interleave the searches
        for l in lists:
            if row < len(l) and l[row]["page"] not in seen:
                seen.add(l[row]["page"]); cands.append(l[row])
    cands = cands[:30]
    with ThreadPoolExecutor(5) as ex: ims = list(ex.map(thumb, cands))
    pairs = [(c, i) for c, i in zip(cands, ims) if i]
    W, H, C = 300, 210, 5
    sheet = Image.new("RGB", (W * C, H * max(1, -(-len(pairs) // C))), "white"); d = ImageDraw.Draw(sheet)
    for n, (c, im) in enumerate(pairs):
        im.thumbnail((W - 4, H - 4)); x, y = n % C * W, n // C * H
        sheet.paste(im, (x, y)); d.rectangle((x, y, x + 32, y + 24), fill="black"); d.text((x + 4, y), str(n), fill="white", font=font)
    sheet.save(OUT / f"{name}.jpg", quality=80)
    (OUT / f"{name}.json").write_text(json.dumps([c for c, _ in pairs], indent=1, ensure_ascii=False))
    print(name, [len(l) for l in lists], len(pairs), flush=True)
