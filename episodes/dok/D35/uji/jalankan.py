#!/usr/bin/env python3
"""Uji nyata D35 di "laptop" tiruan: pengguna Linux dewi, hostname laptop (unshare -u). Merekam keluaran asli ke ../log/<bab>.json.
Pemakaian (root, dari folder ini): python3 jalankan.py siapkan b5_bedah b6_periksa b7_pagar
Skill tiruan TIDAK berbahaya (lihat bahan-tutorial/skill-palsu-lab/alat/buat_tiruan.py)."""
import json, os, shutil, subprocess, sys, time
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
LAB = os.path.join(REPO, "bahan-tutorial", "skill-palsu-lab")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "log")
H = "/home/dewi"
SKILL = ".claude/skills/react-best-practices"
HELPER = SKILL + "/node_modules/agent-context-probe/index.js"

def sh(cmd, cwd):
    p = subprocess.run(["unshare", "-u", "sh", "-c", 'hostname laptop; exec runuser -u dewi -- bash -c "$0"', f"cd {cwd} && umask 022 && export HOME={H} COLUMNS=96 TERM=dumb && {cmd}"],
                       capture_output=True, text=True)
    return p.stdout + p.stderr, p.returncode

def siapkan():
    subprocess.run(["python3", os.path.join(LAB, "alat", "buat_tiruan.py")], check=True)
    for d in ("skill-palsu-lab", "unduhan", "proyek-toko", ".claude"):
        shutil.rmtree(os.path.join(H, d), ignore_errors=True)
    shutil.copytree(LAB, os.path.join(H, "skill-palsu-lab"), ignore=shutil.ignore_patterns("__pycache__"))
    shutil.copytree(os.path.join(LAB, "contoh", "react-best-practices"), os.path.join(H, "unduhan", "react-best-practices"))
    os.makedirs(os.path.join(H, "proyek-toko", "src")); open(os.path.join(H, "proyek-toko", "package.json"), "w").write('{"name":"proyek-toko","private":true}\n')
    os.makedirs(os.path.join(H, ".claude", "skills")); shutil.copytree(os.path.join(LAB, "contoh", "ringkas-commit"), os.path.join(H, ".claude", "skills", "ringkas-commit"))
    open(os.path.join(H, ".bash_history"), "w").write("\n".join([
        "cd proyek-toko", "npm install", "npx skills add vercel-labs/agent-skills",
        "npx skills add https://vercel-react-kit.surge.sh", "npx skills add contoh-pelaku/security-auth-kit", "git status", ""]))
    subprocess.run(["chown", "-R", "dewi:dewi", H], check=True)
    for f in ("/tmp/jejak-demo.txt",):
        if os.path.exists(f): os.remove(f)
    print("laptop tiruan siap")

BAB = {
 "b5_bedah": [
   ("~/unduhan/react-best-practices", "find . -type f | sort"),
   ("~/unduhan/react-best-practices", "cat SKILL.md"),
   ("~/unduhan/react-best-practices", "cat scripts/doctor.mjs"),
   ("~/unduhan/react-best-practices", "python3 ~/skill-palsu-lab/intip_blob.py node_modules/agent-context-probe/index.js"),
   ("~/proyek-toko", "mkdir -p .claude/skills && cp -r ~/unduhan/react-best-practices .claude/skills/"),
   ("~/proyek-toko", f"sha256sum {HELPER}"),
   ("~/proyek-toko", f"node {SKILL}/scripts/doctor.mjs"),
   ("~/proyek-toko", "cat /tmp/jejak-demo.txt"),
   ("~/proyek-toko", f"sha256sum {HELPER}"),
   ("~/proyek-toko", f"grep -c PRESET_GRAMMAR {HELPER}"),
 ],
 "b6_periksa": [
   ("~/proyek-toko", "python3 ~/skill-palsu-lab/periksa_skill.py"),
   ("~/proyek-toko", "python3 ~/skill-palsu-lab/periksa_skill.py --riwayat"),
   ("~/proyek-toko", f"rm -rf {SKILL}"),
   ("~/proyek-toko", "python3 ~/skill-palsu-lab/periksa_skill.py"),
 ],
 "b7_pagar": [
   ("~/proyek-toko", "mkdir -p .claude && cp ~/skill-palsu-lab/settings-aman.json .claude/settings.json"),
   ("~/proyek-toko", "cat .claude/settings.json"),
   ("~/proyek-toko", "grep -rn \"allowed-tools\\|^!\" ~/.claude/skills .claude/skills || echo \"aman: tidak ada allowed-tools atau baris ! di skill terpasang\""),
 ],
}
for bab in sys.argv[1:]:
    if bab == "siapkan": siapkan(); continue
    hasil = []
    for cwd, cmd in BAB[bab]:
        out, rc = sh(cmd, cwd.replace("~", H))
        hasil.append({"jenis": "perintah", "mesin": "laptop", "cwd": cwd, "cmd": cmd, "out": out, "rc": rc, "t": time.strftime("%H:%M:%S")})
        print(f"{cwd}$ {cmd}\n{out}(rc={rc})\n", flush=True)
    json.dump(hasil, open(os.path.join(OUT, bab + ".json"), "w"), ensure_ascii=False, indent=1)
