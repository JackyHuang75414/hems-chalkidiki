import json, os, urllib.request

cand = json.load(open("public/photos/_candidates.json", encoding="utf-8-sig"))

picks = {
    "hero-sithonia": "Sithonia, Chalkidiki Greece - panoramio.jpg",
    "coast-karidi": "Karidi Beach - Vourvourou, Sithonia, Greece - panoramio.jpg",
    "coast-klimataria": "Klimataria beach, Sithonia, Greece.jpg",
    "dusk-vourvourou": "Evening Vourvourou,Greece.jpg",
    "h145-hospital": "Airbus Helicopters H145 I-LEAF, Santa Corona Hospital.jpg",
    "h145-flight": "Airbus Helicopters H145 (D-HDSQ)-20240730-RM-120944.jpg",
    "air-ambulance": "Air Ambulance Christoph 11 D-HDST.jpg",
    "olive-grove": "Paxos olive grove at sunrise DSC06051.jpg",
    "aircraft-parked": "Airbus Helicopter H145 (D-HDSQ)-20240621-RM-101724.jpg",
}

by_title = {c["title"].replace("File:", ""): c for c in cand}
credit = {}

for name, title in picks.items():
    c = by_title.get(title)
    if not c:
        print("missing", title)
        continue
    dest = f"public/photos/{name}.jpg"
    req = urllib.request.Request(c["url"], headers={"User-Agent": "HEMS-StudentProject/1.0 (educational)"})
    with urllib.request.urlopen(req, timeout=90) as r, open(dest, "wb") as f:
        f.write(r.read())
    credit[name] = {
        "title": title,
        "artist": c["artist"].strip(),
        "license": c["lic"],
        "page": c["page"],
    }
    print(f"{name}: {os.path.getsize(dest)//1024} KB")

json.dump(credit, open("public/photos/credits.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
