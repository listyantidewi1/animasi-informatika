"""naskah.py -> naskah_<EP>.json (format alat SiAntre: [{no, teks}])"""
import json, sys, os
sys.path.insert(0, "/home/user/kurir-prod"); import naskah as N
for ep in N.URUT:
    json.dump([{"no": i + 1, "teks": b["teks"]} for i, b in enumerate(N.N[ep])], open(f"/home/user/kurir-prod/naskah_{ep}.json", "w"), ensure_ascii=False, indent=0)
print("ok", len(N.URUT))
