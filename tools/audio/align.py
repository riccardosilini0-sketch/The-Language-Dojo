#!/usr/bin/env python3
"""Times of the words in the Listening recordings, for the transcript that follows the audio.

Runs after generate.py (.github/workflows/audio.yml). It needs no key and no online service:
  pip install pocketsphinx num2words   (the English acoustic model is inside the pocketsphinx package)

The script of every recording is known, so nothing is transcribed: each speech is found between the silences
that generate.py put in the track, then its words are placed on the audio (forced alignment).
Output: english/skills/audio/<recording>.json, next to the MP3 with the same name:
  {"dur": seconds, "p": [[line of the script, start of the speech, [start of each word], end of the speech], …]}
  - words are the words of the transcript as the page shows them (split at the spaces); times in hundredths of a second
  - an extract played twice has two entries for each line
Only recordings without a .json are done (--force: all of them); files of removed recordings are deleted.
"""
import json, os, re, subprocess, sys
from array import array
from concurrent.futures import ProcessPoolExecutor
from generate import JOBS, ROOT, NARRATOR, hd_pace

DIR = os.path.join(ROOT, "english/skills/audio")
SR, HOP = 16000, 160  # 10 ms steps
TRIM = 0.11           # silence generate.py leaves around every piece
CERTAIN = 1.8         # seconds
BRACES = re.compile(r"\{([^|}]+)\|([^}]+)\}")

# ---------- text ----------
# names and words that are not in the CMU dictionary: reported by --words, add them here when the automatic guess is poor
LEXICON = {
    "analysing": "AE N AH L AY Z IH NG", "anjali": "AA N JH AH L IY", "amandi": "AH M AA N D IY", "borrowdale": "B AA R OW D EY L",
    "civilisation": "S IH V AH L AY Z EY SH AH N", "cookery": "K UH K ER IY", "enrolment's": "EH N R OW L M AH N T S", "funnily": "F AH N AH L IY",
    "humidification": "HH Y UW M IH D IH F IH K EY SH AH N", "lindqvist": "L IH N D K V IH S T", "lofoten": "L OW F UH T AH N", "conte's": "K AA N T EY Z",
    "malhotra's": "M AH L HH OW T R AH Z", "maths": "M AE TH S", "octopuses": "AA K T AH P UH S IH Z", "okafor": "OW K AH F AO", "okoro": "OW K AO R OW",
    "osei": "OW S EY", "pe": "P IY IY", "samira": "S AH M IH R AH", "sindhi": "S IH N D IY", "wind'll": "W IH N D AH L", "yusuf": "Y UW S UH F", "zsofia": "ZH OW F IY AH",
}
LETTERS = [("tion", "SH AH N"), ("sion", "ZH AH N"), ("ough", "AO"), ("igh", "AY"), ("tch", "CH"), ("sch", "S K"), ("ch", "CH"), ("sh", "SH"), ("th", "TH"),
           ("ph", "F"), ("ck", "K"), ("ng", "NG"), ("qu", "K W"), ("wh", "W"), ("wr", "R"), ("kn", "N"), ("ee", "IY"), ("ea", "IY"), ("oo", "UW"), ("ou", "AW"),
           ("ow", "OW"), ("oa", "OW"), ("ai", "EY"), ("ay", "EY"), ("oi", "OY"), ("oy", "OY"), ("au", "AO"), ("aw", "AO"), ("er", "ER"), ("ir", "ER"), ("ur", "ER"),
           ("ar", "AA R"), ("or", "AO R"), ("a", "AE"), ("b", "B"), ("c", "K"), ("d", "D"), ("e", "EH"), ("f", "F"), ("g", "G"), ("h", "HH"), ("i", "IH"), ("j", "JH"),
           ("k", "K"), ("l", "L"), ("m", "M"), ("n", "N"), ("o", "AA"), ("p", "P"), ("q", "K"), ("r", "R"), ("s", "S"), ("t", "T"), ("u", "AH"), ("v", "V"), ("w", "W"),
           ("x", "K S"), ("y", "IY"), ("z", "Z")]


def number(n):
    from num2words import num2words
    m = re.fullmatch(r"(\d{4})(s?)", n)
    if m and 1100 <= int(m[1]) <= 2099 and not 2000 <= int(m[1]) <= 2009:
        out = num2words(int(m[1]), to="year")
        return re.sub(r"y$", "ies", out) if m[2] else out
    m = re.match(r"\d+", n)
    return num2words(int(m[0])) + (" " + n[m.end():] if n[m.end():] else "")


def subwords(token):
    """A word of the transcript → the words the voice says (none for a dash on its own)."""
    t = token.lower().replace("’", "'").replace("‘", "'")
    t = t.translate(str.maketrans("àâäçéèêëîïôöùûü", "aaaceeeeiioouuu"))
    t = re.sub(r"\d+s?", lambda m: " " + number(m[0]) + " ", t)
    return [w for w in (x.strip("'") for x in re.findall(r"[a-z']+", t)) if w]


def tokens(line):
    """[(words shown, words said)] in the order of the transcript. {lead|led}: shown "lead", said "led"."""
    said = {}
    def mark(m):
        said[len(said)] = m[2]; return m[1].replace(" ", "\u00a0") + chr(0xE000 + len(said) - 1)
    text = BRACES.sub(mark, re.sub(r"\s*\[pause [\d.]+\]\s*", " ", line)).strip()
    out = []
    for w in re.split(r"[ \t\n]+", text):
        m = re.search("[\ue000-\uf8ff]", w)
        if m:
            shown = w.replace(m[0], "").split("\u00a0"); out.append([len(shown), subwords(said[ord(m[0]) - 0xE000])])
        else: out.append([1, subwords(w)])
    return out


def guess(word):
    out, i = [], 0
    while i < len(word):
        for k, v in LETTERS:
            if word.startswith(k, i):
                if not (out and k == word[i - 1:i]): out += v.split()
                i += len(k); break
        else: i += 1
    if len(out) > 2 and word.endswith("e") and out[-1] == "EH": out.pop()
    return " ".join(out) or "AH"


def pronounce(dec, w):
    """Pronunciation of a word that is not in the dictionary: a known word plus an ending, British spelling, or a guess."""
    if w in LEXICON: return LEXICON[w]
    look = dec.lookup_word
    for a, b in (("our", "or"), ("ise", "ize"), ("isi", "izi"), ("yse", "yze"), ("tre", "ter"), ("ll", "l"), ("ogue", "og"), ("ence", "ense")):
        if a in w and look(w.replace(a, b)): return look(w.replace(a, b))
    for end, ph in (("'s", "Z"), ("s'", "Z"), ("s", "Z"), ("'ll", "L"), ("'d", "D"), ("'ve", "V"), ("'re", "R"), ("ed", "D"), ("d", "D"), ("ing", "IH NG"), ("ly", "L IY"), ("er", "ER"), ("ness", "N AH S")):
        if w.endswith(end):
            for stem in (w[:-len(end)], w[:-len(end)] + "e"):
                if len(stem) > 1 and look(stem): return look(stem) + " " + ph
    for i in range(3, len(w) - 2):  # compounds: "bookclub"
        if look(w[:i]) and look(w[i:]): return look(w[:i]) + " " + look(w[i:])
    return None


# ---------- audio ----------
def silences(pcm):
    """[(start, end)] of the silences of 0.15 s or more, in steps of 10 ms."""
    n = len(pcm) // HOP
    quiet = [max(map(abs, pcm[i * HOP:(i + 1) * HOP])) < 60 for i in range(n)]
    out, s = [], None
    for i, q in enumerate(quiet + [False]):
        if q and s is None: s = i
        elif not q and s is not None:
            if i - s >= 15: out.append((s, i))
            s = None
    return out, n


def speeches(job):
    """[[part, words said], seconds of silence, …]: as listening_pieces() in generate.py, with the number of the part."""
    _, gap, turn, before_narr = hd_pace(job)
    parts, out = job["parts"], []
    def sil(sec):
        if out and not isinstance(out[-1], list): out[-1] += sec
        elif out: out.append(sec)
    for i, (v, t) in enumerate(parts):
        for k, b in enumerate(re.split(r"\s*\[pause (\d+(?:\.\d+)?)\]\s*", t)):
            if k % 2: sil(float(b))
            elif b.strip(): out.append([i, [w for _, ws in tokens(b) for w in ws], len(re.findall(r"[.?!]\s+(?=[A-Z\"'‘“])", b))])
        if i + 1 < len(parts): sil((turn + (before_narr if parts[i + 1][0] == NARRATOR and v != NARRATOR else 0)) / 1000)
    while out and not isinstance(out[-1], list): out.pop()
    return out, gap / 1000


def split(job, sils, n):
    """Which silence of the track is the one between two speeches: the choice that best fits the known lengths of
    the silences and the number of words of the speeches (dynamic programming)."""
    seq, gap = speeches(job); say, sil = seq[0::2], seq[1::2]
    first = sils[0][1] if sils and sils[0][0] == 0 else 0
    last = sils[-1][0] if sils and sils[-1][1] >= n - 1 else n
    cand = [s for s in sils if s[0] > first and s[1] < last and s[1] - s[0] >= 40]
    est = [len(ws) / 2.75 + k * gap + 0.15 for _, ws, k in say]
    INF = 1e18
    def speech(k, a, b):
        d = (b - a) / 100
        if d <= 0: return INF
        r = d / est[k]
        return 6 * abs(r - 1) + (40 if r > 2.2 or r < 0.4 else 0)
    def quiet(k, c): return 12 * abs((c[1] - c[0]) / 100 - sil[k] - TRIM)
    best = {-1: (0, None)}; table = []
    for k in range(len(sil)):
        now = {}
        for j, c in enumerate(cand):
            q = quiet(k, c)
            if q > 40: continue
            opt = min(((v + speech(k, first if i < 0 else cand[i][1], c[0]) + q, i) for i, (v, _) in best.items() if i < j), default=None)
            if opt and opt[0] < INF: now[j] = opt
        if not now: raise ValueError(f"no silence fits after speech {k}")
        table.append(now); best = now
    end = min((v + speech(len(say) - 1, first if i < 0 else cand[i][1], last), i) for i, (v, _) in best.items())
    cuts, i = [], end[1]
    for k in range(len(sil) - 1, -1, -1): cuts.append(cand[i]); i = table[k][i][1]
    cuts.reverse()
    starts = [first] + [c[1] for c in cuts]; ends = [c[0] for c in cuts] + [last]
    return [(p, ws, a, b) for (p, ws, _), a, b in zip(say, starts, ends)]


_dec = None
def decoder():
    global _dec
    if _dec is None:
        from pocketsphinx import Decoder
        _dec = Decoder(samprate=SR, lm=None, beam=1e-80, pbeam=1e-80, wbeam=1e-60, bestpath=False, loglevel="FATAL")
    return _dec


def place(pcm, words, a, b):
    """[(start, end)] of every word between two points of the track (steps of 10 ms from the start of the track)."""
    dec = decoder()
    for w in set(words):
        if not dec.lookup_word(w): dec.add_word(w, pronounce(dec, w) or guess(w), True)
    lo, hi = max(0, a - 12), b + 12
    dec.set_align_text(" ".join(words))
    dec.start_utt(); dec.process_raw(array("h", pcm[lo * HOP:hi * HOP]).tobytes(), full_utt=True); dec.end_utt()
    if not dec.hyp(): return None
    segs = [(re.sub(r"\(\d+\)$", "", s.word), s.start_frame, s.end_frame) for s in dec.seg()]
    segs = [s for s in segs if not s[0].startswith(("<", "[", "+"))]
    if [s[0] for s in segs] != words: return None
    return [(min(max(lo + s[1], a), b), min(max(lo + s[2] + 1, a), b)) for s in segs]


def spread(words, a, b):
    """Only if a block can't be aligned: the words are spread over its time, in proportion to their length."""
    tot, at, out = sum(len(w) + 1 for w in words), 0, []
    for w in words:
        s = a + (b - a) * at // tot; at += len(w) + 1; out.append((s, a + (b - a) * at // tot))
    return out


def align(job, name):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", os.path.join(DIR, name), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    pcm = array("h", raw); sils, n = silences(pcm)
    found = split(job, sils, n)
    known = speeches(job)[0][1::2]
    # Between two sentences there can be a silence as long as the one between two speakers: only the silences longer
    # than CERTAIN are taken as they are. The speeches between two of them are aligned together, as one block.
    blocks = [[0]]
    for k, sec in enumerate(known):
        if sec > CERTAIN: blocks.append([])
        blocks[-1].append(k + 1)
    spans, failed = [None] * len(found), []
    for bl in blocks:
        words = [w for k in bl for w in found[k][1]]
        a, b = found[bl[0]][2], found[bl[-1]][3]
        got = place(pcm, words, a, b)
        if got is None: failed.append(" ".join(words[:8])); got = spread(words, a, b)
        for k in bl: spans[k], got = got[:len(found[k][1])], got[len(found[k][1]):]
    # a word can't start in a silence: it starts where the silence ends
    flat = [(k, i) for k, sp in enumerate(spans) for i in range(len(sp))]
    for q, (k, i) in enumerate(flat):
        at, end = spans[k][i]
        nxt = spans[flat[q + 1][0]][flat[q + 1][1]][0] if q + 1 < len(flat) else n
        hit = next((s for s in sils if s[1] - s[0] >= 20 and s[0] - 3 <= at < s[1] < nxt), None)
        if hit: spans[k][i] = (hit[1], max(end, hit[1]))
    # the first word of a speech put before the silence between the two speeches (a breath taken for a short word)
    fits = lambda s, sec: abs((s[1] - s[0]) / 100 - sec - TRIM) < 0.15
    for k, sec in enumerate(known):
        a, b = spans[k], spans[k + 1]
        if len(b) < 2 or not a or any(fits(s, sec) and a[-1][0] < s[1] <= b[0][0] + 5 for s in sils): continue
        hit = next((s for s in sils if fits(s, sec) and b[0][0] < s[1] <= b[1][0]), None)
        if hit: b[0] = (hit[1], b[1][0]); a[-1] = (a[-1][0], min(a[-1][1], hit[0]))
    # check: between the last word of a speech and the first of the next there must be a silence of the known length
    off = []
    for k, sec in enumerate(known):
        if not spans[k] or not spans[k + 1]: continue
        lo, hi = spans[k][-1][1], spans[k + 1][0][0]
        near = [s for s in sils if s[1] > lo - 30 and s[0] < hi + 30]
        s = min(near, key=lambda s: abs((s[1] - s[0]) / 100 - sec - TRIM), default=None)
        if s is None or abs((s[1] - s[0]) / 100 - sec - TRIM) > 0.3 or abs(s[1] - hi) > 40: off.append(k)
    times, begin, ends = {}, {}, {}
    for (part, *_), sp in zip(found, spans):
        if not sp: continue
        times.setdefault(part, []).extend(sp); begin.setdefault(part, sp[0][0]); ends[part] = sp[-1][1]
    out = []
    for part, line in enumerate(job["lines"]):
        if line < 0 or part not in begin: continue
        row, k, ws = [], 0, times[part]
        for shown, said in tokens(job["parts"][part][1]):
            row += [ws[k][0] if k < len(ws) else ends[part]] * shown; k += len(said)
        out.append([line, begin[part], row, ends[part]])
    json.dump({"dur": round(n / 100, 2), "p": out}, open(os.path.join(DIR, name[:-4] + ".json"), "w"), separators=(",", ":"))
    return job["key"], len(found), sum(len(w[1]) for w in found), len(blocks), off, failed, name


def run(x):
    try: return align(*x)
    except Exception as e: return x[0]["key"], 0, 0, 0, [], [repr(e)], x[1]


def main():
    src = open(os.path.join(ROOT, "english/skills/data/audio.js"), encoding="utf-8").read()
    amap = json.loads(src[src.index("{"):src.rindex("}") + 1])
    jobs = [(j, amap[j["key"]]) for j in JOBS if j["set"] == "skills" and j.get("lines") and j["key"] in amap]
    if "--words" in sys.argv:
        dec, miss = decoder(), {}
        for j, _ in jobs:
            for _, t in j["parts"]:
                for w in (w for _, ws in tokens(t) for w in ws):
                    if not dec.lookup_word(w): miss[w] = pronounce(dec, w) or "GUESS " + guess(w)
        for w in sorted(miss): print(f"{w}: {miss[w]}")
        return
    keep = {n[:-4] + ".json" for _, n in jobs}
    for f in os.listdir(DIR):
        if f.endswith(".json") and f not in keep: os.remove(os.path.join(DIR, f))
    todo = [x for x in jobs if "--force" in sys.argv or not os.path.exists(os.path.join(DIR, x[1][:-4] + ".json"))]
    with ProcessPoolExecutor(os.cpu_count()) as ex:
        for key, pieces, words, blocks, off, failed, name in ex.map(run, todo):
            print(f"{'WARNING ' if off or failed else ''}{key} ({name}): {words} words, {pieces} speeches in {blocks} blocks"
                  + (f"; silence not where expected after speeches {off}" if off else "") + (f"; NOT ALIGNED: {failed}" if failed else ""), flush=True)
    print(f"word times: {len(jobs)} recordings, {len(todo)} new")


if __name__ == "__main__":
    main()
