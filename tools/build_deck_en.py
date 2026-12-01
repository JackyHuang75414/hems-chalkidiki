"""Build the Focus 5 deck (project & risk management) for HEMS Chalkidiki — English."""

from pathlib import Path

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Emu, Inches, Pt

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "HEMS_Focus5_Project_and_Risk.pptx"
TMP = ROOT / "_screenshots" / "deck"
TMP.mkdir(parents=True, exist_ok=True)

NAVY = RGBColor(0x06, 0x26, 0x3F)
NAVY_SOFT = RGBColor(0x0B, 0x35, 0x56)
BLUE = RGBColor(0x0B, 0x5C, 0xA8)
BLUE_BRIGHT = RGBColor(0x16, 0x83, 0xD8)
TINT = RGBColor(0xEE, 0xF4, 0xFA)
TINT_2 = RGBColor(0xDC, 0xEB, 0xF7)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
MUTED = RGBColor(0x4F, 0x64, 0x79)
LINE = RGBColor(0xD8, 0xE2, 0xEC)
SAND = RGBColor(0xF7, 0xF4, 0xEE)
PALE = RGBColor(0x9F, 0xC3, 0xE0)

BODY = "Arial"
DISPLAY = "Georgia"

W, H = Inches(13.333), Inches(7.5)
M = Inches(0.8)
CONTENT_W = W - 2 * M


def darkened(path: Path, alpha: float = 0.55) -> Path:
    img = Image.open(path).convert("RGB")
    overlay = Image.new("RGB", img.size, (6, 38, 63))
    out = Image.blend(img, overlay, alpha)
    dest = TMP / f"{path.stem}-dark{int(alpha * 100)}.jpg"
    out.save(dest, quality=88)
    return dest


def trim(path: Path, top_px: int, bottom_px: int = 0) -> Path:
    img = Image.open(path).convert("RGB")
    w, h = img.size
    out = img.crop((0, top_px, w, h - bottom_px))
    dest = TMP / f"{path.stem}-trim.jpg"
    out.save(dest, quality=90)
    return dest


def slide(prs):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    bg_rect(s, 0, 0, W, H, WHITE)
    return s


def bg_rect(s, x, y, w, h, color, shape=MSO_SHAPE.RECTANGLE):
    shp = s.shapes.add_shape(shape, x, y, w, h)
    shp.fill.solid()
    shp.fill.fore_color.rgb = color
    shp.line.fill.background()
    shp.shadow.inherit = False
    style = shp._element.find(
        "{http://schemas.openxmlformats.org/presentationml/2006/main}style"
    )
    if style is not None:
        shp._element.remove(style)
    return shp


def tx(s, x, y, w, h, text, size=14, bold=False, color=NAVY, font=BODY,
       align=PP_ALIGN.LEFT, spacing=1.2, italic=False, anchor=MSO_ANCHOR.TOP):
    box = s.shapes.add_textbox(x, y, w, h)
    tf = box.text_frame
    tf.word_wrap = True
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0
    tf.vertical_anchor = anchor
    for i, line in enumerate(text.split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = spacing
        run = p.add_run()
        run.text = line
        f = run.font
        f.size = Pt(size)
        f.bold = bold
        f.italic = italic
        f.name = font
        f.color.rgb = color
    return box


def eyebrow(s, text, color=BLUE, y=Inches(0.55), x=M):
    tx(s, x, y, CONTENT_W, Inches(0.3), text.upper(), size=10, bold=True, color=color)


def title(s, text, size=32, y=Inches(0.95), color=NAVY, w=None):
    tx(s, M, y, w or CONTENT_W, Inches(1.4), text, size=size, font=DISPLAY, color=color, spacing=1.05)


def cover(s, path, x, y, w, h):
    iw, ih = Image.open(path).size
    box_ratio = w / h
    img_ratio = iw / ih
    pic = s.shapes.add_picture(str(path), x, y, width=w, height=h)
    if img_ratio > box_ratio:
        frac = box_ratio / img_ratio
        crop = (1 - frac) / 2
        pic.crop_left = crop
        pic.crop_right = crop
    else:
        frac = img_ratio / box_ratio
        crop = (1 - frac) / 2
        pic.crop_top = crop
        pic.crop_bottom = crop
    return pic


def rule(s, y, color=LINE, x=M, w=CONTENT_W):
    bg_rect(s, x, y, w, Pt(1), color)


def kpi(s, x, y, w, value, label, dark=False, value_size=34):
    tx(s, x, y, w, Inches(0.6), value, size=value_size, bold=False,
       color=WHITE if dark else NAVY, spacing=1.0)
    tx(s, x, y + Inches(0.55), w, Inches(0.6), label, size=10,
       color=WHITE if dark else MUTED, spacing=1.25)


def table(s, x, y, w, rows_data, col_ratios, row_h=Inches(0.52), header_h=Inches(0.42),
          font=11, header_font=9.5, dark_header=True):
    n_rows = len(rows_data)
    n_cols = len(rows_data[0])
    shape = s.shapes.add_table(n_rows, n_cols, x, y, w, header_h + row_h * (n_rows - 1))
    tbl = shape.table
    tbl.first_row = False
    tbl.horz_banding = False
    total = sum(col_ratios)
    for i, ratio in enumerate(col_ratios):
        tbl.columns[i].width = Emu(int(w * ratio / total))
    tbl.rows[0].height = header_h
    for r in range(1, n_rows):
        tbl.rows[r].height = row_h

    for r, row in enumerate(rows_data):
        for c, value in enumerate(row):
            cell = tbl.cell(r, c)
            cell.margin_left = Inches(0.12)
            cell.margin_right = Inches(0.1)
            cell.margin_top = Inches(0.04)
            cell.margin_bottom = Inches(0.04)
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            cell.fill.solid()
            if r == 0:
                cell.fill.fore_color.rgb = NAVY if dark_header else TINT
            else:
                cell.fill.fore_color.rgb = WHITE if r % 2 == 1 else TINT
            tf = cell.text_frame
            tf.word_wrap = True
            p = tf.paragraphs[0]
            p.alignment = PP_ALIGN.LEFT
            run = p.add_run()
            run.text = str(value)
            run.font.size = Pt(header_font if r == 0 else font)
            run.font.bold = r == 0 or (c == 0 and r > 0)
            run.font.name = BODY
            run.font.color.rgb = WHITE if r == 0 and dark_header else NAVY if c == 0 else MUTED
    return tbl


def notes(s, text):
    s.notes_slide.notes_text_frame.text = text


prs = Presentation()
prs.slide_width = W
prs.slide_height = H

# ───────────────────────── 1. Cover ─────────────────────────
s = slide(prs)
cover(s, darkened(ROOT / "public/photos/hero-sithonia.jpg", 0.62), 0, 0, W, H)
bg_rect(s, 0, Inches(5.35), W, Inches(2.15), NAVY)
tx(s, M, Inches(1.0), Inches(9), Inches(0.4), "EFREI PARIS · M2 ENGINEERING PROJECT 2026/27",
   size=11, bold=True, color=PALE)
tx(s, M, Inches(1.55), Inches(10.5), Inches(1.2), "HEMS Chalkidiki", size=54, font=DISPLAY,
   color=WHITE, spacing=1.0)
tx(s, M, Inches(2.9), Inches(9.5), Inches(1.0),
   "A non-profit helicopter emergency medical service\nfor the Halkidiki peninsula, Greece",
   size=17, color=RGBColor(0xD8, 0xE6, 0xF2), spacing=1.3)
tx(s, M, Inches(5.75), Inches(7.5), Inches(0.4), "FOCUS 5 — PROJECT MANAGEMENT & RISK MANAGEMENT",
   size=11, bold=True, color=PALE)
tx(s, M, Inches(6.15), Inches(8), Inches(0.5), "27 November 2026", size=20, bold=True, color=WHITE)
tx(s, Inches(9.2), Inches(6.15), Inches(3.4), Inches(0.9), "HEMS Team · Group 1", size=11,
   color=RGBColor(0xC9, 0xDB, 0xEA), align=PP_ALIGN.RIGHT, spacing=1.3)
notes(s, "Opening, 30 seconds. Do not present the technology: present the problem and the people it "
         "concerns.")

# ───────────────────────── 2. What it is for ─────────────────────────
s = slide(prs)
eyebrow(s, "01 — What it is for")
title(s, "90 minutes by road,\nor 15 minutes by air.", size=34, w=Inches(6.2))
tx(s, M, Inches(2.55), Inches(5.9), Inches(1.6),
   "Halkidiki: 2,918 km², three peninsulas, one public hospital in Polygyros.\n"
   "A severe trauma patient is stabilised, then driven to Thessaloniki — more than 130 km, "
   "on roads that jam every summer.",
   size=13, color=MUTED, spacing=1.45)
tx(s, M, Inches(4.35), Inches(5.9), Inches(1.0),
   "An air ambulance does not replace local emergency services: it removes the travel-time variable.",
   size=12.5, color=NAVY, italic=True, spacing=1.4)

bg_rect(s, Inches(6.9), Inches(1.0), Inches(5.6), Inches(5.2), TINT)
kpi(s, Inches(7.3), Inches(1.45), Inches(2.4), "10%", "of residents live within\n10 minutes of a hospital")
kpi(s, Inches(9.9), Inches(1.45), Inches(2.3), "30–45", "minutes of road\nresponse time")
kpi(s, Inches(7.3), Inches(3.4), Inches(2.4), "130 km", "from Sithonia to the\ntrauma centre")
kpi(s, Inches(9.9), Inches(3.4), Inches(2.3), "1.0 M", "visitors between\nMay and October")
tx(s, Inches(7.3), Inches(5.35), Inches(4.8), Inches(0.6),
   "Sources: 2024/25 and 2025/26 project budget studies.", size=9, color=MUTED)
notes(s, "The question we answer is not 'how does it work' but 'how many lives, and for whom'.")

# ───────────────────────── 3. Customer need ─────────────────────────
s = slide(prs)
eyebrow(s, "02 — Customer need: donors and patrons")
title(s, "Three customers, three different tests.", size=30)
rule(s, Inches(2.15))

personas = [
    ("The individual donor", "Resident, summer visitor, affected family",
     "Wants a concrete, legible impact: '€100 = one mission's medication'. "
     "Fears opacity and hidden fees.", "Decides in 2 minutes"),
    ("The patron / foundation", "Foundation, local business, diaspora",
     "Wants a legal entity, audited accounts, governance and a receipt. "
     "Can fund an entire aircraft.", "Decides in 3–9 months"),
    ("The local referrer", "Doctor, mayor, hotelier, firefighter",
     "May never give, but legitimises the service: they must know who to call "
     "and trust it.", "Shapes reputation"),
]
col_w = Inches(3.85)
for i, (name, who, need, cycle) in enumerate(personas):
    x = M + i * (col_w + Inches(0.3))
    bg_rect(s, x, Inches(2.45), col_w, Inches(2.9), TINT)
    tx(s, x + Inches(0.3), Inches(2.7), col_w - Inches(0.6), Inches(0.4), name, size=14,
       bold=True, color=NAVY)
    tx(s, x + Inches(0.3), Inches(3.1), col_w - Inches(0.6), Inches(0.3), who, size=9.5, color=BLUE)
    tx(s, x + Inches(0.3), Inches(3.5), col_w - Inches(0.6), Inches(1.3), need, size=10.5,
       color=MUTED, spacing=1.35)
    tx(s, x + Inches(0.3), Inches(4.85), col_w - Inches(0.6), Inches(0.3), cycle, size=9,
       bold=True, color=NAVY)

bg_rect(s, M, Inches(5.65), CONTENT_W, Inches(1.15), SAND)
tx(s, M + Inches(0.3), Inches(5.8), Inches(2.2), Inches(0.6), "HONEST STATUS", size=9,
   bold=True, color=BLUE)
tx(s, M + Inches(2.4), Inches(5.8), CONTENT_W - Inches(2.8), Inches(0.9),
   "No donor interview has been run yet. Eight interviews are scheduled before the mid-term review "
   "(3 individual donors, 3 patrons, 2 referrers) to validate average gift size, recurrence, "
   "crypto aversion and receipt needs.",
   size=10.5, color=NAVY, spacing=1.35)
notes(s, "Own the gap: the mentor wants a method, not invented numbers. Say where the evidence is "
         "missing and when it will exist.")

# ───────────────────────── 4. Benchmark ─────────────────────────
s = slide(prs)
eyebrow(s, "03 — Benchmark")
title(s, "Who does what today — and what is missing.", size=30)
rows = [
    ["Player", "What they offer", "What we take from it"],
    ["DRF Luftrettung (DE)", "24/7 HEMS, 31 bases, ~38,000 missions/year, mixed funding",
     "The operational reference model"],
    ["RFDS (AU)", "Aerial service in rural areas, mature public fundraising",
     "Large-scale public giving over a huge territory"],
    ["UK air ambulances", "Charities: donations, lotteries, shops, patient stories",
     "Patient narrative as the engine of giving"],
    ["The Giving Block", "Crypto donation infrastructure for non-profits (fees, compliance)",
     "The crypto rail exists and is bank-grade"],
    ["Endaoment", "On-chain philanthropic funds (crypto DAF)",
     "Traceability as a trust argument"],
    ["GoFundMe / HelloAsso", "General-purpose fundraising, no health anchor",
     "What we do not want: opaque and generic"],
]
table(s, M, Inches(2.0), CONTENT_W, rows, [2.0, 5.0, 4.4], row_h=Inches(0.56), font=10.5)
tx(s, M, Inches(6.35), CONTENT_W, Inches(0.6),
   "Positioning: nobody combines a local HEMS service, a crypto-only donation path and a public "
   "ledger residents can verify themselves.",
   size=11, bold=True, color=BLUE, spacing=1.3)
notes(s, "A benchmark must reveal a gap, not list competitors. The gap: verifiable trust for a "
         "local cause.")

# ───────────────────────── 5. Our answer ─────────────────────────
s = slide(prs)
eyebrow(s, "04 — Our answer")
title(s, "A platform in three layers.", size=32)
blocks = [
    ("01", "The proof site",
     "Explains the need, the budget and the service. Every figure is sourced: 2,918 km², "
     "one hospital, €1.98M a year."),
    ("02", "The crypto donation path",
     "ETH or USDC on Base, from 0.001 ETH, with an ERC-721 receipt. No card: it requires a legal "
     "entity and a merchant account."),
    ("03", "The public ledger",
     "Treasury address, every transaction, budget against actual. Verifiable without asking us."),
]
for i, (num, head, body) in enumerate(blocks):
    y = Inches(2.0) + i * Inches(1.55)
    tx(s, M, y, Inches(0.6), Inches(0.5), num, size=12, bold=True, color=BLUE)
    tx(s, M + Inches(0.75), y - Inches(0.05), Inches(5.4), Inches(0.4), head, size=16, color=NAVY)
    tx(s, M + Inches(0.75), y + Inches(0.4), Inches(5.4), Inches(0.8), body, size=10.5,
       color=MUTED, spacing=1.35)

shot = ROOT / "_screenshots/shot-donate-form.png"
if shot.exists():
    bg_rect(s, Inches(7.45), Inches(1.05), Inches(5.2), Inches(5.05), TINT)
    cover(s, shot, Inches(7.6), Inches(1.2), Inches(4.9), Inches(4.73))
    tx(s, Inches(7.6), Inches(6.05), Inches(4.9), Inches(0.3),
       "Prototype: donation flow, build of 27/11.", size=8.5, color=MUTED)
notes(s, "Three layers = three proofs: proof of need, proof of donation, proof of use.")

# ───────────────────────── 6. Prototype ─────────────────────────
s = slide(prs)
eyebrow(s, "05 — The prototype today")
title(s, "What is already clickable.", size=32)
cover(s, trim(ROOT / "_screenshots/crop-hero.png", 64, 96), M, Inches(2.0), Inches(6.4), Inches(3.6))
cover(s, ROOT / "_screenshots/shot-ledger-card.png", Inches(7.5), Inches(2.0), Inches(5.0), Inches(3.2))
tx(s, M, Inches(5.75), Inches(6.4), Inches(1.2),
   "Home page: real photography of Sithonia, sourced figures, a path to donating.",
   size=10, color=MUTED, spacing=1.3)
tx(s, Inches(7.5), Inches(5.4), Inches(5.0), Inches(1.2),
   "Ledger: every donation, its hash, its purpose. Demonstration data is clearly labelled.",
   size=10, color=MUTED, spacing=1.3)
rule(s, Inches(6.9))
notes(s, "A 60-second live demo: home → ledger → donation page. Do not narrate every pixel.")

# ───────────────────────── 7. Project management ─────────────────────────
s = slide(prs)
eyebrow(s, "06 — Project management")
title(s, "Five milestones, four roles, one ritual.", size=30)

phases = [
    ("S1 · Nov", "Scoping, site v2,\nFocus 5", "Done"),
    ("S2 · 4–14 Dec", "Mid-term review,\n8 donor interviews", "In progress"),
    ("S3 · Jan", "Wallet + indexer,\ntestnet contract", "Ahead"),
    ("S4 · Feb", "GDPR, legal file,\ninternal audit", "Ahead"),
    ("S5 · Mar", "Final demo,\nOverleaf report", "Ahead"),
]
bar_w = Inches(2.35)
gap = Inches(0.18)
for i, (when, what, status) in enumerate(phases):
    x = M + i * (bar_w + gap)
    fill = NAVY if status == "Done" else BLUE if status == "In progress" else TINT_2
    bg_rect(s, x, Inches(2.15), bar_w, Inches(0.16), fill)
    tx(s, x, Inches(2.45), bar_w, Inches(0.3), when, size=9.5, bold=True, color=BLUE)
    tx(s, x, Inches(2.75), bar_w, Inches(0.8), what, size=10, color=NAVY, spacing=1.3)
    tx(s, x, Inches(3.55), bar_w, Inches(0.3), status, size=8.5, color=MUTED)

rule(s, Inches(4.15))
roles = [
    ("Product & front end", "Site, donation flow, content"),
    ("Contract & data", "Solidity, indexer, ledger"),
    ("Legal & fundraising", "Statutes, GDPR, donor interviews"),
    ("Design & report", "Identity, mockups, dissertation"),
]
for i, (head, body) in enumerate(roles):
    x = M + i * Inches(3.05)
    tx(s, x, Inches(4.4), Inches(2.8), Inches(0.3), head, size=11, bold=True, color=NAVY)
    tx(s, x, Inches(4.72), Inches(2.8), Inches(0.6), body, size=9.5, color=MUTED, spacing=1.3)

bg_rect(s, M, Inches(5.6), CONTENT_W, Inches(1.3), TINT)
tx(s, M + Inches(0.3), Inches(5.78), Inches(2.4), Inches(0.3), "TOOLS & RITUALS", size=9,
   bold=True, color=BLUE)
tx(s, M + Inches(2.6), Inches(5.78), CONTENT_W - Inches(3.0), Inches(0.95),
   "Monday (project tracking, mentoring notes) · GitHub · Notion · Overleaf. Weekly 30-minute "
   "team stand-up, risk review every two weeks, meeting notes filed in Monday after each session.",
   size=10, color=NAVY, spacing=1.35)
notes(s, "Show the project is steered: dated milestones, named roles, rituals. Monday tracking is a "
         "school requirement.")

# ───────────────────────── 8. Risk #1 ─────────────────────────
s = slide(prs)
bg_rect(s, 0, 0, W, H, NAVY)
eyebrow(s, "07 — Risk #1", color=PALE)
tx(s, M, Inches(1.0), Inches(11.5), Inches(1.5),
   "Not a single euro can be collected before incorporation.",
   size=32, font=DISPLAY, color=WHITE, spacing=1.1)
tx(s, M, Inches(2.35), Inches(9.8), Inches(0.8),
   "No legal person means no merchant account: no card, no PayPal, no SEPA. The project can be "
   "right about everything else and still collect nothing.",
   size=13, color=RGBColor(0xC9, 0xDB, 0xEA), spacing=1.4)

cols = [
    ("CAUSE", "The project is not yet a legal person in Greece. Payment providers require an entity, "
              "a bank account and KYC compliance."),
    ("IMPACT", "Zero euro donations; dependence on a wallet-owning population (~4% of US adults "
               "have ever owned an NFT)."),
    ("RESPONSE", "Crypto-only, stated openly; USDC to remove volatility; 2-of-3 multisig; in "
                 "parallel, an incorporation file and a search for a fiscal sponsor."),
]
for i, (head, body) in enumerate(cols):
    x = M + i * Inches(4.0)
    bg_rect(s, x, Inches(3.5), Inches(3.75), Inches(2.0), NAVY_SOFT)
    tx(s, x + Inches(0.25), Inches(3.68), Inches(3.2), Inches(0.3), head, size=9, bold=True, color=PALE)
    tx(s, x + Inches(0.25), Inches(4.0), Inches(3.25), Inches(1.4), body, size=10,
       color=RGBColor(0xE3, 0xEE, 0xF7), spacing=1.35)

rule(s, Inches(5.85), color=RGBColor(0x2A, 0x55, 0x75))
tx(s, M, Inches(6.05), Inches(6.2), Inches(0.3), "TRACKING INDICATORS", size=9, bold=True, color=PALE)
tx(s, M, Inches(6.4), Inches(7.2), Inches(0.7),
   "Amount raised / month · USDC share · unique donors · date the file is filed.",
   size=10.5, color=WHITE, spacing=1.3)
tx(s, Inches(8.6), Inches(6.05), Inches(3.9), Inches(0.3), "ALERT THRESHOLD", size=9, bold=True,
   color=PALE)
tx(s, Inches(8.6), Inches(6.4), Inches(3.9), Inches(0.7),
   "< €5,000 by 31 January → move to an existing fiscal sponsor.", size=10.5, color=WHITE,
   spacing=1.3)
notes(s, "This is the concrete risk the Focus asks for: dated, owned, with a switch-over threshold. "
         "Do not soften it — it is what makes the rest credible.")

# ───────────────────────── 9. Risk #2 ─────────────────────────
s = slide(prs)
eyebrow(s, "08 — Risk #2")
title(s, "Distrust: “another collection that ends in someone's pocket”.", size=26, w=Inches(11.6))
tx(s, M, Inches(2.3), Inches(9.8), Inches(0.9),
   "Where local corruption is perceived, a resident's first question is not “how much?” but "
   "“how do I check?”.",
   size=12.5, color=MUTED, spacing=1.4)

parades = [
    ("Public ledger", "One treasury address, every transaction online, budget against actual."),
    ("Governance", "2-of-3 multisig, independent medical board, published annual accounts."),
    ("Proof of use", "Every expense tied to an invoice and a mission; cost per mission published."),
]
for i, (head, body) in enumerate(parades):
    x = M + i * Inches(4.0)
    bg_rect(s, x, Inches(3.4), Inches(3.75), Inches(1.9), TINT)
    tx(s, x + Inches(0.25), Inches(3.6), Inches(3.2), Inches(0.3), head, size=12, bold=True, color=NAVY)
    tx(s, x + Inches(0.25), Inches(3.98), Inches(3.25), Inches(1.1), body, size=10,
       color=MUTED, spacing=1.35)

rule(s, Inches(5.6))
tx(s, M, Inches(5.8), Inches(5.9), Inches(0.9),
   "Tracking: 30-day recurring donation rate, number of published audits, interview feedback.",
   size=10.5, color=NAVY, spacing=1.35)
tx(s, Inches(7.2), Inches(5.8), Inches(5.2), Inches(0.9),
   "Alert: no recurring donation after 30 days live → change the story, not the product.",
   size=10.5, color=NAVY, spacing=1.35)
notes(s, "The second risk is reputational, not technical. The answer is a system, not a promise.")

# ───────────────────────── 10. Risk register ─────────────────────────
s = slide(prs)
eyebrow(s, "09 — Risk register")
title(s, "Six risks, six responses, six indicators.", size=30)
rows = [
    ["Risk", "P / I", "Response", "Owner", "Indicator"],
    ["R1 · No merchant account", "High / Critical", "Crypto-only, USDC, fiscal sponsor",
     "Legal", "€ raised / month"],
    ["R2 · Resident distrust", "High / High", "Public ledger, audit, medical board",
     "Product", "Recurring gifts at 30 days"],
    ["R3 · Crypto volatility", "Medium / Medium", "USDC by default, scheduled conversion",
     "Contract", "USDC share of total"],
    ["R4 · Wallet adoption", "High / Medium", "Pre-filled amounts, QR, 60-second tutorial",
     "Front end", "Completion rate"],
    ["R5 · Key-person dependency", "Medium / High", "Pairing, documentation, cross-review",
     "Team", "Bus factor ≥ 2"],
    ["R6 · Schedule (review 4–14 Dec)", "Medium / Medium", "Dated S2 milestones, frozen scope",
     "Project lead", "Milestones met"],
]
table(s, M, Inches(2.0), CONTENT_W, rows, [3.1, 1.5, 3.6, 1.3, 1.9], row_h=Inches(0.55), font=10)
tx(s, M, Inches(6.35), CONTENT_W, Inches(0.5),
   "Register reviewed every two weeks; updated in Monday after each meeting.",
   size=10, color=MUTED)
notes(s, "A living register: probability/impact, response, owner, indicator. This is what the "
         "mid-term grid will look at.")

# ───────────────────────── 11. Next steps ─────────────────────────
s = slide(prs)
bg_rect(s, 0, 0, W, H, TINT)
eyebrow(s, "10 — Next steps")
tx(s, M, Inches(0.95), Inches(8), Inches(1.2), "Between now and 14 December.",
   size=30, font=DISPLAY, color=NAVY, spacing=1.1)

steps = [
    ("8 donor interviews", "3 individuals · 3 patrons · 2 referrers, with a 20-minute interview guide."),
    ("Complete donation flow", "Wallet connected, pre-filled amounts, ERC-721 receipt, testnet."),
    ("Legal file v1", "Greek association form, GDPR, KYC/AML thresholds, MiCA note."),
    ("Ledger populated", "Indexer wired to the deployed contract; nothing typed by hand anymore."),
]
for i, (head, body) in enumerate(steps):
    y = Inches(2.35) + i * Inches(1.0)
    tx(s, M, y, Inches(0.5), Inches(0.4), f"0{i + 1}", size=10, bold=True, color=BLUE)
    tx(s, M + Inches(0.6), y - Inches(0.05), Inches(5.6), Inches(0.4), head, size=13, bold=True,
       color=NAVY)
    tx(s, M + Inches(0.6), y + Inches(0.32), Inches(5.8), Inches(0.5), body, size=10,
       color=MUTED, spacing=1.3)

bg_rect(s, Inches(7.4), Inches(1.15), Inches(5.1), Inches(5.1), NAVY)
tx(s, Inches(7.75), Inches(1.45), Inches(4.4), Inches(0.3), "THREE QUESTIONS FOR THE MENTOR",
   size=9, bold=True, color=PALE)
questions = [
    "Which legal form should carry the fundraising: Greek association, French foundation, "
    "or an existing fiscal sponsor?",
    "What level of proof will the jury expect on the crypto side: is a testnet demonstration enough?",
    "For the 4–14 December review, which angle should we prioritise: legal or technical demo?",
]
for i, q in enumerate(questions):
    tx(s, Inches(7.75), Inches(1.95) + i * Inches(1.45), Inches(4.4), Inches(1.2),
       f"{i + 1}.  {q}", size=10.5, color=WHITE, spacing=1.35)
notes(s, "Close on three decisions to take with the mentor: legal form, level of proof, review "
         "priority.")

prs.save(OUT)
print(f"saved {OUT}")
