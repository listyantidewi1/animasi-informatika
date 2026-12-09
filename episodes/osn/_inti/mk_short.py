"""python3 osn/_inti/mk_short.py ONxx spec.json : bikin ONxx/short/script.json + salin mp3 beat sumber"""
import json, os, shutil, sys
ep, spec = sys.argv[1], json.load(open(sys.argv[2]))
R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ep); S = json.load(open(R + "/script.json")); B = {b["id"]: b for b in S["beats"]}
os.makedirs(R + "/short/suara_in/suara", exist_ok=True); os.makedirs(R + "/short/tts-kit", exist_ok=True)
shutil.copy(R + "/tts-kit/suara.json", R + "/short/tts-kit/suara.json")
osn = dict(S["osn"]); osn.update(spec.get("osn", {}))
beats = []
for i, x in enumerate(spec["beats"]):
    bid = f"h{i+1}"
    if "src" in x:
        b = {"id": bid, "seg": 0, "src": x["src"], "scene": "src", "text": B[x["src"]]["text"], "hold": x.get("hold", 0.5), "crop": x["crop"]}
        shutil.copy(f"{R}/suara_in/suara/{x['src']}.mp3", f"{R}/short/suara_in/suara/{bid}.mp3")
    elif x["scene"] == "hitung":
        b = {"id": bid, "seg": 0, "scene": "hitung", "text": "", "hold": 4.2, "countdown": 5}
        shutil.copy(f"{R}/suara_in/suara/bab3.mp3", f"{R}/short/suara_in/suara/{bid}.mp3")
    else:
        b = {"id": bid, "seg": 0, "scene": "ajak", "text": x["text"], "hold": 3.0}
    beats.append(b)
out = {"episode": ep, "title": S["title"], "kind": "osn", "tanpa_waktu_baca": True, "osn": osn, "hook": spec["hook"], "tanya": spec["tanya"],
       "ajak": [S["title"], "Soal OSN-K Informatika SMA"], "kredit": spec["kredit"], "segments": ["Short"], "beats": beats}
json.dump(out, open(R + "/short/script.json", "w"), ensure_ascii=False, indent=1); print("ok", len(beats))
