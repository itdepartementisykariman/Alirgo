"""Bangun ulang ERD-*.drawio dari blok erDiagram di DOC-06 / DOC-20.
Tata letak meniru generator asli (Build-ErdDrawio.ps1): grid, lebar 280, jarak kolom 400, jarak baris 70.
Pemakaian (dari folder DOC): python3 -I tools/build_erd_drawio.py <file .md> <file .drawio keluaran> <timestamp ISO>"""
import re, sys, math
from xml.sax.saxutils import escape
sys.path.insert(0, __import__("os").path.dirname(__file__))
from parse_erd import REL, ENT, ATTR, CARD

ARROW = {"1": "ERmandOne", "0..1": "ERzeroToOne", "0..N": "ERzeroToMany", "1..N": "ERoneToMany"}
ESTYLE = ("swimlane;fontStyle=1;childLayout=stackLayout;horizontal=1;startSize=28;horizontalStack=0;resizeParent=1;"
          "resizeParentMax=0;resizeLast=0;collapsible=1;marginBottom=0;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;align=center;")
ASTYLE = ("text;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;spacingLeft=6;spacingRight=4;overflow=hidden;"
          "rotatable=0;points=[[0,0.5],[1,0.5]];portConstraint=eastwest;fontFamily=Consolas;fontSize=11;html=1;")
RSTYLE = ("edgeStyle=entityRelationEdgeStyle;html=1;fontSize=10;startArrow={s};endArrow={e};startFill=0;endFill=0;rounded=0;"
          "strokeColor=#555555;labelBackgroundColor=#ffffff;")

def blocks(path):
    lines = open(path, encoding="utf-8").read().split("\n")
    heading, i, out = None, 0, []
    while i < len(lines):
        h = re.match(r'^#{2,4}\s+(.*)$', lines[i])
        if h:
            heading = h.group(1).strip()
        if lines[i].strip() == "```mermaid" and i + 1 < len(lines) and lines[i + 1].strip() == "erDiagram":
            order, attrs, rels, cur = [], {}, [], None
            i += 2
            while not lines[i].strip().startswith("```"):
                s = lines[i]
                if cur:
                    if s.strip() == "}":
                        cur = None
                    else:
                        m = ATTR.match(s)
                        if m:
                            attrs[cur].append(((m.group(3) or "").replace(" ", ""), m.group(2), m.group(1)))
                else:
                    m, r = ENT.match(s), REL.match(s)
                    if m:
                        cur = m.group(1); attrs[cur] = []
                        if cur not in order: order.append(cur)
                    elif r:
                        a, lc, _, rc, b, lab = r.groups()
                        rels.append((a, b, CARD[lc], CARD[rc], lab.strip()))
                        for x in (a, b):
                            if x not in order: order.append(x)
                i += 1
            out.append((heading, order, attrs, rels))
        i += 1
    return out

def build(md, ts):
    parts = [f'<mxfile host="build_drawio.py" modified="{ts}" type="device">']
    for pi, (title, order, attrs, rels) in enumerate(blocks(md), 1):
        name = f"{pi:02d} {title}"[:63]
        n = len(order)
        cols = max(1, min(n, 5, int(round(math.sqrt(n))) + 1))
        cells = ['<mxCell id="0"/><mxCell id="1" parent="0"/>']
        ids, y, rowh = {}, 40, 0
        for ei, e in enumerate(order):
            c = ei % cols
            if c == 0 and ei > 0:
                y += rowh + 70; rowh = 0
            al = attrs.get(e, [])
            hgt = 28 + 20 * max(len(al), 1) + 6
            rowh = max(rowh, hgt)
            eid = f"p{pi}-e{ei}"; ids[e] = eid
            cells.append(f'<mxCell id="{eid}" value="{escape(e, {chr(34): "&quot;"})}" style="{ESTYLE}" vertex="1" parent="1">'
                         f'<mxGeometry x="{40 + 400 * c}" y="{y}" width="280" height="{hgt}" as="geometry"/></mxCell>')
            for ai, (k, an, at) in enumerate(al):
                val = escape(f"{k.ljust(7)}{an} : {at}", {chr(34): "&quot;"})
                bold = "fontStyle=1;" if k.startswith("PK") else ""
                cells.append(f'<mxCell id="{eid}-a{ai}" value="{val}" style="{ASTYLE}{bold}" vertex="1" parent="{eid}">'
                             f'<mxGeometry y="{28 + 20 * ai}" width="280" height="20" as="geometry"/></mxCell>')
        for ri, (a, b, lc, rc, lab) in enumerate(rels):
            cells.append(f'<mxCell id="p{pi}-r{ri}" value="{escape(lab, {chr(34): "&quot;"})}" style="{RSTYLE.format(s=ARROW[lc], e=ARROW[rc])}" '
                         f'edge="1" parent="1" source="{ids[a]}" target="{ids[b]}"><mxGeometry relative="1" as="geometry"/></mxCell>')
        parts.append(f'<diagram id="erd-{pi}" name="{escape(name, {chr(34): "&quot;"})}"><mxGraphModel dx="1400" dy="900" grid="1" gridSize="10" guides="1" '
                     f'tooltips="1" connect="1" arrows="1" fold="1" page="0" pageScale="1" math="0" shadow="0"><root>'
                     + "".join(cells) + "</root></mxGraphModel></diagram>")
    parts.append("</mxfile>")
    return "".join(parts)

if __name__ == "__main__":
    open(sys.argv[2], "w", encoding="utf-8").write(build(sys.argv[1], sys.argv[3]))
