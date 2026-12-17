"""Membuat skenario-laptop.json dari PROMPT.md, supaya teks yang diketik di rekaman sama persis dengan PROMPT.md.
python3 buat_skenario.py   ->  skenario-laptop.json"""
import json, os, re

DIR = os.path.dirname(os.path.abspath(__file__))
PROMPT_MD = os.path.join(DIR, "..", "..", "..", "..", "bahan-tutorial", "claude-code-pemula", "PROMPT.md")
md = open(PROMPT_MD, encoding="utf-8").read()
P = {}
for m in re.finditer(r"^## Prompt (\d+)[^\n]*\n+```text\n(.*?)\n```", md, re.S | re.M):
    P[int(m.group(1))] = m.group(2).strip()
assert sorted(P) == list(range(1, 8)), P.keys()

IDLE = {"tunggu": "idle", "diam": 5000, "maks": 1500000}
langkah = [
    # contoh galat "not recognized" yang ASLI: PATH sesi ini sengaja dipersempit sebentar, lalu dipulihkan (yang tampil di video
    # hanya baris claude --version dan pesan galatnya; layar dibersihkan sesudahnya)
    {"ketik": "$env:Path = 'C:\\Windows\\System32;C:\\Windows'", "enter": True}, {"jeda": 1500}, {"ketik": "cls", "enter": True}, {"jeda": 1200},
    {"tanda": "b2_galat"}, {"ketik": "claude --version", "enter": True}, {"jeda": 4000},
    {"ketik": "$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')", "enter": True},
    {"jeda": 1500}, {"ketik": "cls", "enter": True}, {"jeda": 1200},
    {"tanda": "b2_versi"}, {"ketik": "claude --version", "enter": True}, {"jeda": 3000},
    {"tanda": "b3_folder"}, {"ketik": "mkdir C:\\belajar\\warung-bu-tini", "enter": True}, {"jeda": 2500},
    {"ketik": "cd C:\\belajar\\warung-bu-tini", "enter": True}, {"jeda": 2000},
    {"tanda": "b3_claude"}, {"ketik": "claude", "enter": True},
    {"tunggu": "idle", "diam": 6000, "maks": 120000}, {"layar": "sambutan"}, {"jeda": 4000},
    {"tanda": "b4_p1"}, {"ketik": P[1], "enter": True}, IDLE, {"layar": "p1"}, {"jeda": 5000},
    {"tanda": "b4_garis_miring"}, {"ketik": "/"}, {"jeda": 4000}, {"layar": "menu_garis_miring"}, {"tombol": "backspace", "jeda": 1500},
    {"tanda": "b4_mode"},
    {"tombol": "shift+tab", "jeda": 3000}, {"layar": "mode1"},
    {"tombol": "shift+tab", "jeda": 3000}, {"layar": "mode2"},
    {"tombol": "shift+tab", "jeda": 3000}, {"layar": "mode3"},
    {"tombol": "shift+tab", "jeda": 3000}, {"layar": "mode4"},
    {"tanda": "b5_plan"},
    {"tombol": "shift+tab", "jeda": 1500}, {"tombol": "shift+tab", "jeda": 1500}, {"tombol": "shift+tab", "jeda": 2500},
    {"tunggu": "teks", "pola": "plan mode on", "maks": 5000}, {"layar": "mode_plan"},
    {"tanda": "b5_p2"}, {"ketik": P[2], "enter": True}, IDLE, {"layar": "rencana"}, {"jeda": 6000},
    {"tanda": "b6_setuju"}, {"izin": "ya-lalu-semua"}, {"pilih": "manually approve", "jeda": 2000}, IDLE, {"layar": "tahap1"}, {"salin": "tahap1"}, {"jeda": 4000},
    {"tanda": "b6_buka"}, {"izin": "ya"}, {"ketik": P[3], "enter": True}, IDLE, {"layar": "buka"}, {"jeda": 3000},
    {"tanda": "b7_p4"}, {"ketik": P[4], "enter": True}, IDLE, {"layar": "tahap2"}, {"salin": "tahap2"}, {"jeda": 4000},
    {"tanda": "b8_p5"}, {"ketik": P[5], "enter": True}, IDLE, {"layar": "tahap3"}, {"salin": "tahap3"}, {"jeda": 4000},
    {"tanda": "b9_init"}, {"ketik": "/init", "enter": True}, IDLE, {"layar": "init"}, {"salin": "tahap4"}, {"jeda": 4000},
    {"tanda": "b10_git"}, {"ketik": P[6], "enter": True}, IDLE, {"layar": "git"}, {"jeda": 4000},
    {"tanda": "b10_ungu"}, {"ketik": P[7], "enter": True}, IDLE, {"layar": "ungu"}, {"salin": "tahap5_ungu"}, {"jeda": 4000},
    {"tanda": "b10_rewind"}, {"ketik": "/rewind", "enter": True}, {"jeda": 4000}, {"layar": "rewind1"},
    # Pengawas memeriksa layar rewind1 dan, bila perlu, mengirim langkah lewat berkas .kontrol.
    {"tombol": "atas", "jeda": 2500}, {"layar": "rewind2"}, {"tombol": "enter", "jeda": 3500}, {"layar": "rewind3"},
    {"pilih": "Restore code and conversation", "jeda": 4000}, {"tunggu": "idle", "diam": 4000, "maks": 60000}, {"layar": "rewind4"},
    {"salin": "tahap6_kembali"}, {"jeda": 3000},
    {"tanda": "b11_usage"}, {"ketik": "/usage", "enter": True}, {"jeda": 6000}, {"layar": "usage"}, {"tombol": "esc", "jeda": 2000},
    {"tanda": "b11_keluar"}, {"ketik": "/exit", "enter": True}, {"jeda": 3000},
]
sk = {
    "cols": 100, "rows": 30,
    "shell": "powershell.exe", "args": ["-NoLogo", "-NoProfile"],
    "cwd": "C:\\belajar",
    "buangEnvClaude": True,
    "env": {"CLAUDE_CONFIG_DIR": "C:\\belajar\\.claude-rekam"},
    "izin": "tanya",
    "penangan": [
        {"nama": "tema", "pola": "Choose the text style", "tombol": ["bawah", "enter"], "jeda": 3000},
        {"nama": "login", "pola": "Select login method", "henti": True},
        {"nama": "kunci_api", "pola": "Do you want to use this API key", "pilih": "No", "jeda": 1500},
        {"nama": "catatan_keamanan", "pola": "Press Enter to continue", "tombol": "enter", "jeda": 3000, "maks": 3},
        {"nama": "percaya", "pola": "trust (this folder|the files)", "pilih": "Yes", "jeda": 4000},
        {"nama": "pengaturan_terminal", "pola": "terminal setup", "pilih": "No", "jeda": 1500},
    ],
    "langkah": langkah,
}
json.dump(sk, open(os.path.join(DIR, "skenario-laptop.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("skenario-laptop.json:", len(langkah), "langkah;", sum(len(v) for v in P.values()), "karakter prompt")
