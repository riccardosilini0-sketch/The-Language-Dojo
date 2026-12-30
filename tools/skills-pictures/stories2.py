"""Picture stories for the A2 Key mock examinations 4-10 (Reading and Writing Part 7).
Same style and helpers as gen.py: the same characters appear in all three pictures of a story.
Run: python3 stories2.py <output folder>"""
import math, os, sys
from gen import (INK, SKIN, W, H, svg, rect, circle, ellipse, path, limb, polar, person, tree, cloud, rain, window)

GRASS, SKY, SAND, SEA = "#8fc07f", "#cfe6f5", "#ecd9a8", "#6fa8c9"


def sun(x, y, r=20):
    rays = "".join(path(f"M{x + (r + 8) * math.sin(math.radians(a)):.1f},{y - (r + 8) * math.cos(math.radians(a)):.1f} l{8 * math.sin(math.radians(a)):.1f},{-8 * math.cos(math.radians(a)):.1f}", stroke="#e3a92c", sw=3) for a in range(0, 360, 45))
    return circle(x, y, r, "#f6c945") + rays


# ---------- props ----------
def kite(x, y, s=1, c="#c0392b"):
    return (path(f"M{x:.1f},{y - 22 * s:.1f} L{x + 16 * s:.1f},{y:.1f} L{x:.1f},{y + 30 * s:.1f} L{x - 16 * s:.1f},{y:.1f} Z", fill=c)
            + path(f"M{x:.1f},{y - 22 * s:.1f} V{y + 30 * s:.1f} M{x - 16 * s:.1f},{y:.1f} H{x + 16 * s:.1f}", sw=1.5)
            + path(f"M{x:.1f},{y + 30 * s:.1f} q-8,10 0,18 q8,8 0,16", sw=1.8))


def lighthouse(x, y):
    return (path(f"M{x - 9},{y} L{x - 6},{y - 46} L{x + 6},{y - 46} L{x + 9},{y} Z", fill="#f4efe4", sw=2)
            + rect(x - 7.5, y - 30, 15, 8, "#c0392b", stroke=None) + rect(x - 7, y - 56, 14, 10, "#e3b93c", sw=2) + path(f"M{x - 9},{y - 56} L{x},{y - 64} L{x + 9},{y - 56} Z", fill="#c0392b", sw=2))


def flats(x, y, w, h, c):
    o = rect(x, y - h, w, h, c)
    for r in range(int((h - 16) // 26)):
        for k in range(int((w - 10) // 22)):
            o += rect(x + 8 + k * 22, y - h + 10 + r * 26, 12, 14, "#cfe6f5", sw=1.8)
    return o


def cone(hs, side=1):
    hx, hy = hs[side]
    return path(f"M{hx - 7:.1f},{hy - 6:.1f} L{hx + 7:.1f},{hy - 6:.1f} L{hx:.1f},{hy + 12:.1f} Z", fill="#d9a35c", sw=2) + circle(hx, hy - 11, 8, "#f2b6c6", sw=2)


def bus(x, y, w=220, c="#4f8f5c"):
    o = rect(x, y - 120, w, 112, c, rx=10) + path(f"M{x},{y - 64} H{x + w}", sw=2)
    for k in range(4):
        o += rect(x + 12 + k * 50, y - 110, 38, 30, "#cfe6f5", rx=3, sw=2) + rect(x + 12 + k * 50, y - 56, 38, 28, "#cfe6f5", rx=3, sw=2)
    o += circle(x + 44, y - 6, 16, "#3d3833") + circle(x + w - 44, y - 6, 16, "#3d3833") + circle(x + 44, y - 6, 6, "#9a8f82", sw=2) + circle(x + w - 44, y - 6, 6, "#9a8f82", sw=2)
    o += rect(x + w - 62, y - 118, 52, 14, "#f4efe4", rx=3, sw=1.8)
    return o


def cow(x, y, s=1):
    c = "#f4efe4"
    o = limb(x - 22 * s, y, x - 22 * s, y + 24 * s, c, 6) + limb(x + 20 * s, y, x + 20 * s, y + 24 * s, c, 6)
    o += ellipse(x, y - 6 * s, 34 * s, 18 * s, c) + ellipse(x - 8 * s, y - 10 * s, 9 * s, 6 * s, "#3d3833", stroke=None) + ellipse(x + 14 * s, y - 2 * s, 7 * s, 5 * s, "#3d3833", stroke=None)
    o += ellipse(x - 38 * s, y - 14 * s, 13 * s, 11 * s, c) + ellipse(x - 46 * s, y - 9 * s, 7 * s, 5 * s, "#e8a3a3", sw=1.5)
    o += path(f"M{x - 42 * s:.1f},{y - 24 * s:.1f} l-4,-6 M{x - 32 * s:.1f},{y - 24 * s:.1f} l4,-6", sw=2) + circle(x - 41 * s, y - 16 * s, 1.8, INK, stroke=None)
    return o


def tractor(x, y, c="#4f8f5c"):
    o = rect(x - 70, y - 62, 92, 34, c, rx=6) + rect(x - 30, y - 104, 50, 44, c, rx=4) + rect(x - 24, y - 98, 38, 26, "#cfe6f5", sw=2)
    o += rect(x - 64, y - 82, 8, 22, "#3d3833")
    o += circle(x + 2, y - 28, 30, "#3d3833") + circle(x + 2, y - 28, 12, "#e3b93c", sw=2) + circle(x - 56, y - 16, 16, "#3d3833") + circle(x - 56, y - 16, 6, "#e3b93c", sw=2)
    return o


def house(x, y, w, h, wall, shutters=None, door_open=False, roof="#8c2f39"):
    o = rect(x, y - h, w, h, wall) + path(f"M{x - 8},{y - h} L{x + w / 2},{y - h - 34} L{x + w + 8},{y - h} Z", fill=roof)
    for wx in (x + 18, x + w - 52):
        o += window(wx, y - h + 22, 34, 34)
        if shutters:
            o += rect(wx - 12, y - h + 20, 10, 38, shutters, sw=2) + rect(wx + 36, y - h + 20, 10, 38, shutters, sw=2)
    dx = x + w / 2 - 18
    o += rect(dx, y - 62, 36, 62, "#3d3833" if door_open else "#5a4636")
    if door_open:
        o += path(f"M{dx + 36},{y - 62} L{dx + 52},{y - 56} L{dx + 52},{y + 4} L{dx + 36},{y}", fill="#5a4636")
    else:
        o += circle(dx + 29, y - 30, 2.5, "#e3b93c", stroke=None)
    return o


def ball(x, y, r=10):
    return circle(x, y, r, "#f4efe4") + path(f"M{x - r * .4:.1f},{y - r * .3:.1f} l{r * .4:.1f},-{r * .3:.1f} l{r * .4:.1f},{r * .3:.1f} l-{r * .15:.1f},{r * .45:.1f} h-{r * .5:.1f} Z", fill=INK, sw=1)


def boat(x, y, w=170):
    return path(f"M{x - w / 2:.1f},{y - 26:.1f} L{x + w / 2:.1f},{y - 26:.1f} L{x + w / 2 - 22:.1f},{y:.1f} L{x - w / 2 + 22:.1f},{y:.1f} Z", fill="#a0603c") + path(f"M{x - w / 2 + 8:.1f},{y - 16:.1f} H{x + w / 2 - 8:.1f}", stroke="#f4efe4", sw=3)


def water_lines(x0, x1, y0, y1, n=6):
    return "".join(path(f"M{x0 + (x1 - x0) * ((i * .37) % 1):.1f},{y0 + (y1 - y0) * i / n:.1f} q8,-4 16,0 q8,4 16,0", stroke="#f4efe4", sw=2) for i in range(n))


def bicycle(x, y, mud=True):
    c = "#6b5a46" if mud else "#3a5f9e"
    o = circle(x - 40, y - 24, 24, "none", sw=4) + circle(x + 40, y - 24, 24, "none", sw=4)
    o += path(f"M{x - 40},{y - 24} L{x - 10},{y - 56} L{x + 26},{y - 56} L{x + 40},{y - 24} M{x - 10},{y - 56} L{x},{y - 24} L{x - 40},{y - 24} M{x},{y - 24} L{x + 26},{y - 56}", stroke=c, sw=5)
    o += path(f"M{x - 18},{y - 60} h18 M{x + 22},{y - 70} l6,14 M{x + 16},{y - 72} h16", sw=4)
    if mud:
        for (mx, my, r) in ((x - 50, y - 10, 8), (x + 30, y - 6, 9), (x - 4, y - 40, 7), (x + 48, y - 36, 6)):
            o += ellipse(mx, my, r, r * .6, "#7a5a3a", stroke=None)
        o += ellipse(x, y + 2, 76, 6, "#7a5a3a", stroke=None)
    return o


def biscuits(x, y):
    o = ellipse(x, y, 40, 10, "#f4efe4", sw=2)
    for (bx, by) in ((x - 18, y - 6), (x, y - 9), (x + 18, y - 6), (x - 9, y - 16), (x + 9, y - 16)):
        o += circle(bx, by, 9, "#7a4f2a", sw=2) + circle(bx - 2, by - 2, 1.6, "#3d2a1c", stroke=None) + circle(bx + 3, by + 2, 1.6, "#3d2a1c", stroke=None)
    return o


def wallet(x, y, s=1):
    return rect(x - 22 * s, y - 12 * s, 44 * s, 24 * s, "#2f2f33", rx=4 * s) + path(f"M{x - 22 * s:.1f},{y - 2 * s:.1f} H{x + 22 * s:.1f}", stroke="#5a5a62", sw=2) + rect(x - 14 * s, y - 18 * s, 22 * s, 8 * s, "#7fb07a", sw=1.5)


def guitar(hs, flip=False):
    hx, hy = hs[0]
    d = -1 if flip else 1
    return (ellipse(hx + 6 * d, hy + 4, 18, 14, "#c9822e") + circle(hx + 6 * d, hy + 4, 4, INK, stroke=None)
            + path(f"M{hx + 18 * d:.1f},{hy - 2:.1f} L{hx + 58 * d:.1f},{hy - 26:.1f}", stroke="#7a4f2a", sw=6) + rect(hx + 54 * d - 5, hy - 34, 10, 10, "#7a4f2a", sw=1.5))


def snowman(x, y, nose=True):
    o = circle(x, y - 32, 34, "#ffffff") + circle(x, y - 88, 24, "#ffffff")
    o += circle(x - 8, y - 92, 2.6, INK, stroke=None) + circle(x + 8, y - 92, 2.6, INK, stroke=None) + path(f"M{x - 8},{y - 80} q8,6 16,0", sw=2)
    if nose:
        o += path(f"M{x},{y - 87} L{x - 24},{y - 83} L{x},{y - 81} Z", fill="#e67e22", sw=1.8)
    o += rect(x - 26, y - 112, 52, 6, "#bfc5cc", sw=2) + rect(x - 16, y - 138, 32, 28, "#bfc5cc", sw=2) + path(f"M{x + 12},{y - 132} q16,-18 20,-30 q-4,18 -14,32", fill="#e67e22", sw=1.8)
    o += circle(x, y - 46, 3, INK, stroke=None) + circle(x, y - 30, 3, INK, stroke=None)
    o += path(f"M{x - 30},{y - 60} l-26,-18 M{x + 30},{y - 60} l26,-18", stroke="#7a4f2a", sw=3)
    return o


def prints(x0, y0, x1, y1, n=7):
    o = ""
    for i in range(n):
        t = i / (n - 1)
        x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + (6 if i % 2 else -6)
        o += ellipse(x, y, 4, 2.6, "#9fb3c4", stroke=None) + ellipse(x + 6, y - 4, 2, 1.6, "#9fb3c4", stroke=None)
    return o


def rabbit(x, y, eating=True):
    c = "#a7764e"
    o = ellipse(x + 8, y - 16, 22, 16, c) + circle(x + 30, y - 18, 7, "#f4efe4", sw=2)
    o += circle(x - 12, y - 28, 12, c) + path(f"M{x - 16},{y - 38} q-6,-26 2,-30 q6,10 4,30 Z", fill=c, sw=2) + path(f"M{x - 8},{y - 38} q2,-26 10,-26 q2,12 -4,28 Z", fill=c, sw=2)
    o += circle(x - 17, y - 30, 2, INK, stroke=None) + ellipse(x + 2, y - 2, 12, 4, c, sw=2)
    if eating:
        o += path(f"M{x - 22},{y - 24} L{x - 50},{y - 14} L{x - 24},{y - 18} Z", fill="#e67e22", sw=1.8) + path(f"M{x - 50},{y - 14} l-8,-6 M{x - 50},{y - 14} l-9,2", stroke="#4f8f5c", sw=2.5)
    return o


def snow_flakes(n=30, seed=5):
    o, k = "", seed
    for i in range(n):
        k = (k * 41 + 17) % 97
        o += circle(10 + 340 * ((i * .618) % 1), 10 + 150 * (k / 97), 2.2, "#ffffff", stroke=None)
    return o


def basket(x, y):
    return rect(x - 18, y - 22, 36, 22, "#c99a6b", rx=4) + path(f"M{x - 14},{y - 22} Q{x},{y - 40} {x + 14},{y - 22}", sw=3)


def sandwich(hs, side=1):
    hx, hy = hs[side]
    return path(f"M{hx - 10:.1f},{hy - 2:.1f} L{hx + 10:.1f},{hy - 2:.1f} L{hx:.1f},{hy - 16:.1f} Z", fill="#f2d38c", sw=2)


def blanket_over(x, y, w):
    return path(f"M{x - w / 2:.1f},{y + 14:.1f} Q{x:.1f},{y - 16:.1f} {x + w / 2:.1f},{y + 10:.1f} L{x + w / 2 - 4:.1f},{y + 30:.1f} Q{x:.1f},{y + 6:.1f} {x - w / 2 + 4:.1f},{y + 34:.1f} Z", fill="#d9534f")


def shelter(x, y, w=170):
    return (rect(x, y - 120, w, 12, "#8a6040") + rect(x + 6, y - 108, 8, 108, "#8a6040") + rect(x + w - 14, y - 108, 8, 108, "#8a6040")
            + rect(x + 14, y - 108, w - 28, 70, "#b9d3df", sw=2) + rect(x + 20, y - 44, w - 40, 8, "#a0603c") + rect(x + w - 40, y - 150, 6, 30, "#5a4636") + circle(x + w - 37, y - 158, 12, "#e3b93c", sw=2))


# ---------- people of each story ----------
ANNA = dict(shirt="#d9534f", legs_c="#2f3e57", hair_style="ponytail", hair_c="#7a4f2a")
GRANDAD = dict(shirt="#3a5f9e", legs_c="#5a4636", hair_style="bald", hair_c="#9a8f82", skin=SKIN[0])
LEO = dict(shirt="#f4efe4", legs_c="#2f3e57", hair_style="short", hair_c="#2b2622", skin=SKIN[1], jacket="#3a5f9e")
FARMER = dict(shirt="#8c2f39", legs_c="#5a4636", hair_style="short", hair_c="#7a6a5a")
KATE = dict(shirt="#e3b93c", legs_c="#2f3e57", hair_style="long", hair_c="#c9822e")
DAD = dict(shirt="#4f8f5c", legs_c="#3d3833", hair_style="short", hair_c="#4a3324")
PAUL = dict(shirt="#c0392b", legs_c="#2f3e57", hair_style="short", hair_c="#c9822e")
BOY2 = dict(shirt="#3a5f9e", legs_c="#3d3833", hair_style="curly", hair_c="#2b2622", skin=SKIN[2])
OLDLADY = dict(shirt="#8e6fa8", legs_c="#5a4636", hair_style="bun", hair_c="#c8c2ba")
MIA = dict(shirt="#4f8f5c", legs_c="#2f3e57", hair_style="curly", hair_c="#2b2622", skin=SKIN[1])
SINGER = dict(shirt="#2f2f33", legs_c="#2f3e57", hair_style="short", hair_c="#c9822e", jacket="#8c2f39")
FRIEND = dict(shirt="#f4efe4", legs_c="#2f3e57", hair_style="bald", hair_c="#4a3324", skin=SKIN[2])
EMMA = dict(shirt="#3a5f9e", legs_c="#2f3e57", hair_style="long", hair_c="#7a4f2a")
SISTER = dict(shirt="#e3b93c", legs_c="#3d3833", hair_style="bun", hair_c="#2b2622", skin=SKIN[1])
KID1 = dict(shirt="#d9534f", legs_c="#2f3e57", hair_style="short", hair_c="#7a4f2a")
KID2 = dict(shirt="#4f8f5c", legs_c="#2f3e57", hair_style="ponytail", hair_c="#2b2622", skin=SKIN[1])
OLDMAN = dict(shirt="#7a6a5a", legs_c="#3d3833", hair_style="bald", hair_c="#c8c2ba", jacket="#5a4636")
BEN = dict(shirt="#f4efe4", legs_c="#2f3e57", hair_style="short", hair_c="#c9822e", jacket="#3a5f9e")
LUCY = dict(shirt="#f4efe4", legs_c="#2f3e57", hair_style="ponytail", hair_c="#7a4f2a", jacket="#c0392b")


def P(x, fy, h, who, **kw):
    a = dict(who); a.update(kw)
    return person(x, fy, h, a.pop("shirt"), a.pop("legs_c"), **a)


# ---------- 4 · the kite ----------
def beach_bg(cloudy=True):
    o = rect(0, 0, W, H, SKY if not cloudy else "#dde6ee", stroke=None) + rect(0, 120, W, 50, SEA, stroke=None) + water_lines(10, 340, 130, 160, 5)
    o += rect(0, 168, W, 102, SAND, stroke=None) + lighthouse(320, 140)
    return o


def kite1():
    o = beach_bg() + cloud(70, 40, .9, "#f4efe4") + cloud(200, 30, 1.1, "#f4efe4")
    o += kite(250, 52, 1.2) + path("M250,90 Q200,150 150,170", sw=1.5)
    o += P(140, 250, 120, ANNA, arms=(200, 40), mood="laugh")
    o += P(80, 252, 150, GRANDAD, arms=(200, 160))
    return o


def kite2():
    o = rect(0, 0, W, H, "#dde6ee", stroke=None) + rect(0, 220, W, 50, "#b8b0a3", stroke=None)
    o += flats(10, 220, 96, 170, "#c9b99c") + flats(256, 220, 96, 150, "#b9a88a")
    o += rect(170, 150, 18, 70, "#8a6040") + circle(150, 120, 36, "#4f8f5c") + circle(206, 118, 36, "#4f8f5c") + circle(178, 82, 40, "#5e9e6a")
    o += kite(196, 76, 1) + path("M196,106 q-10,30 6,60", sw=1.5)
    o += P(120, 258, 106, ANNA, arms=(200, 160), mood="sad")
    o += P(250, 258, 140, GRANDAD, arms=(200, 20), mood="sad")
    return o


def kite3():
    o = beach_bg(cloudy=False) + sun(300, 40)
    o += P(150, 252, 116, ANNA, arms=(200, 30), mood="laugh", hold=lambda hs: cone(hs, 1))
    o += P(230, 254, 150, GRANDAD, arms=(220, 160), mood="laugh")
    return o


# ---------- 5 · the wrong bus ----------
def bus1():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 214, W, 56, "#b8b0a3", stroke=None)
    o += rect(0, 40, W, 12, "#8a6040", stroke=None) + rect(20, 52, 8, 162, "#8a6040") + rect(332, 52, 8, 162, "#8a6040")
    o += bus(120, 222, 220)
    o += P(70, 256, 120, LEO, arms=(60, 330), legs="run", mood="surprised", hold=lambda hs: "")
    o += rect(34, 180, 20, 24, "#e3b93c", rx=3)  # school bag
    return o


def bus2():
    o = rect(0, 0, W, H, "#4f8f5c", stroke=None)
    o += rect(24, 24, 312, 150, SKY, rx=8) + rect(24, 110, 312, 64, GRASS, stroke=None) + rect(24, 24, 312, 150, "none", rx=8, sw=3)
    o += path("M24,110 Q120,96 200,108 T336,104", stroke="#6f9a66", sw=2) + cow(110, 138, .8) + cow(250, 144, .9) + tree(300, 112)
    o += rect(0, 186, W, 84, "#3d5d46", stroke=None) + rect(40, 196, 120, 74, "#2f3e57", rx=8)  # seat
    o += P(110, 300, 150, LEO, mood="surprised", arms=(150, 30), lower=False)
    return o


def bus3():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 214, W, 56, "#b8b0a3", stroke=None)
    o += house(10, 214, 110, 96, "#e6c9a2") + house(240, 214, 110, 90, "#d9c3a5", roof="#7a4f2a")
    o += tractor(200, 240)
    o += P(186, 186, 74, FARMER, arms=(150, 150), lower=False, mood="laugh")
    o += P(142, 232, 86, LEO, arms=(20, 160), lower=False, mood="laugh")
    return o


# ---------- 6 · a surprise in the lake ----------
def lake_bg():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 110, W, 160, SEA, stroke=None) + water_lines(10, 340, 160, 250, 6)
    o += ellipse(270, 112, 90, 16, "#8fc07f") + tree(250, 112) + tree(300, 110)
    return o


def lake1():
    o = lake_bg() + sun(60, 40)
    o += boat(170, 230, 190)
    rod = lambda hs: path(f"M{hs[1][0]:.1f},{hs[1][1]:.1f} L{hs[1][0] + 60:.1f},{hs[1][1] - 70:.1f}", stroke="#7a4f2a", sw=3) + path(f"M{hs[1][0] + 60:.1f},{hs[1][1] - 70:.1f} V{hs[1][1] + 20:.1f}", sw=1.2)
    o += P(130, 248, 110, KATE, arms=(200, 160), lower=False)
    o += P(206, 246, 136, DAD, arms=(200, 60), lower=False, hold=rod)
    return o


def lake2():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 110, 170, 160, SEA, stroke=None) + water_lines(10, 150, 150, 250, 5)
    o += rect(170, 110, 190, 160, "#b5a27a", stroke=None) + path("M170,110 Q190,190 160,270", fill="#b5a27a", stroke=None)
    o += path("M40,200 Q90,170 150,210 Q100,250 40,230 Z", fill="none", stroke="#5a4636", sw=2) + path("M50,205 L140,225 M60,195 L120,240 M90,185 L80,245", stroke="#5a4636", sw=1.5)
    o += path("M140,212 L330,170", stroke="#c99a6b", sw=4)  # rope
    for i, (who, x) in enumerate(((KATE, 190), (DAD, 230), (BOY2, 270), (PAUL, 312))):
        o += P(x, 250 - i * 6, 112 if who in (KATE, BOY2, PAUL) else 132, who, arms=(240, 250), mood="surprised")
    return o


def lake3():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 150, W, 120, "#b5a27a", stroke=None) + sun(310, 36)
    o += bicycle(190, 236)
    o += P(70, 250, 112, KATE, arms=(30, 160), mood="laugh")
    o += P(310, 252, 140, DAD, arms=(200, 330), mood="laugh")
    return o


# ---------- 7 · the broken window ----------
def square_bg():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 200, W, 70, "#c8b89a", stroke=None)
    for x in range(0, W, 30):
        o += path(f"M{x},200 V270", stroke="#b3a383", sw=1.5)
    o += house(10, 200, 140, 120, "#e6c9a2") + house(200, 200, 150, 130, "#d4b48c", roof="#7a4f2a")
    return o


def win1():
    o = square_bg()
    o += P(90, 256, 116, BOY2, arms=(60, 300), mood="laugh")
    o += P(200, 258, 120, PAUL, arms=(240, 120), legs="run", mood="laugh") + ball(250, 236, 11)
    o += P(300, 256, 108, KID1, arms=(30, 330), mood="laugh")
    return o


def win2():
    o = rect(0, 0, W, H, "#e6c9a2", stroke=None) + rect(0, 0, W, 14, "#8c2f39", stroke=None)
    o += rect(60, 30, 120, 96, SKY) + path("M120,30 V126 M60,78 H180", sw=2.5) + rect(56, 126, 128, 8, "#f4efe4", sw=2)
    o += path("M96,60 L108,74 L100,88 L116,84 L126,100 M108,74 L124,66 L134,52 M100,88 L84,96", stroke=INK, sw=2) + path("M110,70 l10,10 l-14,4 Z", fill="#ffffff", sw=1.5)
    o += ball(220, 250, 11) + rect(230, 30, 70, 118, "#5a4636") + circle(290, 92, 2.5, "#e3b93c", stroke=None)
    o += P(266, 214, 100, OLDLADY, arms=(190, 160), mood="surprised", lower=False)
    o += P(70, 270, 116, PAUL, arms=(200, 160), mood="sad")
    o += P(150, 270, 112, BOY2, arms=(200, 170), mood="sad")
    return o


def win3():
    o = rect(0, 0, W, H, "#efe2cf", stroke=None) + window(240, 36, 80, 64)
    o += P(80, 250, 116, PAUL, arms=(200, 30), mood="laugh", lower=False)
    o += P(150, 250, 112, BOY2, arms=(330, 160), mood="laugh", lower=False)
    o += P(246, 248, 130, OLDLADY, arms=(220, 160), mood="smile", lower=False)
    o += rect(30, 196, 300, 14, "#c99a6b", rx=3) + rect(46, 210, 268, 60, "#a8794f") + biscuits(178, 192)
    return o


# ---------- 8 · the wallet ----------
def wal1():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 200, W, 70, "#b8b0a3", stroke=None) + rect(0, 190, W, 14, "#9a8f82", stroke=None)
    o += flats(16, 190, 110, 150, "#c9b99c") + flats(230, 190, 116, 160, "#d4c2a2")
    o += wallet(206, 248, 1.2)
    o += P(130, 258, 126, MIA, arms=(150, 200), mood="surprised")
    return o


def wal2():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 222, W, 48, "#8fc07f", stroke=None)
    o += house(60, 226, 240, 150, "#9aa1a8", shutters="#4f8f5c", door_open=True)
    o += P(182, 228, 92, SINGER, arms=(150, 200), mood="surprised", lower=False)
    o += P(84, 262, 120, MIA, arms=(200, 120), mood="smile", hold=lambda hs: wallet(hs[1][0] + 6, hs[1][1] - 4, .6))
    return o


def wal3():
    o = rect(0, 0, W, H, "#2f2f45", stroke=None)
    for x, c in ((60, "#f6c945"), (180, "#f39c12"), (300, "#f6c945")):
        o += path(f"M{x},0 L{x - 40},170 L{x + 40},170 Z", fill=c + "55", stroke=None) + circle(x, 8, 10, c, sw=2)
    o += rect(0, 170, W, 30, "#7a4f2a") + rect(0, 200, W, 70, "#1f1f2e", stroke=None)
    o += P(120, 172, 120, SINGER, arms=(150, 120), mood="laugh", hold=guitar)
    o += P(240, 172, 116, FRIEND, arms=(210, 120), mood="laugh", hold=lambda hs: guitar(hs, flip=True))
    o += P(180, 300, 110, MIA, arms=(20, 340), mood="laugh", lower=False)
    for x in (60, 300):
        o += circle(x, 236, 18, "#3d3833", sw=2) + rect(x - 22, 252, 44, 30, "#3d3833", rx=8, sw=2)
    return o


# ---------- 9 · the picnic ----------
def pic1():
    o = rect(0, 0, W, H, SKY, stroke=None) + rect(0, 160, W, 110, GRASS, stroke=None) + sun(312, 40) + tree(44, 170)
    o += path("M70,252 L320,252 L292,204 L100,204 Z", fill="#d9534f") + path("M110,204 L92,252 M160,204 L152,252 M210,204 L214,252 M258,204 L272,252 M84,228 L306,228", stroke="#f4efe4", sw=3)
    o += P(118, 236, 120, EMMA, arms=(200, 30), legs="cross", hold=lambda hs: sandwich(hs, 1))
    o += P(270, 236, 118, SISTER, arms=(330, 160), legs="cross", mood="laugh")
    o += P(176, 238, 84, KID1, arms=(200, 160), legs="cross", mood="laugh") + P(220, 238, 80, KID2, arms=(200, 20), legs="cross", mood="laugh")
    o += basket(312, 248)
    return o


def pic2():
    o = rect(0, 0, W, H, "#9aa7b3", stroke=None) + rect(0, 180, W, 90, "#6f9a66", stroke=None) + cloud(90, 40, 1.1, "#6c7783") + cloud(260, 34, 1.3, "#5d6873")
    o += ellipse(80, 240, 50, 8, "#9fb3c4", stroke=None) + ellipse(270, 230, 60, 9, "#9fb3c4", stroke=None)
    o += rain(10, 66, 350, 250, n=50, seed=4)
    o += P(90, 252, 120, EMMA, arms=(10, 40), legs="run", mood="surprised", hold=lambda hs: basket(hs[1][0], hs[1][1] + 6))
    o += P(170, 254, 82, KID1, arms=(60, 300), legs="run", mood="surprised") + P(220, 254, 80, KID2, arms=(60, 300), legs="run", mood="laugh")
    o += P(286, 252, 118, SISTER, arms=(-20, 20), legs="run", mood="surprised") + blanket_over(286, 120, 110)
    return o


def pic3():
    o = rect(0, 0, W, H, "#9aa7b3", stroke=None) + rect(0, 214, W, 56, "#5d6873", stroke=None) + path("M0,240 H360", stroke="#f4efe4", sw=3)
    o += rain(10, 10, 350, 200, n=36, seed=9)
    o += shelter(20, 214, 320)
    o += P(70, 214, 112, EMMA, arms=(200, 60), lower=False, hold=lambda hs: sandwich(hs, 1))
    o += P(130, 214, 76, KID1, arms=(200, 160), lower=False, mood="laugh") + P(170, 214, 74, KID2, arms=(200, 160), lower=False, mood="laugh")
    o += P(222, 214, 110, SISTER, arms=(200, 160), lower=False, mood="laugh")
    o += P(290, 214, 120, OLDMAN, arms=(300, 160), lower=False, mood="laugh", hold=lambda hs: sandwich(hs, 0))
    return o


# ---------- 10 · the snowman ----------
def snow_bg():
    o = rect(0, 0, W, H, "#dbe4ec", stroke=None) + rect(0, 170, W, 100, "#f7f9fb", stroke=None) + path("M0,170 Q90,156 180,168 T360,162", stroke="#c9d5df", sw=2)
    return o


def snow1():
    o = snow_bg() + snow_flakes() + rect(270, 90, 80, 82, "#c9b99c") + path("M262,90 L310,58 L358,90 Z", fill="#8c2f39")
    o += snowman(180, 232)
    o += P(80, 256, 110, BEN, arms=(40, 160), mood="laugh") + P(278, 256, 106, LUCY, arms=(200, 330), mood="laugh")
    return o


def snow2():
    o = snow_bg() + tree(330, 190)
    o += snowman(110, 232, nose=False) + prints(150, 236, 320, 196, 9)
    o += P(220, 258, 110, BEN, arms=(150, 20), mood="surprised") + P(270, 262, 104, LUCY, arms=(200, 160), mood="surprised")
    return o


def snow3():
    o = snow_bg() + tree(60, 196) + tree(310, 190) + prints(30, 250, 160, 234, 6)
    o += rabbit(200, 236)
    o += P(110, 258, 110, BEN, arms=(150, 200), mood="laugh") + P(290, 262, 104, LUCY, arms=(30, 330), mood="laugh")
    return o


STORIES = {
    "a2-m4-w7": [(kite1, "A girl and her grandfather are on a beach on a windy day. The girl is flying a red kite. There is a small lighthouse in the sea."),
                 (kite2, "The red kite is in a tall tree near some blocks of flats. The girl and her grandfather are looking at it. They are sad."),
                 (kite3, "The girl and her grandfather are on the beach again. The sun is shining. The girl is eating a big ice cream, and they are laughing.")],
    "a2-m5-w7": [(bus1, "A boy with a blue jacket is running to a green bus with two floors at a bus station."),
                 (bus2, "The boy is sitting on the bus and looking out of the window. He can see fields and cows. He is very surprised."),
                 (bus3, "The boy is sitting on a green tractor with a farmer. They are driving down a street in a village and laughing.")],
    "a2-m6-w7": [(lake1, "A girl and her father are in a small boat on a lake. The father is fishing. There is an island with some trees behind them."),
                 (lake2, "The girl, her father and two boys are pulling a big net out of the water with a rope. It is very heavy, and they are surprised."),
                 (lake3, "There is an old bicycle on the ground. It is covered in mud. The girl and her father are laughing.")],
    "a2-m7-w7": [(win1, "Three boys are playing football in a square in an old town. One boy is kicking the ball."),
                 (win2, "The window of a house is broken, and the ball is on the ground. An old woman is at the door. Two of the boys are sad."),
                 (win3, "The two boys and the old woman are sitting at a table. There is a big plate of chocolate biscuits, and they are all happy.")],
    "a2-m8-w7": [(wal1, "A girl is walking in the street. There is a black wallet on the ground, and she is surprised."),
                 (wal2, "The girl is at the open door of a big grey house with green shutters. She is giving the wallet to a man. The man is very surprised."),
                 (wal3, "The same man is playing the guitar on a stage with a friend. There are bright lights. The girl is in the front row, and she is laughing.")],
    "a2-m9-w7": [(pic1, "Two women and two small children are having a picnic on a red blanket in a park. The sun is shining."),
                 (pic2, "It is raining hard in the park. The women and the children are running. One woman is holding the blanket over her head."),
                 (pic3, "The two women and the children are in a bus shelter next to a wet road. They are sharing their sandwiches with an old man. They are all laughing.")],
    "a2-m10-w7": [(snow1, "A boy and a girl have made a snowman in the garden. It has a carrot nose and a hat with an orange feather. They are happy."),
                  (snow2, "The snowman has no nose. The boy and the girl are surprised. There are some small footprints in the snow."),
                  (snow3, "The children have followed the footprints. A brown rabbit is eating the carrot. The children are laughing.")],
}

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    for sid, pics in STORIES.items():
        for i, (fn, alt) in enumerate(pics, 1):
            with open(os.path.join(out, f"{sid}-{i}.svg"), "w") as f:
                f.write(svg(fn() + rect(1.5, 1.5, W - 3, H - 3, "none", rx=10, sw=3), alt))
    print("ok", sum(len(v) for v in STORIES.values()))
