import pdfplumber
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

for path in sys.argv[1:]:
    with pdfplumber.open(path) as doc:
        print(f"== {path}: {len(doc.pages)} pages")
        for i in range(min(2, len(doc.pages))):
            text = doc.pages[i].extract_text() or ""
            print(f"--- page {i + 1} ---")
            print(text[:700])
        print()
