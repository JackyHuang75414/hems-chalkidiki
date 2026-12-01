import sys, os, glob
import pdfplumber

src = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(src, "_extracted")
os.makedirs(out, exist_ok=True)

for pdf in sorted(glob.glob(os.path.join(src, "*.pdf"))):
    name = os.path.splitext(os.path.basename(pdf))[0]
    target = os.path.join(out, name + ".txt")
    with pdfplumber.open(pdf) as doc:
        parts = []
        for i, page in enumerate(doc.pages, 1):
            parts.append(f"\n\n===== PAGE {i} / {len(doc.pages)} =====\n")
            parts.append(page.extract_text() or "[no extractable text]")
        text = "".join(parts)
    with open(target, "w", encoding="utf-8") as f:
        f.write(text)
    print(f"{name}: pages={len(doc.pages) if False else ''} chars={len(text)} -> {target}")
