# Rekaman terminal SUSUNAN untuk langkah yang tidak boleh diulang di laptop Bu Dewi (memasang ulang Claude Code saat sesi
# Remote Control sedang memakai claude.exe bisa merusak pemasangannya). Teks dan warnanya disalin dari keluaran ASLI:
#  - install.ps1 (diunduh 17 Des 2026): "Setting up Claude Code...", lalu keluaran `claude install`, lalu "✅ Installation complete!"
#  - keluaran `claude install` v2.1.351 direkam di container cloud 17 Des 2026 (urutan ANSI-nya disalin apa adanya; hanya
#    lokasi ~/.local/bin/claude diganti lokasi Windows C:\Users\Rani\.local\bin\claude.exe)
#  - spanduk Windows PowerShell 5.1 dan warna PSReadLine bawaan (perintah kuning, operator abu-abu)
# Keluaran: asciicast v2 di folder sintetis/, lalu ubah dengan layar_cast.mjs.
import json, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sintetis"); os.makedirs(D, exist_ok=True)
SPANDUK = ("Windows PowerShell\r\nCopyright (C) Microsoft Corporation. All rights reserved.\r\n\r\n"
           "Install the latest PowerShell for new features and improvements! https://aka.ms/PSWindows\r\n\r\n")
PROMPT = "PS C:\\Users\\Rani> "

class Cast:
    def __init__(s): s.t = 0.0; s.ev = []; s.tanda = {}
    def o(s, d, jeda=0.0): s.t += jeda; s.ev.append([round(s.t, 3), "o", d])
    def m(s, nama): s.ev.append([round(s.t, 3), "m", nama])
    def ketik(s, teks, warnai=None, cps=9.0):
        """Ketik huruf demi huruf; PSReadLine mewarnai ulang token, jadi tiap huruf ditulis dengan warna token-nya."""
        for i, ch in enumerate(teks): s.o((warnai(i) if warnai else "") + ch + ("\x1b[0m" if warnai else ""), 1.0 / cps)
    def simpan(s, nama, cols=100, rows=30):
        with open(os.path.join(D, nama + ".cast"), "w") as f:
            f.write(json.dumps({"version": 2, "width": cols, "height": rows, "env": {"TERM": "xterm-256color", "SHELL": "powershell"}}) + "\n")
            for e in s.ev: f.write(json.dumps(e, ensure_ascii=False) + "\n")
        print(nama, f"{s.t:.1f} dtk", len(s.ev), "kejadian")

def warna_ps(teks, perintah=(), operator="|"):
    """Warna PSReadLine: kata perintah kuning terang (93), operator abu-abu (90), argumen putih."""
    peta = [""] * len(teks); i = 0
    for kata in teks.split(" "):
        j = i + len(kata)
        for k in range(i, j): peta[k] = "\x1b[93m" if kata in perintah else "\x1b[90m" if (kata == operator or kata.startswith("-")) else "\x1b[0m"
        if j < len(teks): peta[j] = "\x1b[0m"
        i = j + 1
    return lambda k: peta[k]

# ---------- 1. memasang (bab 2) ----------
c = Cast(); c.o(SPANDUK + PROMPT, 0.2); c.m("siap")
CMD = "irm https://claude.ai/install.ps1 | iex"
c.o("", 1.0); c.m("ketik"); c.ketik(CMD, warna_ps(CMD, ("irm", "iex"))); c.m("enter"); c.o("\r\n", 0.8)
c.m("unduh")            # pemasang diunduh: layar diam (aslinya puluhan detik, di video dipercepat)
c.o("Setting up Claude Code...\r\n", 9.0); c.m("pasang")
c.o("\r\n\x1b[38;5;174mChecking installation…\x1b[39m\r\n", 1.2)
c.o("\x1b[1A\x1b[38;5;174mInstalling Claude Code native build latest…\x1b[39m\x1b[K\r\n", 1.6)
c.o("\x1b[1A\x1b[38;5;174mSetting up launcher and shell integration…\x1b[39m\x1b[K\r\n", 4.5)
c.o("\x1b[1A\x1b[38;5;114m✔ \x1b[1mClaude Code successfully installed!\x1b[22m\x1b[39m\x1b[K\r\n\r\n", 2.0); c.m("berhasil")
c.o("\x1b[3G\x1b[38;5;248mVersion:\x1b[12G\x1b[38;5;174m2.1.351\x1b[39m\r\n\r\n", 0.05)
c.o("\x1b[3G\x1b[38;5;248mLocation:\x1b[13G\x1b[38;5;231mC:\\Users\\Rani\\.local\\bin\\claude.exe\x1b[39m\r\n\r\n\r\n", 0.05)
c.o("\x1b[3G\x1b[38;5;248mNext:\x1b[9GRun\x1b[13G\x1b[38;5;174m\x1b[1mclaude\x1b[22m\x1b[38;5;248m to get started\x1b[39m\r\n", 0.05)
c.o("\r\n✅ Installation complete!\r\n\r\n" + PROMPT, 0.4); c.m("selesai"); c.o("", 4.0)
c.simpan("pasang")

# ---------- 2. jendela baru: cek versi (cadangan bila rekaman laptop gagal) ----------
c = Cast(); c.o(SPANDUK + PROMPT, 0.2); c.m("siap"); c.o("", 1.0); c.m("ketik")
c.ketik("claude --version", warna_ps("claude --version", ("claude",)))
c.m("enter"); c.o("\r\n", 0.6); c.o("2.1.351 (Claude Code)\r\n" + PROMPT, 1.2); c.m("selesai"); c.o("", 4.0)
c.simpan("versi")

# ---------- 3. folder proyek (cadangan pratinjau; video memakai rekaman laptop "utama") ----------
c = Cast(); P2 = "PS C:\\belajar> "; c.o(SPANDUK + P2, 0.2); c.m("siap"); c.o("", 1.0); c.m("b3_folder")
c.ketik("mkdir C:\\belajar\\warung-bu-tini", warna_ps("mkdir C:\\belajar\\warung-bu-tini", ("mkdir",)))
c.o("\r\n", 0.6)
c.o("\r\n\r\n    Directory: C:\\belajar\r\n\r\n\r\nMode                 LastWriteTime         Length Name\r\n"
    "----                 -------------         ------ ----\r\nd-----        17/12/2026     15.02                warung-bu-tini\r\n\r\n\r\n" + P2, 0.5)
c.o("", 1.5); c.m("b3_cd"); c.ketik("cd C:\\belajar\\warung-bu-tini", warna_ps("cd C:\\belajar\\warung-bu-tini", ("cd",)))
c.o("\r\nPS C:\\belajar\\warung-bu-tini> ", 0.6); c.m("selesai"); c.o("", 4.0)
c.simpan("folder")
