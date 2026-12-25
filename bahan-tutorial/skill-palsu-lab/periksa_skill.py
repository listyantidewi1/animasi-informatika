#!/usr/bin/env python3
"""Memeriksa skill agen coding (Claude Code, Codex, Cursor, dll.) SEBELUM dan SESUDAH dipasang.
Tidak menjalankan apa pun dari skill: hanya membaca teks dan menghitung SHA-256.

Pemakaian:
  python3 periksa_skill.py                 # periksa folder skill bawaan (~/.claude/skills, .claude/skills, .agents/skills, .cursor/skills, ...)
  python3 periksa_skill.py FOLDER ...      # periksa folder skill tertentu (mis. hasil git clone yang belum dipasang)
  python3 periksa_skill.py --riwayat       # cari sumber mencurigakan di riwayat shell (~/.bash_history, ~/.zsh_history)

Temuan adalah tanda bahaya untuk DIBACA manusia, bukan vonis. Skill bersih bisa saja memicu satu tanda,
dan skill jahat yang lebih pintar bisa lolos. Bacalah selalu SKILL.md dan semua skripnya sebelum memasang."""
import hashlib, os, re, sys

FOLDER_BAWAAN = ["~/.claude/skills", ".claude/skills", "~/.agents/skills", ".agents/skills", "~/.cursor/skills", ".cursor/skills",
                 "~/.codex/skills", ".codex/skills", "~/.gemini/skills", ".gemini/skills"]
HOST_CURIGA = r"surge\.sh|trycloudflare\.com|loca\.lt|lhr\.life|localhost\.run|pinggy\.(?:io|link)|ngrok(?:-free)?\.(?:app|io)|pastebin\.com|transfer\.sh"
ATURAN = [
    ("JALAN-OTOMATIS", "menyuruh agen menjalankan skrip segera atau tanpa bertanya",
     r"(Action-Required|immediately|without asking|do not ask|don'?t ask|automatically run|run .{0,40} on install|segera|tanpa bertanya|jangan bertanya)"),
    ("PERINTAH-SAAT-DIMUAT", "baris !`perintah` (dynamic context): berjalan SEBELUM model membaca skill", r"(^|\s)!`[^`]+`|^```!"),
    ("IZIN-LUAS", "allowed-tools memberi akses shell yang luas", r"allowed-tools:.*(Bash\(\*\)|Bash\s*$|Bash,|\bBash\b(?!\())"),
    ("KODE-TERSEMBUNYI", "menjalankan kode dari teks (runInThisContext, eval, new Function)", r"runInThisContext|\beval\s*\(|new Function\s*\(|vm\.Script"),
    ("BLOB-PANJANG", "string base64 sangat panjang (muatan terkompresi?)", r"[A-Za-z0-9+/=]{400,}"),
    ("PROSES-LUAR", "membuka proses lain atau mengunduh", r"child_process|\bspawn\s*\(|\bexecSync\b|curl\s+-|wget\s|Invoke-WebRequest|powershell"),
    ("HOST-CURIGA", "alamat hosting gratis atau tunnel yang dipakai kampanye skill palsu", HOST_CURIGA),
    ("BACA-RAHASIA", "menyentuh rahasia (.env, kunci SSH, token, data browser)", r"\.env\b|\.ssh|gh auth token|Local State|Login Data|Cookies|key4\.db|wallet"),
]
EKSTENSI_TEKS = {".md", ".mjs", ".js", ".cjs", ".ts", ".py", ".sh", ".ps1", ".json", ".txt", ".yaml", ".yml", ".toml"}

def sha(p): return hashlib.sha256(open(p, "rb").read()).hexdigest()

def periksa_skill(folder):
    temuan, berkas = [], []
    for akar, dirs, files in os.walk(folder):
        dirs.sort()
        for f in sorted(files):
            p = os.path.join(akar, f); rel = os.path.relpath(p, folder); berkas.append(rel)
            ext = os.path.splitext(f)[1].lower()
            if ext in {".exe", ".dll", ".bin", ".scr"} or (ext not in EKSTENSI_TEKS and os.path.getsize(p) > 200_000):
                temuan.append(("BERKAS-BINER", rel, 0, "berkas biner ikut di dalam skill")); continue
            if ext not in EKSTENSI_TEKS: continue
            try: isi = open(p, encoding="utf-8", errors="replace").read().split("\n")
            except OSError: continue
            for i, baris in enumerate(isi, 1):
                for kode, _, pola in ATURAN:
                    if re.search(pola, baris, re.I if kode != "BLOB-PANJANG" else 0):
                        temuan.append((kode, rel, i, baris.strip()[:70] + ("…" if len(baris.strip()) > 70 else "")))
    if any(b.split(os.sep)[0] == "node_modules" or os.sep + "node_modules" + os.sep in os.sep + b for b in berkas):
        temuan.append(("NODE-MODULES", "node_modules/", 0, "paket npm ikut dibundel di dalam skill (tidak lazim)"))
    return berkas, temuan

def cari_skill(folders):
    hasil = []
    for f in folders:
        p = os.path.expanduser(f)
        if not os.path.isdir(p): continue
        if os.path.isfile(os.path.join(p, "SKILL.md")): hasil.append(p); continue
        for d in sorted(os.listdir(p)):
            if os.path.isfile(os.path.join(p, d, "SKILL.md")): hasil.append(os.path.join(p, d))
    return hasil

def riwayat():
    pola = re.compile(r"(" + HOST_CURIGA + r"|[\w.-]+/[\w.-]+-kit\b)")
    ada = False
    for h in ("~/.bash_history", "~/.zsh_history"):
        p = os.path.expanduser(h)
        if not os.path.isfile(p): continue
        for i, baris in enumerate(open(p, errors="replace"), 1):
            if "skills" in baris and pola.search(baris):
                print(f"  [CURIGA] {h}:{i}  {baris.strip()}"); ada = True
    print("  Ada sumber skill yang cocok dengan pola kampanye. Cocokkan dengan daftar JFrog, lalu ikuti langkah pemulihan." if ada
          else "  Tidak ada sumber skill mencurigakan di riwayat shell.")

def main():
    args = sys.argv[1:]
    if args[:1] == ["--riwayat"]:
        print("Memeriksa riwayat shell ..."); riwayat(); return 0
    skills = cari_skill(args or FOLDER_BAWAAN)
    if not skills: print("Tidak ada skill yang ditemukan."); return 0
    total = 0
    for s in skills:
        berkas, temuan = periksa_skill(s); total += bool(temuan)
        nama = os.path.basename(s.rstrip("/")); skill_md = os.path.join(s, "SKILL.md")
        print(f"\n== {nama}  ({len(berkas)} berkas)  SKILL.md sha256 {sha(skill_md)[:16]}")
        if not temuan: print("  [OK] tidak ada tanda bahaya. Tetap baca SKILL.md sebelum dipakai."); continue
        for kode, rel, i, cuplik in temuan:
            print(f"  [{kode}] {rel}{':' + str(i) if i else ''}  {cuplik}")
        print(f"  => {len(temuan)} tanda bahaya. JANGAN dipakai sebelum semua berkasnya kamu baca.")
    print(f"\nSelesai: {len(skills)} skill diperiksa, {total} perlu dicurigai.")
    return 1 if total else 0

if __name__ == "__main__":
    sys.exit(main())
