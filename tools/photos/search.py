"""Contact sheets of openly licensed photo candidates (Wikimedia Commons)."""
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
def commons(q):
    p = dict(action="query", format="json", generator="search", gsrsearch=q + " filetype:bitmap", gsrnamespace=6, gsrlimit=16,
        prop="imageinfo", iiprop="url|size|mime|extmetadata", iiurlwidth=500)
    for k in range(9):                         # the search server is often busy: wait and ask again
        b = get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(p)); time.sleep(1)
        if b and b"too-busy" not in b: break
        time.sleep(4)
    pages = json.loads(b).get("query", {}).get("pages", {}) if b else {}
    print("  commons:", q, len(pages), "" if pages else (b or b"")[:200], flush=True)
    r = []
    for x in sorted((json.loads(b).get("query", {}).get("pages", {}) if b else {}).values(), key=lambda x: x["index"]):
        i = x["imageinfo"][0]; m = i["extmetadata"]; g = lambda k: re.sub("<[^>]+>", "", m.get(k, {}).get("value", "")).strip()
        if i["mime"] != "image/jpeg" or i["width"] < 1100 or i["width"] < i["height"] * 1.15: continue
        if not re.match(r"(CC0|Public domain|CC BY)", g("LicenseShortName")): continue
        if re.search(r"\b(1[5-8]\d\d|19[0-6]\d)\b", g("DateTimeOriginal") + " " + x["title"]): continue
        if re.search(r"nud[eio]|naked|topless|erotic|breast|sex|bikini|lingerie|body ?paint", x["title"] + " " + g("Categories") + " " + g("ImageDescription"), re.I): continue
        r.append(dict(src="commons", url=i["url"], thumb=i["thumburl"], page=i["descriptionurl"], title=x["title"][5:],
            by=g("Artist"), lic=g("LicenseShortName"), licurl=g("LicenseUrl"), w=i["width"], h=i["height"]))
    return r
def thumb(c):
    b = get(c["thumb"], 2)
    try: return Image.open(io.BytesIO(b)).convert("RGB")
    except Exception: return None
Q = json.loads(Path(sys.argv[1]).read_text()); font = ImageFont.load_default(20)
# each task has three photographs: ten candidates for each, two rows of the same sheet
for name, groups in Q.items():
    if (OUT / f"{name}.json").exists(): continue
    W, H, C = 240, 180, 10; picked = []
    sheet = Image.new("RGB", (W * C, H * len(groups)), "white"); d = ImageDraw.Draw(sheet)
    for g, qs in enumerate(groups):
        lists = [commons(q) for q in qs]; seen, cands = set(), []
        for row in range(16):
            for l in lists:
                if row < len(l) and l[row]["page"] not in seen: seen.add(l[row]["page"]); cands.append(l[row])
        with ThreadPoolExecutor(5) as ex: ims = list(ex.map(thumb, cands[:14]))
        for n, (c, im) in enumerate([(c, i) for c, i in zip(cands, ims) if i][:10]):
            k = g * 10 + n; im.thumbnail((W - 4, H - 4)); x, y = n * W, g * H
            sheet.paste(im, (x, y)); d.rectangle((x, y, x + 32, y + 24), fill="black"); d.text((x + 4, y), str(k), fill="white", font=font)
            picked.append(dict(c, n=k))
    sheet.save(OUT / f"{name}.jpg", quality=80)
    (OUT / f"{name}.json").write_text(json.dumps(picked, indent=1, ensure_ascii=False)); print(name, len(picked), flush=True)

