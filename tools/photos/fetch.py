"""Downloads the chosen photos (picks.json) at screen size."""
import json, re, time
from pathlib import Path
import importlib.util, sys
UA = "LanguageDojoPhotoSearch/1.0 (https://github.com/riccardosilini0-sketch/The-Language-Dojo)"
import urllib.request
out = Path("photo-picks"); out.mkdir(exist_ok=True)
for name, c in json.loads(Path("tools/photos/picks.json").read_text()).items():
    if (out / f"{name}.jpg").exists(): continue
    big = re.sub(r"/\d+px-", "/1920px-", c["thumb"]) if c["w"] > 1920 else c["url"]
    for u in (big, re.sub(r"/\d+px-", "/1280px-", c["thumb"]), c["url"]):
        try:
            b = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=60).read()
            (out / f"{name}.jpg").write_bytes(b); print(name, len(b), u, flush=True); break
        except Exception as e: print("  !", name, u, e, flush=True); time.sleep(5)
    time.sleep(1.5)
