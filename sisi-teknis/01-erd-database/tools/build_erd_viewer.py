"""Bangun ulang data tertanam ERD-Viewer.html dari DOC-06 + DOC-20.
Pemakaian (dari folder DOC): python3 -I tools/build_erd_viewer.py . <versi> <waktu build>, mis. "Accounting 0.7 + Operasional 0.2.1" "9 Dec 2026 10:00"."""
import json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from parse_erd import parse

def enc(D):
    x = json.dumps(D, ensure_ascii=True, separators=(",", ":"))
    return x.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")

doc = pathlib.Path(sys.argv[1])
f = doc / "ERD-Viewer.html"
t = f.read_text(encoding="utf-8")
s = t.index("const DATA = ") + len("const DATA = ")
old, end = json.JSONDecoder().raw_decode(t[s:])
assert enc(old) == t[s:s + end], "format serialisasi tidak cocok dengan file lama"
N = parse([str(doc / "DOC-06_ERD_Accounting-Data-Model.md"), str(doc / "DOC-20_ERD-OPS_Operations-Data-Model.md")])
new = {"version": sys.argv[2], "built": sys.argv[3], "areas": N["areas"], "entities": N["entities"]}
f.write_text(t[:s] + enc(new) + t[s + end:], encoding="utf-8")
print("entities", len(N["entities"]), "areas", len(N["areas"]))
