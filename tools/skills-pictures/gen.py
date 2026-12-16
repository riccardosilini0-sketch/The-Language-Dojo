"""Pictures for the A2 Key picture stories (Reading and Writing Part 7).
Simple flat illustrations, 360 x 270, ink outlines in the Language Dojo palette.
Run: python3 gen.py <output folder>"""
import math, sys, os

INK = "#2b2622"
SKIN = ["#f1c9a5", "#d9a47c", "#a8714f"]
W, H = 360, 270


def svg(body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img">'
            f'<title>{title}</title>'
            f'<g stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>\n')


def rect(x, y, w, h, fill, rx=0, stroke=INK, sw=2.5):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}"{s}/>'


def circle(x, y, r, fill, stroke=INK, sw=2.5):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}"{s}/>'


def ellipse(x, y, rx, ry, fill, stroke=INK, sw=2.5):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{fill}"{s}/>'


def path(d, fill="none", stroke=INK, sw=2.5):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<path d="{d}" fill="{fill}"{s}/>'


def limb(x1, y1, x2, y2, color, w):
    """a thick line with an ink outline"""
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{INK}" stroke-width="{w + 5:.1f}"/>'
            f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{w:.1f}"/>')


def polar(x, y, deg, l):
    a = math.radians(deg)
    return x + l * math.sin(a), y - l * math.cos(a)  # 0 = up, 90 = right, 180 = down


def face(cx, cy, r, mood):
    e = r * 0.36
    out = ""
    if mood == "laugh":
        out += path(f"M{cx - e - 3:.1f},{cy - 2:.1f} q3,-4 6,0 M{cx + e - 3:.1f},{cy - 2:.1f} q3,-4 6,0", sw=2)
        out += path(f"M{cx - r * .42:.1f},{cy + r * .2:.1f} Q{cx:.1f},{cy + r * .85:.1f} {cx + r * .42:.1f},{cy + r * .2:.1f} Z", fill="#8c2f39", sw=2)
    else:
        out += circle(cx - e, cy - 2, 2.2, INK, stroke=None) + circle(cx + e, cy - 2, 2.2, INK, stroke=None)
        if mood == "surprised":
            out += path(f"M{cx - e - 4:.1f},{cy - 9:.1f} q4,-4 8,0 M{cx + e - 4:.1f},{cy - 9:.1f} q4,-4 8,0", sw=1.8)
            out += ellipse(cx, cy + r * .45, 3.2, 4.2, "#8c2f39", sw=1.8)
        elif mood == "sad":
            out += path(f"M{cx - r * .3:.1f},{cy + r * .55:.1f} Q{cx:.1f},{cy + r * .3:.1f} {cx + r * .3:.1f},{cy + r * .55:.1f}", sw=2)
        else:  # smile
            out += path(f"M{cx - r * .35:.1f},{cy + r * .3:.1f} Q{cx:.1f},{cy + r * .7:.1f} {cx + r * .35:.1f},{cy + r * .3:.1f}", sw=2)
    out += circle(cx - r * .62, cy + r * .28, r * .14, "#e89a8a", stroke=None) + circle(cx + r * .62, cy + r * .28, r * .14, "#e89a8a", stroke=None)
    return out


def hair(cx, cy, r, style, color):
    if style == "short":
        return path(f"M{cx - r:.1f},{cy - r * .05:.1f} Q{cx - r * 1.05:.1f},{cy - r * 1.2:.1f} {cx:.1f},{cy - r * 1.12:.1f} Q{cx + r * 1.05:.1f},{cy - r * 1.2:.1f} {cx + r:.1f},{cy - r * .05:.1f} Q{cx + r * .4:.1f},{cy - r * .7:.1f} {cx - r:.1f},{cy - r * .05:.1f} Z", fill=color)
    if style == "long":
        back = path(f"M{cx - r * 1.05:.1f},{cy - r * .2:.1f} L{cx - r * 1.15:.1f},{cy + r * 1.5:.1f} L{cx + r * 1.15:.1f},{cy + r * 1.5:.1f} L{cx + r * 1.05:.1f},{cy - r * .2:.1f} Z", fill=color)
        return back, path(f"M{cx - r * 1.02:.1f},{cy + r * .3:.1f} Q{cx - r * 1.1:.1f},{cy - r * 1.25:.1f} {cx:.1f},{cy - r * 1.12:.1f} Q{cx + r * 1.1:.1f},{cy - r * 1.25:.1f} {cx + r * 1.02:.1f},{cy + r * .3:.1f} Q{cx + r * .6:.1f},{cy - r * .55:.1f} {cx - r * .1:.1f},{cy - r * .6:.1f} Q{cx - r * .7:.1f},{cy - r * .5:.1f} {cx - r * 1.02:.1f},{cy + r * .3:.1f} Z", fill=color)
    if style == "ponytail":
        tail = path(f"M{cx + r * .7:.1f},{cy - r * .8:.1f} Q{cx + r * 1.9:.1f},{cy - r * .9:.1f} {cx + r * 1.5:.1f},{cy + r * .9:.1f} Q{cx + r * 1.2:.1f},{cy:.1f} {cx + r * .85:.1f},{cy - r * .35:.1f} Z", fill=color)
        return tail, hair(cx, cy, r, "short", color)
    if style == "bun":
        return circle(cx, cy - r * 1.2, r * .42, color), hair(cx, cy, r, "short", color)
    if style == "curly":
        bumps = "".join(circle(*polar(cx, cy, a, r * .98), r * .32, color, sw=2) for a in range(-110, 120, 28))
        return bumps, ""
    if style == "bald":
        return path(f"M{cx - r:.1f},{cy:.1f} Q{cx - r * 1.05:.1f},{cy - r * .5:.1f} {cx - r * .75:.1f},{cy - r * .45:.1f}", fill="none") + path(f"M{cx + r:.1f},{cy:.1f} Q{cx + r * 1.05:.1f},{cy - r * .5:.1f} {cx + r * .75:.1f},{cy - r * .45:.1f}", fill="none")
    return ""


def person(x, fy, h, shirt, legs_c, skin=SKIN[0], hair_style="short", hair_c="#4a3324", arms=(200, 160), legs="stand",
           mood="smile", hold=None, apron=None, hat=None, jacket=None, lower=True):
    """x = centre, fy = feet; arms = angles of left and right arm (0 up, 180 down)."""
    hip, sh = fy - .46 * h, fy - .79 * h
    hr, hy = .115 * h, fy - .9 * h
    lw, aw = .085 * h, .07 * h
    out, top = "", ""
    hs = hair(x, hy, hr, hair_style, hair_c)
    back, front = (hs if isinstance(hs, tuple) else ("", hs))
    out += back
    if lower:
        if legs == "stand":
            out += limb(x - .055 * h, hip, x - .065 * h, fy - 4, legs_c, lw) + limb(x + .055 * h, hip, x + .065 * h, fy - 4, legs_c, lw)
            out += ellipse(x - .08 * h, fy - 2, .07 * h, .03 * h, INK, stroke=None) + ellipse(x + .08 * h, fy - 2, .07 * h, .03 * h, INK, stroke=None)
        elif legs == "run":
            kx, ky = x + .16 * h, hip + .2 * h
            out += limb(x + .04 * h, hip, kx, ky, legs_c, lw) + limb(kx, ky, kx - .02 * h, fy - .05 * h, legs_c, lw)
            out += limb(x - .04 * h, hip, x - .17 * h, fy - .06 * h, legs_c, lw)
            out += ellipse(kx, fy - .04 * h, .07 * h, .03 * h, INK, stroke=None) + ellipse(x - .22 * h, fy - .08 * h, .07 * h, .03 * h, INK, stroke=None)
        elif legs == "cross":  # sitting on the ground
            out += ellipse(x, hip + .05 * h, .25 * h, .07 * h, legs_c)
    body_col = jacket or shirt
    out += rect(x - .14 * h, sh - .02 * h, .28 * h, hip - sh + .07 * h, body_col, rx=.07 * h)
    if jacket:
        out += path(f"M{x:.1f},{sh:.1f} L{x:.1f},{hip + .04 * h:.1f}", sw=2) + path(f"M{x - .06 * h:.1f},{sh - .02 * h:.1f} L{x:.1f},{sh + .08 * h:.1f} L{x + .06 * h:.1f},{sh - .02 * h:.1f}", fill=shirt, sw=2)
        out += circle(x + .035 * h, sh + .14 * h, 1.8, INK, stroke=None) + circle(x + .035 * h, sh + .25 * h, 1.8, INK, stroke=None)
    if apron:
        out += path(f"M{x - .1 * h:.1f},{sh + .1 * h:.1f} L{x + .1 * h:.1f},{sh + .1 * h:.1f} L{x + .12 * h:.1f},{hip + .1 * h:.1f} L{x - .12 * h:.1f},{hip + .1 * h:.1f} Z", fill=apron, sw=2)
    hands = []
    for side, ang in ((-1, arms[0]), (1, arms[1])):
        sx = x + side * .12 * h
        ex, ey = polar(sx, sh + .02 * h, ang, .3 * h)
        out += limb(sx, sh + .02 * h, ex, ey, body_col, aw)
        hands.append((ex, ey))
    out += circle(x, hy, hr, skin) + front + face(x, hy + 2, hr, mood)
    if hat == "party":
        out += path(f"M{x - hr * .6:.1f},{hy - hr * .8:.1f} L{x + hr * .1:.1f},{hy - hr * 2.3:.1f} L{x + hr * .7:.1f},{hy - hr * .75:.1f} Z", fill="#e3b93c") + circle(x + hr * .1, hy - hr * 2.35, 3.5, "#c0392b", sw=1.5)
    for (hx, hy2) in hands:
        out += circle(hx, hy2, .045 * h, skin, sw=2)
    if hold:
        out += hold(hands)
    return out


# ---------- props ----------
def dog(x, y, s=1, eating=False):
    c, d = "#b07a46", "#7a4f2a"
    out = path(f"M{x + 38 * s:.1f},{y - 10 * s:.1f} q14,-14 18,-24", sw=5) + path(f"M{x + 38 * s:.1f},{y - 10 * s:.1f} q14,-14 18,-24", stroke=c, sw=2.5)
    out += limb(x - 22 * s, y, x - 24 * s, y + 26 * s, c, 7) + limb(x + 26 * s, y, x + 28 * s, y + 26 * s, c, 7)
    out += ellipse(x + 4 * s, y - 4 * s, 38 * s, 20 * s, c)
    hx, hy = (x - 44 * s, y - 30 * s) if not eating else (x - 46 * s, y - 14 * s)
    out += ellipse(hx, hy, 19 * s, 16 * s, c) + ellipse(hx - 14 * s, hy + 4 * s, 11 * s, 8 * s, c)
    out += path(f"M{hx + 4 * s:.1f},{hy - 12 * s:.1f} q12,-4 10,18 q-8,0 -10,-18 Z", fill=d)
    out += circle(hx - 23 * s, hy + 1 * s, 3.5 * s, INK, stroke=None) + circle(hx - 5 * s, hy - 4 * s, 2.3 * s, INK, stroke=None)
    return out


def cake(x, y, w=64, bite=False, candles=0):
    out = ellipse(x, y + 4, w * .62, 6, "#f4efe4", sw=2)
    body = f"M{x - w / 2:.1f},{y - 26:.1f} L{x - w / 2:.1f},{y:.1f} L{x + w / 2:.1f},{y:.1f} L{x + w / 2:.1f},{y - 26:.1f}"
    if bite:
        out += path(f"M{x - w / 2:.1f},{y - 26:.1f} L{x - w / 2:.1f},{y:.1f} L{x + w / 2:.1f},{y:.1f} L{x + w / 2:.1f},{y - 26:.1f} L{x + 2:.1f},{y - 26:.1f} Q{x - 6:.1f},{y - 14:.1f} {x - 14:.1f},{y - 18:.1f} Q{x - 20:.1f},{y - 8:.1f} {x - w / 2:.1f},{y - 12:.1f}", fill="#6b3e26")
    else:
        out += path(body + " Z", fill="#6b3e26") + path(f"M{x - w / 2:.1f},{y - 26:.1f} Q{x:.1f},{y - 34:.1f} {x + w / 2:.1f},{y - 26:.1f} Z", fill="#8b5a3c")
        out += path(f"M{x - w / 2:.1f},{y - 18:.1f} q8,8 16,0 q8,8 16,0 q8,8 16,0 q8,8 16,0", stroke="#f4efe4", sw=3)
    for i in range(candles):
        cx = x - (candles - 1) * 8 + i * 16
        out += rect(cx - 2.5, y - 46, 5, 16, "#e3b93c", sw=1.5) + path(f"M{cx:.1f},{y - 48:.1f} q-4,-6 0,-11 q4,5 0,11 Z", fill="#f39c12", sw=1.2)
    return out


def table(x, y, w, top="#c99a6b", h=60):
    return rect(x - w / 2 + 8, y, 8, h, "#8a6040") + rect(x + w / 2 - 16, y, 8, h, "#8a6040") + rect(x - w / 2, y - 8, w, 10, top, rx=3)


def window(x, y, w, h, sky="#cfe6f5", extra=""):
    return rect(x, y, w, h, sky) + extra + path(f"M{x + w / 2:.1f},{y:.1f} V{y + h:.1f} M{x:.1f},{y + h / 2:.1f} H{x + w:.1f}", sw=2.5) + rect(x - 4, y + h, w + 8, 6, "#f4efe4", sw=2)


def rain(x0, y0, x1, y1, n=26, seed=3):
    out, k = "", seed
    for i in range(n):
        k = (k * 37 + 11) % 101
        x = x0 + (x1 - x0) * ((i * 0.618) % 1)
        y = y0 + (y1 - y0) * (k / 101)
        out += path(f"M{x:.1f},{y:.1f} l-4,10", stroke="#3a5f9e", sw=2)
    return out


def cloud(x, y, s, fill):
    return (circle(x - 22 * s, y + 4 * s, 16 * s, fill) + circle(x + 20 * s, y + 4 * s, 18 * s, fill) + circle(x, y - 8 * s, 22 * s, fill)
            + rect(x - 22 * s, y + 2 * s, 44 * s, 20 * s, fill, stroke=None) + path(f"M{x - 37 * s:.1f},{y + 15 * s:.1f} Q{x:.1f},{y + 26 * s:.1f} {x + 37 * s:.1f},{y + 15 * s:.1f}", sw=2.5))


def tree(x, y):
    return rect(x - 7, y - 60, 14, 60, "#8a6040") + circle(x - 20, y - 72, 24, "#4f8f5c") + circle(x + 20, y - 72, 24, "#4f8f5c") + circle(x, y - 96, 28, "#5e9e6a")


def mug(x, y, c):
    return rect(x - 9, y - 20, 18, 20, c, rx=3, sw=2) + path(f"M{x + 9:.1f},{y - 15:.1f} q8,0 8,6 q0,6 -8,6", sw=2) + path(f"M{x - 3:.1f},{y - 25:.1f} q-4,-5 0,-10 M{x + 4:.1f},{y - 25:.1f} q-4,-5 0,-10", stroke="#9a8f82", sw=1.8)


def frame(inner):
    return rect(1.5, 1.5, W - 3, H - 3, "none", rx=10, sw=3) if inner is None else inner


# ---------- story 1: the birthday cake ----------
def cake1():
    o = rect(0, 0, W, H, "#f6ead8", stroke=None) + rect(0, 200, W, 70, "#dcc4a3", stroke=None)
    o += window(30, 34, 80, 62)
    o += rect(250, 120, 84, 80, "#e7e1d6") + rect(262, 140, 60, 40, "#3d3833", rx=4) + rect(262, 128, 60, 5, "#9a8f82", stroke=None)  # oven
    o += person(118, 236, 150, "#3a5f9e", "#2f3e57", skin=SKIN[0], hair_style="bun", hair_c="#7a4f2a", arms=(205, 130), apron="#f4efe4")
    o += person(212, 236, 112, "#4f8f5c", "#2f3e57", skin=SKIN[0], hair_style="short", hair_c="#c9822e", arms=(200, 40),
                hold=lambda hs: ellipse(hs[1][0] + 2, hs[1][1] - 10, 7, 9, "#fbf6ec", sw=2))
    o += rect(70, 200, 200, 14, "#c99a6b", rx=3) + rect(76, 214, 188, 56, "#b88655")  # counter
    o += path("M128,200 q32,26 64,0 Z", fill="#e8e1d4") + ellipse(160, 200, 32, 7, "#d9b48a", sw=2) + path("M170,196 L186,166", sw=4)
    return o


def cake2():
    o = rect(0, 0, W, H, "#f6ead8", stroke=None) + rect(0, 206, W, 64, "#dcc4a3", stroke=None)
    o += rect(272, 60, 70, 150, "#efe6d6") + rect(272, 60, 70, 150, "none", sw=2.5)  # doorway
    o += table(118, 178, 170)
    o += cake(112, 168, 60, bite=True)
    o += rect(150, 158, 44, 48, "#a0603c", rx=3) + rect(154, 206, 6, 40, "#7a4f2a") + rect(186, 206, 6, 40, "#7a4f2a")  # chair
    o += dog(178, 152, 0.9, eating=True)
    o += person(286, 250, 120, "#3a5f9e", "#2f3e57", hair_style="bun", hair_c="#7a4f2a", arms=(330, 30), mood="surprised", apron="#f4efe4",
                hold=lambda hs: rect(hs[0][0] - 9, hs[0][1] - 18, 18, 12, "#e3b93c", sw=2))
    o += person(326, 250, 92, "#4f8f5c", "#2f3e57", hair_style="short", hair_c="#c9822e", arms=(320, 40), mood="surprised")
    return o


def cake3():
    o = rect(0, 0, W, H, "#efe2cf", stroke=None) + rect(0, 196, W, 74, "#a0603c", stroke=None)
    o += path("M180,0 V22", sw=2) + path("M160,40 Q180,14 200,40 Z", fill="#e3b93c")  # lamp
    o += rect(36, 40, 70, 50, "#f4efe4") + path("M44,82 l18,-22 l14,14 l10,-10 l14,18 Z", fill="#4f8f5c", sw=2)  # picture
    o += rect(266, 44, 60, 44, "#f4efe4") + circle(296, 66, 12, "#e3b93c", sw=2)
    o += person(92, 250, 130, "#3a5f9e", "#2f3e57", hair_style="bun", hair_c="#7a4f2a", arms=(150, 160), mood="smile", lower=False)
    o += person(180, 246, 140, "#8c2f39", "#2f3e57", skin=SKIN[0], hair_style="bald", hair_c="#4a3324", arms=(150, 210), mood="laugh", hat="party", lower=False)
    o += person(268, 250, 104, "#4f8f5c", "#2f3e57", hair_style="short", hair_c="#c9822e", arms=(30, 200), mood="laugh", lower=False)
    o += rect(30, 196, 300, 16, "#f4efe4", rx=4) + rect(40, 212, 280, 58, "#e8dcc8")  # table with cloth
    o += ellipse(180, 196, 52, 12, "#e9a23b") + ellipse(180, 194, 44, 9, "#d35d3a", sw=1.5)
    for (px, py) in ((164, 192), (190, 197), (196, 189), (172, 199)):
        o += circle(px, py, 3.5, "#8c2f39", stroke=None)
    o += rect(178, 168, 5, 22, "#3a5f9e", sw=1.5) + path("M180.5,166 q-4,-6 0,-11 q4,5 0,11 Z", fill="#f39c12", sw=1.2)
    return o


# ---------- story 2: the new jacket ----------
JACKET = "#c0392b"


def jacket1():
    o = rect(0, 0, W, H, "#f3ece2", stroke=None) + rect(0, 214, W, 56, "#cdbfa9", stroke=None)
    o += path("M20,44 H150", sw=4) + path("M30,44 V214 M140,44 V214", sw=3)  # rail
    for i, c in enumerate(("#3a5f9e", "#e3b93c", "#4f8f5c", "#8c2f39", "#7a6a5a")):
        x = 34 + i * 23
        o += path(f"M{x + 8},44 q0,-8 6,-8") + path(f"M{x},{56} L{x + 16},{56} L{x + 20},{130} L{x - 4},{130} Z", fill=c, sw=2)
    o += rect(250, 26, 84, 188, "#dbe9f2") + path("M262,60 l20,-20 M262,90 l44,-44", stroke="#ffffff", sw=4)  # mirror
    o += person(208, 246, 150, "#f4efe4", "#2f3e57", hair_style="ponytail", hair_c="#7a4f2a", arms=(200, 120), jacket=JACKET, mood="smile")
    o += rect(176, 150, 14, 18, "#f4efe4", sw=1.5) + path("M183,150 L192,132", sw=1.5)  # price tag
    return o


def school_bg():
    o = rect(0, 0, W, H, "#dbe9f2", stroke=None) + rect(0, 210, W, 60, "#b8b0a3", stroke=None)
    o += rect(40, 40, 280, 170, "#e6c9a2") + path("M30,40 L180,8 L330,40 Z", fill="#8c2f39")
    for x in (64, 120, 216, 272):
        o += window(x, 70, 34, 34, "#cfe6f5")
    o += rect(156, 130, 48, 80, "#5a4636") + circle(194, 172, 2.5, "#e3b93c", stroke=None)
    return o


def jacket2():
    o = school_bg()
    o += person(110, 256, 150, "#f4efe4", "#2f3e57", hair_style="ponytail", hair_c="#7a4f2a", arms=(70, 190), jacket=JACKET, mood="surprised")
    o += person(252, 256, 146, "#f4efe4", "#3d3833", skin=SKIN[2], hair_style="curly", hair_c="#2b2622", arms=(170, 290), jacket=JACKET, mood="surprised")
    return o


def jacket3():
    o = school_bg()
    phone = lambda hs: rect(hs[1][0] - 8, hs[1][1] - 26, 16, 26, "#3d3833", rx=3, sw=2)
    o += person(140, 256, 150, "#f4efe4", "#2f3e57", hair_style="ponytail", hair_c="#7a4f2a", arms=(200, 100), jacket=JACKET, mood="laugh")
    o += person(222, 256, 146, "#f4efe4", "#3d3833", skin=SKIN[2], hair_style="curly", hair_c="#2b2622", arms=(260, 30), jacket=JACKET, mood="laugh", hold=phone)
    return o


# ---------- story 3: caught in the rain ----------
def rain1():
    o = rect(0, 0, W, H, "#cfe6f5", stroke=None) + rect(0, 170, W, 100, "#8fc07f", stroke=None)
    o += circle(310, 44, 22, "#f6c945") + "".join(path(f"M{310 + 30 * math.sin(math.radians(a)):.1f},{44 - 30 * math.cos(math.radians(a)):.1f} l{8 * math.sin(math.radians(a)):.1f},{-8 * math.cos(math.radians(a)):.1f}", stroke="#e3a92c", sw=3) for a in range(0, 360, 45))
    o += tree(62, 176)
    o += path("M110,246 L300,246 L270,196 L140,196 Z", fill="#d9534f") + path("M150,196 L130,246 M190,196 L185,246 M230,196 L240,246 M265,196 L290,246 M125,221 L285,221", stroke="#f4efe4", sw=3)
    sandwich = lambda hs: path(f"M{hs[1][0] - 10:.1f},{hs[1][1] - 2:.1f} L{hs[1][0] + 10:.1f},{hs[1][1] - 2:.1f} L{hs[1][0]:.1f},{hs[1][1] - 16:.1f} Z", fill="#f2d38c", sw=2)
    o += person(170, 232, 120, "#e3b93c", "#2f3e57", skin=SKIN[1], hair_style="short", hair_c="#2b2622", arms=(200, 20), legs="cross", hold=sandwich)
    o += person(244, 232, 116, "#3a5f9e", "#4a3d33", hair_style="long", hair_c="#c9822e", arms=(220, 160), legs="cross", mood="laugh")
    o += rect(282, 214, 36, 26, "#c99a6b", rx=4) + path("M286,214 Q300,196 314,214", sw=3)  # basket
    return o


def rain2():
    o = rect(0, 0, W, H, "#9aa7b3", stroke=None) + rect(0, 190, W, 80, "#6f9a66", stroke=None)
    o += cloud(90, 40, 1.1, "#6c7783") + cloud(250, 34, 1.3, "#5d6873")
    o += tree(320, 196)
    o += rain(10, 70, 350, 250, n=46)
    o += person(140, 250, 130, "#e3b93c", "#2f3e57", skin=SKIN[1], hair_style="short", hair_c="#2b2622", arms=(10, 30), legs="run", mood="surprised")
    o += person(214, 250, 126, "#3a5f9e", "#4a3d33", hair_style="long", hair_c="#c9822e", arms=(-30, 5), legs="run", mood="laugh",
                hold=lambda hs: "")
    o += path("M96,96 Q178,66 262,92 L256,114 Q178,90 102,118 Z", fill="#d9534f") + path("M128,86 L134,110 M168,77 L172,101 M208,78 L210,102", stroke="#f4efe4", sw=3)
    return o


def rain3():
    o = rect(0, 0, W, H, "#efe2cf", stroke=None)
    o += window(110, 26, 140, 100, "#9aa7b3", extra=rain(114, 30, 246, 122, n=20, seed=7))
    o += person(110, 254, 130, "#e3b93c", "#2f3e57", skin=SKIN[1], hair_style="short", hair_c="#2b2622", arms=(160, 150), mood="smile", lower=False)
    o += person(250, 254, 126, "#3a5f9e", "#4a3d33", hair_style="long", hair_c="#c9822e", arms=(210, 200), mood="laugh", lower=False)
    o += rect(40, 206, 280, 14, "#c99a6b", rx=3) + rect(56, 220, 248, 50, "#a8794f")
    o += mug(148, 206, "#f4efe4") + mug(214, 206, "#d9534f")
    return o


STORIES = {
    "a2-w7-cake": [(cake1, "A boy and his mother are making a cake in the kitchen."),
                   (cake2, "The dog is standing on a chair and eating the cake on the table. The boy and his mother are at the door, very surprised. The mother is holding a box of candles."),
                   (cake3, "The boy, his mother and his father are at a table in a pizza restaurant. There is a candle on the pizza. The father is wearing a party hat, and they are all laughing.")],
    "a2-w7-jacket": [(jacket1, "A girl is in a clothes shop. She is trying on a red jacket in front of a mirror and smiling."),
                     (jacket2, "The girl is wearing the red jacket outside her school. She sees another girl who is wearing the same red jacket. They are both very surprised."),
                     (jacket3, "The two girls in the same red jacket are laughing and taking a photo of themselves with a phone.")],
    "a2-w7-rain": [(rain1, "A boy and a girl are having a picnic on a blanket in the park. It is sunny."),
                   (rain2, "Dark clouds have come, and it is raining. The boy and the girl are running and holding the blanket over their heads."),
                   (rain3, "The boy and the girl are sitting at a table in a café with two hot drinks. Outside the window it is still raining.")]
}

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    for sid, pics in STORIES.items():
        for i, (fn, alt) in enumerate(pics, 1):
            with open(os.path.join(out, f"{sid}-{i}.svg"), "w") as f:
                f.write(svg(fn() + rect(1.5, 1.5, W - 3, H - 3, "none", rx=10, sw=3), alt))
    print("ok")
