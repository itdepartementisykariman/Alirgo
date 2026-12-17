"""Parse mermaid erDiagram blocks di DOC-06 dan DOC-20 menjadi struktur DATA (areas + entities)."""
import re, json, sys
CARD = {"||": "1", "|o": "0..1", "o|": "0..1", "}o": "0..N", "o{": "0..N", "}|": "1..N", "|{": "1..N"}
REL = re.compile(r'^\s*([A-Za-z0-9_]+)\s+([|}o][|o])(--|\.\.)([|o{][|{o])\s+([A-Za-z0-9_]+)\s*:\s*"?([^"\n]*)"?\s*$')
ENT = re.compile(r'^\s*([A-Za-z0-9_]+)\s*\{\s*$')
ATTR = re.compile(r'^\s*(\S+)\s+(\S+)(?:\s+((?:PK|FK|UK)(?:\s*,\s*(?:PK|FK|UK))*))?(?:\s+"([^"]*)")?\s*$')

def parse(paths):
    areas, ents = [], {}
    for path in paths:
        lines = open(path, encoding="utf-8").read().split("\n")
        heading = None
        i = 0
        while i < len(lines):
            l = lines[i]
            h = re.match(r'^#{2,4}\s+(.*)$', l)
            if h:
                heading = h.group(1).strip()
            if l.strip() == "```mermaid" and i + 1 < len(lines) and lines[i + 1].strip() == "erDiagram":
                area = {"title": heading, "entities": [], "rels": []}
                ai = len(areas)
                i += 2
                cur = None
                while not lines[i].strip().startswith("```"):
                    s = lines[i]
                    if cur:
                        if s.strip() == "}":
                            cur = None
                        else:
                            m = ATTR.match(s)
                            if m:
                                ents[cur]["_cand"][-1].append({"t": m.group(1), "n": m.group(2), "k": (m.group(3) or "").replace(" ", ""), "c": m.group(4) or ""})
                    else:
                        m = ENT.match(s)
                        r = REL.match(s)
                        if m:
                            cur = m.group(1)
                            e = ents.setdefault(cur, {"attrs": [], "areas": []})
                            # bila entitas didefinisikan di beberapa diagram, definisi terlengkap yang dipakai
                            e.setdefault("_cand", []).append([])
                            if cur not in area["entities"]:
                                area["entities"].append(cur)
                        elif r:
                            a, lc, _, rc, b, lab = r.groups()
                            area["rels"].append({"a": a, "b": b, "lc": CARD[lc], "rc": CARD[rc], "label": lab.strip()})
                            for x in (a, b):
                                if x not in area["entities"]:
                                    area["entities"].append(x)
                    i += 1
                for x in area["entities"]:
                    e = ents.setdefault(x, {"attrs": [], "areas": []})
                    if ai not in e["areas"]:
                        e["areas"].append(ai)
                areas.append(area)
            i += 1
    for e in ents.values():
        cands = e.pop("_cand", [])
        if cands:
            e["attrs"] = max(cands, key=len)
    return {"areas": areas, "entities": ents}

if __name__ == "__main__":
    print(json.dumps(parse(sys.argv[1:]), ensure_ascii=False)[:500])
