"""Pictures for A2 Key Listening Part 1 (three pictures for each question), 200 x 150, flat style with ink outlines.
Run: python3 icons.py <output folder>   (english/skills/img/listen)"""
import math, os, sys

INK = "#2b2622"
W, H = 200, 150


def svg(body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img"><title>{title}</title>'
            f'<rect width="{W}" height="{H}" fill="#fbf7ef"/><g stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>\n')


def R(x, y, w, h, f, rx=0, sw=2.5, s=INK):
    st = f' stroke="{s}" stroke-width="{sw}"' if s else ""
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{f}"{st}/>'


def C(x, y, r, f, sw=2.5, s=INK):
    st = f' stroke="{s}" stroke-width="{sw}"' if s else ""
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{f}"{st}/>'


def E(x, y, rx, ry, f, sw=2.5, s=INK):
    st = f' stroke="{s}" stroke-width="{sw}"' if s else ""
    return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{f}"{st}/>'


def P(d, f="none", sw=2.5, s=INK):
    st = f' stroke="{s}" stroke-width="{sw}"' if s else ""
    return f'<path d="{d}" fill="{f}"{st}/>'


def T(x, y, txt, size=30, f=INK, weight=700, anchor="middle", family="Inter, Arial, sans-serif"):
    return f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{f}" text-anchor="{anchor}">{txt}</text>'


# ---------- clocks and labels ----------
def clock(h, m):
    cx, cy, r = 100, 75, 56
    o = C(cx, cy, r + 6, "#c0392b") + C(cx, cy, r, "#fffdf8")
    for i in range(12):
        a = math.radians(i * 30)
        l = 9 if i % 3 == 0 else 5
        o += P(f"M{cx + (r - 3) * math.sin(a):.1f},{cy - (r - 3) * math.cos(a):.1f} L{cx + (r - 3 - l) * math.sin(a):.1f},{cy - (r - 3 - l) * math.cos(a):.1f}", sw=2.5 if i % 3 == 0 else 1.6)
    am = math.radians(m * 6); ah = math.radians((h % 12) * 30 + m * .5)
    o += P(f"M{cx},{cy} L{cx + 25 * math.sin(ah):.1f},{cy - 25 * math.cos(ah):.1f}", sw=5)
    o += P(f"M{cx},{cy} L{cx + 40 * math.sin(am):.1f},{cy - 40 * math.cos(am):.1f}", sw=3.2)
    return o + C(cx, cy, 4, INK, s=None)


def price(txt):
    o = P("M40,48 L132,48 L166,75 L132,102 L40,102 Z", f="#f3d27a") + C(142, 75, 6, "#fbf7ef")
    o += P("M148,75 q18,-6 26,-30", sw=2)
    return o + T(86, 87, txt, 30)


def calendar(day):
    o = R(42, 22, 116, 108, "#fffdf8", rx=10) + R(42, 22, 116, 30, "#c0392b", rx=10) + R(42, 40, 116, 12, "#c0392b", s=None)
    o += P("M42,52 L158,52") + R(66, 14, 8, 18, "#9a8f82", rx=3, sw=2) + R(126, 14, 8, 18, "#9a8f82", rx=3, sw=2)
    return o + T(100, 46, day.upper(), 15, "#fff", 700) + T(100, 108, day[:3], 36, INK, 700, family="Lora, Georgia, serif")


# ---------- transport ----------
def wheel(x, y, r=12):
    return C(x, y, r, "#3d3833") + C(x, y, r * .4, "#cfc6b6", sw=1.5)


def bus():
    o = R(28, 40, 146, 70, "#e3b93c", rx=10) + R(28, 92, 146, 8, "#c99a2e", s=None)
    for x in (38, 72, 106, 140):
        o += R(x, 50, 26, 22, "#cfe6f5", rx=3, sw=2)
    return o + R(150, 76, 16, 24, "#cfe6f5", rx=2, sw=2) + wheel(56, 112) + wheel(146, 112) + P("M20,124 H182", sw=2)


def bike():
    o = C(55, 96, 26, "none", sw=4) + C(145, 96, 26, "none", sw=4)
    o += P("M55,96 L84,56 L130,56 L145,96 M84,56 L100,96 L130,56 M100,96 L55,96", sw=4, s="#3a5f9e")
    o += P("M78,46 H94 M130,56 L126,40 H140", sw=4)
    return o + C(100, 96, 5, INK, s=None)


def car():
    o = P("M26,98 L30,74 Q34,66 46,64 L66,42 Q72,36 82,36 L126,36 Q136,36 142,44 L158,64 Q174,66 176,78 L176,98 Z", f="#c0392b")
    o += P("M74,62 L88,46 H108 V62 Z M116,62 V46 H130 Q136,46 140,52 L148,62 Z", f="#cfe6f5", sw=2)
    return o + wheel(62, 100, 14) + wheel(144, 100, 14) + P("M14,116 H186", sw=2)


def train():
    o = R(30, 32, 140, 76, "#3a5f9e", rx=14) + R(42, 44, 34, 24, "#cfe6f5", rx=3, sw=2) + R(84, 44, 34, 24, "#cfe6f5", rx=3, sw=2) + R(126, 44, 32, 24, "#cfe6f5", rx=3, sw=2)
    o += R(30, 84, 140, 6, "#f3d27a", s=None) + wheel(60, 112, 10) + wheel(140, 112, 10)
    return o + P("M10,124 H190 M20,130 H30 M50,130 H60 M80,130 H90 M110,130 H120 M140,130 H150 M170,130 H180", sw=2.5)


def plane():
    o = P("M30,80 Q40,68 70,68 L150,68 Q178,70 180,80 Q178,90 150,92 L70,92 Q40,92 30,80 Z", f="#f4efe4")
    o += P("M96,70 L76,30 H92 L126,70 Z M96,90 L76,128 H92 L126,90 Z", f="#3a5f9e") + P("M38,76 L24,52 H36 L56,72 Z", f="#3a5f9e")
    for x in (112, 126, 140, 154):
        o += C(x, 78, 3.5, "#cfe6f5", sw=1.5)
    return o


def boat():
    o = P("M20,96 H180 L162,122 H38 Z", f="#c0392b") + P("M100,96 V22") + P("M100,26 L150,90 H100 Z", f="#f4efe4") + P("M98,34 L58,90 H98 Z", f="#e3b93c")
    return o + P("M10,132 q15,-8 30,0 t30,0 t30,0 t30,0 t30,0 t30,0", s="#3a5f9e", sw=3)


# ---------- objects ----------
def cap():
    o = P("M50,92 Q50,40 100,40 Q150,40 150,92 Z", f="#3a5f9e") + P("M146,92 Q180,92 186,104 Q150,110 100,104 L52,100 Z", f="#2f4d80")
    return o + C(100, 40, 5, "#c0392b") + P("M100,44 V92 M76,50 Q70,70 72,92 M124,50 Q130,70 128,92", sw=1.6)


def book():
    o = P("M38,40 L100,50 L100,124 L38,114 Z", f="#4f8f5c") + P("M162,40 L100,50 L100,124 L162,114 Z", f="#5e9e6a")
    return o + P("M52,62 L88,68 M52,76 L88,82 M112,68 L148,62 M112,82 L148,76", sw=2, s="#f4efe4")


def watch():
    o = R(84, 16, 32, 36, "#7a6a5a", rx=6) + R(84, 98, 32, 36, "#7a6a5a", rx=6) + C(100, 75, 32, "#e3b93c") + C(100, 75, 25, "#fffdf8")
    return o + P("M100,75 V58 M100,75 L112,82", sw=3) + R(132, 70, 8, 10, "#c99a2e", rx=2, sw=2)


def sun():
    o = ""
    for a in range(0, 360, 45):
        r = math.radians(a)
        o += P(f"M{100 + 38 * math.sin(r):.1f},{75 - 38 * math.cos(r):.1f} L{100 + 54 * math.sin(r):.1f},{75 - 54 * math.cos(r):.1f}", s="#e3a92c", sw=5)
    return o + C(100, 75, 28, "#f6c945")


def cloud_shape(x, y, s, f):
    return (C(x - 26 * s, y + 6 * s, 18 * s, f) + C(x + 24 * s, y + 6 * s, 20 * s, f) + C(x, y - 8 * s, 26 * s, f)
            + R(x - 26 * s, y + 4 * s, 52 * s, 22 * s, f, s=None) + P(f"M{x - 43 * s:.1f},{y + 18 * s:.1f} Q{x:.1f},{y + 30 * s:.1f} {x + 43 * s:.1f},{y + 18 * s:.1f}"))


def rain():
    o = cloud_shape(100, 52, 1.2, "#9aa7b3")
    for i, x in enumerate((64, 86, 108, 130, 74, 96, 118, 140)):
        y = 98 if i < 4 else 118
        o += P(f"M{x},{y} l-6,14", s="#3a5f9e", sw=3)
    return o


def cloudy():
    return cloud_shape(118, 60, 1.0, "#cfd6dc") + cloud_shape(84, 86, 1.25, "#e7ebee")


def guitar():
    o = P("M118,40 L152,14", sw=8, s="#7a4f2a") + R(146, 6, 16, 16, "#5a3a22", rx=3, sw=2)
    o += P("M118,40 Q136,56 120,72 Q112,82 104,96 Q96,130 64,128 Q30,124 34,94 Q38,72 62,70 Q80,70 90,58 Q102,42 118,40 Z", f="#d98c3a")
    return o + C(86, 92, 10, "#5a3a22", sw=2) + P("M66,108 L134,26", sw=1.3, s="#f4efe4")


def painting():
    o = P("M60,134 L82,24 M140,134 L118,24 M100,24 V134", sw=4, s="#7a4f2a") + R(56, 30, 88, 64, "#fffdf8", rx=3)
    o += P("M62,88 L84,62 L98,76 L112,56 L138,88 Z", f="#4f8f5c", sw=2) + C(122, 46, 8, "#f6c945", sw=2)
    return o + P("M150,100 Q176,96 178,116 Q176,134 152,132 Q140,128 146,118 Q152,108 140,108 Q136,102 150,100 Z", f="#e8d5b0", sw=2) + C(158, 110, 3.5, "#c0392b", s=None) + C(166, 120, 3.5, "#3a5f9e", s=None) + C(156, 124, 3.5, "#f6c945", s=None)


def tennis():
    o = E(88, 58, 34, 42, "#fffdf8", sw=4) + P("M70,30 V88 M88,18 V100 M106,30 V88 M58,44 H118 M56,58 H120 M58,72 H118", sw=1.3, s="#9a8f82")
    o += E(88, 58, 34, 42, "none", sw=5, s="#c0392b") + P("M88,100 L96,136", sw=9, s="#3d3833")
    return o + C(146, 106, 15, "#d7e04a") + P("M134,98 Q146,106 136,118 M158,96 Q148,106 158,116", sw=2, s="#f4efe4")


def pizza():
    o = C(100, 76, 56, "#e9a23b") + C(100, 76, 46, "#d35d3a", sw=1.5)
    for x, y in ((80, 60), (116, 58), (100, 80), (78, 94), (122, 92), (100, 104)):
        o += C(x, y, 6, "#8c2f39", s=None)
    return o + P("M100,76 L100,20 M100,76 L148,104 M100,76 L52,104", sw=1.5)


def salad():
    o = ""
    for x, y, r, f in ((76, 72, 18, "#5e9e6a"), (100, 62, 20, "#4f8f5c"), (126, 72, 18, "#6fae78"), (90, 78, 12, "#c0392b"), (116, 80, 10, "#f6c945")):
        o += C(x, y, r, f, sw=2)
    return o + P("M36,82 H164 Q160,126 100,128 Q40,126 36,82 Z", f="#f4efe4")


def soup():
    o = P("M30,74 H170 Q166,126 100,128 Q34,126 30,74 Z", f="#f4efe4") + E(100, 74, 70, 10, "#e1913b")
    o += P("M76,58 q-8,-12 0,-24 q8,-12 0,-24 M100,58 q-8,-12 0,-24 q8,-12 0,-24 M124,58 q-8,-12 0,-24 q8,-12 0,-24", sw=2.5, s="#9a8f82")
    return o + P("M140,70 L176,44", sw=5, s="#9a8f82")


def umbrella():
    o = P("M28,72 Q100,-8 172,72 Q160,64 148,72 Q136,62 124,72 Q112,62 100,72 Q88,62 76,72 Q64,62 52,72 Q40,64 28,72 Z", f="#3a5f9e")
    return o + P("M100,30 V118 Q100,132 88,132 Q78,132 78,122", sw=4)


def sunglasses():
    o = P("M30,64 H170", sw=4) + P("M34,64 Q36,102 66,100 Q90,98 92,70 L92,64 Z", f="#2b2622") + P("M108,64 L108,70 Q110,98 134,100 Q164,102 166,64 Z", f="#2b2622")
    return o + P("M92,68 Q100,60 108,68", sw=3) + P("M48,72 l10,-6 M122,72 l10,-6", s="#6c7783", sw=3)


def camera():
    o = R(34, 48, 132, 78, "#3d3833", rx=10) + R(64, 34, 40, 18, "#3d3833", rx=4) + C(100, 88, 28, "#9aa7b3", sw=3) + C(100, 88, 16, "#2b2622", sw=2)
    return o + C(94, 82, 5, "#fffdf8", s=None) + R(138, 56, 18, 10, "#f3d27a", rx=2, sw=1.5)


def phone(x, y, rot=0):
    return f'<g transform="rotate({rot} {x} {y})">' + R(x - 11, y - 18, 22, 36, "#2b2622", rx=4, sw=2) + R(x - 8, y - 14, 16, 26, "#7fb0d8", rx=2, s=None) + '</g>'


def on_desk():
    o = P("M24,96 L176,96 L160,64 L40,64 Z", f="#d9ab7a") + R(20, 96, 160, 10, "#b88655", rx=2) + R(30, 106, 10, 34, "#8a6040") + R(160, 106, 10, 34, "#8a6040")
    o += R(48, 14, 64, 44, "#3d3833", rx=4) + R(74, 58, 12, 12, "#3d3833", s=None) + R(54, 20, 52, 32, "#cfe6f5", s=None) + R(64, 68, 32, 4, "#3d3833", rx=2, s=None)
    return o + P("M112,90 L150,90 L144,72 L116,72 Z", f="#2b2622", sw=2) + P("M117,87 L146,87 L141,75 L119,75 Z", f="#7fb0d8", s=None)


def on_sofa():
    o = R(22, 50, 156, 44, "#4f8f5c", rx=14) + R(14, 70, 30, 54, "#3f7a4c", rx=10) + R(156, 70, 30, 54, "#3f7a4c", rx=10) + R(38, 88, 124, 30, "#5e9e6a", rx=8)
    o += R(46, 124, 8, 12, "#5a3a22", s=None) + R(146, 124, 8, 12, "#5a3a22", s=None)
    return o + f'<g transform="rotate(80 104 98)">' + R(96, 86, 16, 24, "#2b2622", rx=3, sw=2) + R(99, 89, 10, 18, "#7fb0d8", s=None) + '</g>'


def in_car():
    o = R(0, 0, 200, 150, "#cfe6f5", s=None) + P("M0,90 H200 V150 H0 Z", f="#3d3833") + P("M20,90 Q24,40 70,30 H200", sw=6, s="#2b2622")
    o += C(150, 104, 34, "none", sw=8) + P("M150,104 L120,104 M150,104 L172,128", sw=6) + R(20, 104, 70, 26, "#5a5148", rx=6)
    return o + f'<g transform="rotate(-20 56 112)">' + R(46, 100, 22, 16, "#2b2622", rx=3, sw=2) + R(49, 103, 16, 10, "#7fb0d8", s=None) + '</g>'


def skateboard():
    o = P("M22,76 Q22,60 40,60 H160 Q178,60 178,76 Q178,88 160,88 H40 Q22,88 22,76 Z", f="#c0392b") + P("M40,70 H160", sw=1.5, s="#f4efe4")
    return o + R(52, 88, 20, 8, "#9a8f82", sw=2) + R(128, 88, 20, 8, "#9a8f82", sw=2) + C(56, 104, 9, "#f3d27a") + C(72, 104, 9, "#f3d27a") + C(128, 104, 9, "#f3d27a") + C(144, 104, 9, "#f3d27a")


def headphones():
    o = P("M50,94 Q50,26 100,26 Q150,26 150,94", sw=9, s="#3d3833")
    return o + R(34, 80, 30, 46, "#3a5f9e", rx=12) + R(136, 80, 30, 46, "#3a5f9e", rx=12) + R(46, 88, 10, 30, "#2f4d80", rx=4, s=None) + R(144, 88, 10, 30, "#2f4d80", rx=4, s=None)


def backpack():
    o = P("M76,34 Q76,16 100,16 Q124,16 124,34", sw=5) + R(54, 30, 92, 104, "#e3b93c", rx=22) + R(68, 82, 64, 40, "#c99a2e", rx=10)
    return o + P("M68,96 H132", sw=2) + C(100, 104, 3, INK, s=None) + P("M66,48 Q100,60 134,48", sw=2)


def football():
    o = C(100, 75, 52, "#fffdf8", sw=3)
    pent = lambda x, y, r: P("M" + " L".join(f"{x + r * math.sin(math.radians(a)):.1f},{y - r * math.cos(math.radians(a)):.1f}" for a in range(0, 360, 72)) + " Z", f=INK, sw=1)
    o += pent(100, 75, 15)
    for a in range(0, 360, 72):
        x, y = 100 + 40 * math.sin(math.radians(a + 36)), 75 - 40 * math.cos(math.radians(a + 36))
        o += pent(x, y, 11) + P(f"M{100 + 15 * math.sin(math.radians(a + 36)) * .85:.1f},{75 - 15 * math.cos(math.radians(a + 36)) * .85:.1f} L{x:.1f},{y:.1f}", sw=1.5)
    return o


def basketball():
    o = C(100, 75, 52, "#e07b2e", sw=3)
    return o + P("M48,75 H152 M100,23 V127 M64,38 Q88,75 64,112 M136,38 Q112,75 136,112", sw=2.5)


def swimming():
    o = P("M10,92 q15,-10 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 V150 H10 Z", f="#7fb0d8", sw=2.5)
    o += C(86, 78, 14, "#f1c9a5") + P("M72,74 Q86,58 100,74", f="#c0392b", sw=2) + R(76, 74, 22, 6, "#2b2622", rx=3, sw=1.5)
    o += P("M100,84 Q120,64 140,40", sw=8, s="#f1c9a5") + P("M100,84 Q120,64 140,40", sw=2, s=INK)
    return o + P("M20,116 q15,-8 30,0 t30,0 t30,0 t30,0 t30,0 t30,0", s="#fbf7ef", sw=3)


PICS = {
    # a2-l1-plans
    "clock-0715": (lambda: clock(7, 15), "A clock showing quarter past seven"),
    "clock-0745": (lambda: clock(7, 45), "A clock showing quarter to eight"),
    "clock-0815": (lambda: clock(8, 15), "A clock showing quarter past eight"),
    "bus": (bus, "A bus"), "bike": (bike, "A bike"), "car": (car, "A car"),
    "cap": (cap, "A cap"), "book": (book, "A book"), "watch": (watch, "A watch"),
    "sunny": (sun, "The sun: sunny weather"), "rainy": (rain, "A cloud and rain: rainy weather"), "cloudy": (cloudy, "Clouds: cloudy weather"),
    "price-450": (lambda: price("£4.50"), "A price tag: £4.50"), "price-540": (lambda: price("£5.40"), "A price tag: £5.40"), "price-14": (lambda: price("£14"), "A price tag: £14"),
    # a2-l1-home
    "day-fri": (lambda: calendar("Friday"), "A calendar page: Friday"), "day-sat": (lambda: calendar("Saturday"), "A calendar page: Saturday"), "day-sun": (lambda: calendar("Sunday"), "A calendar page: Sunday"),
    "painting": (painting, "A painting on an easel"), "tennis": (tennis, "A tennis racket and ball"), "guitar": (guitar, "A guitar"),
    "pizza": (pizza, "A pizza"), "salad": (salad, "A bowl of salad"), "soup": (soup, "A bowl of hot soup"),
    "camera": (camera, "A camera"), "umbrella": (umbrella, "An umbrella"), "sunglasses": (sunglasses, "Sunglasses"),
    "phone-desk": (on_desk, "A phone on a desk"), "phone-sofa": (on_sofa, "A phone on a sofa"), "phone-car": (in_car, "A phone on the seat of a car"),
    # a2-l1-travel
    "skateboard": (skateboard, "A skateboard"), "backpack": (backpack, "A backpack"), "headphones": (headphones, "Headphones"),
    "plane": (plane, "A plane"), "train": (train, "A train"), "boat": (boat, "A boat"),
    "basketball": (basketball, "A basketball"), "football": (football, "A football"), "swimming": (swimming, "Someone swimming"),
    "clock-0905": (lambda: clock(9, 5), "A clock showing five past nine"),
    "clock-0915": (lambda: clock(9, 15), "A clock showing quarter past nine"),
    "clock-0950": (lambda: clock(9, 50), "A clock showing ten to ten"),
    "price-30": (lambda: price("£30"), "A price tag: £30"), "price-35": (lambda: price("£35"), "A price tag: £35"), "price-53": (lambda: price("£53"), "A price tag: £53"),
}

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    for k, (fn, alt) in PICS.items():
        open(os.path.join(out, k + ".svg"), "w").write(svg(fn(), alt))
    print(len(PICS), "pictures")
