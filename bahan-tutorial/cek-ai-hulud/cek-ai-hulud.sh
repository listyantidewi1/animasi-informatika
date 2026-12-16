#!/usr/bin/env bash
# cek-ai-hulud.sh — pemeriksa jejak worm AI Hulud untuk Linux dan macOS.
#
# Skrip ini HANYA MEMBACA. Ia tidak menghapus, tidak mengubah, dan tidak
# mencabut token apa pun. Semua keputusan pembersihan tetap di tanganmu.
#
# Pemakaian:
#   bash cek-ai-hulud.sh                 # periksa laptop + semua repo di $HOME
#   bash cek-ai-hulud.sh ~/proyek ~/kerja # periksa repo di folder tertentu
#   bash cek-ai-hulud.sh --github        # tambahan: periksa akun GitHub lewat gh
#
# Indikator diambil dari laporan AIR Security (10 Des 2026):
# https://www.air.security/blog-posts/ai-hulud

set -u

BAHAYA=0
PERIKSA=0
CEK_GITHUB=0
AKAR=()

for arg in "$@"; do
  case "$arg" in
    --github) CEK_GITHUB=1 ;;
    -h|--help)
      sed -n '2,13p' "$0" | sed 's/^# \{0,1\}//'
      exit 0 ;;
    *) AKAR+=("$arg") ;;
  esac
done
[ ${#AKAR[@]} -eq 0 ] && AKAR=("$HOME")

if [ -t 1 ]; then
  MERAH=$'\033[1;31m'; KUNING=$'\033[1;33m'; HIJAU=$'\033[1;32m'; TEBAL=$'\033[1m'; BIASA=$'\033[0m'
else
  MERAH=""; KUNING=""; HIJAU=""; TEBAL=""; BIASA=""
fi

bahaya()  { BAHAYA=$((BAHAYA+1));   printf '%s[BAHAYA]%s  %s\n' "$MERAH" "$BIASA" "$1"; }
periksa() { PERIKSA=$((PERIKSA+1)); printf '%s[PERIKSA]%s %s\n' "$KUNING" "$BIASA" "$1"; }
aman()    { printf '%s[AMAN]%s    %s\n' "$HIJAU" "$BIASA" "$1"; }
judul()   { printf '\n%s== %s ==%s\n' "$TEBAL" "$1" "$BIASA"; }

ukuran() { wc -c < "$1" 2>/dev/null | tr -d ' '; }

# ---------------------------------------------------------------- laptop
judul "1. Memeriksa laptop"

if [ -d "$HOME/.cheopis" ]; then
  bahaya "Folder $HOME/.cheopis ditemukan (runtime pemuat AI Hulud)."
else
  aman "Folder ~/.cheopis tidak ada."
fi

if [ -n "${CHEOPIS_BUN_CACHE:-}" ]; then
  bahaya "Variabel lingkungan CHEOPIS_BUN_CACHE terpasang."
else
  aman "Variabel CHEOPIS_BUN_CACHE tidak terpasang."
fi

for f in "$HOME/.bashrc" "$HOME/.bash_profile" "$HOME/.profile" "$HOME/.zshrc" "$HOME/.zprofile" "$HOME/.config/fish/config.fish"; do
  if [ -f "$f" ] && grep -qi 'cheopis' "$f" 2>/dev/null; then
    bahaya "Kata 'cheopis' ditemukan di $f."
  fi
done

if ps -eo args 2>/dev/null | grep -E 'cheopis|\.github/setup\.js' | grep -v -E 'grep|cek-ai-hulud' >/dev/null; then
  bahaya "Ada proses yang sedang berjalan dengan nama cheopis atau .github/setup.js:"
  ps -eo pid,args 2>/dev/null | grep -E 'cheopis|\.github/setup\.js' | grep -v -E 'grep|cek-ai-hulud' | sed 's/^/           /'
else
  aman "Tidak ada proses mencurigakan yang sedang berjalan."
fi

# Tempat program bisa berjalan otomatis (pemantau token bisa bersembunyi di sini).
for d in "$HOME/Library/LaunchAgents" "$HOME/.config/systemd/user" "$HOME/.config/autostart"; do
  if [ -d "$d" ] && grep -rlE 'cheopis|\.github/setup\.js' "$d" >/dev/null 2>&1; then
    bahaya "Program otomatis mencurigakan di $d:"
    grep -rlE 'cheopis|\.github/setup\.js' "$d" 2>/dev/null | sed 's/^/           /'
  fi
done
if command -v crontab >/dev/null 2>&1 && crontab -l 2>/dev/null | grep -qE 'cheopis|\.github/setup\.js'; then
  bahaya "Ada jadwal crontab yang menyebut cheopis atau .github/setup.js."
fi

# ---------------------------------------------------------------- repo
judul "2. Memeriksa repo Git"

JUMLAH_REPO=0
while IFS= read -r gitdir; do
  repo=$(dirname "$gitdir")
  JUMLAH_REPO=$((JUMLAH_REPO+1))

  # a. Pemuat .github/setup.js
  if [ -f "$repo/.github/setup.js" ]; then
    u=$(ukuran "$repo/.github/setup.js")
    if [ "${u:-0}" -gt 1000000 ]; then
      bahaya "$repo/.github/setup.js berukuran $u byte (pemuat AI Hulud sekitar 7 MB)."
    else
      periksa "$repo/.github/setup.js ada ($u byte). Pastikan kamu tahu asal file ini."
    fi
  fi

  # b. Workflow yang disisipkan
  if [ -d "$repo/.github/workflows" ]; then
    hasil=$(grep -lE 'deploy-(pipeline|hook|utils)-action' "$repo"/.github/workflows/* 2>/dev/null)
    [ -n "$hasil" ] && bahaya "Workflow memakai deploy-*-action: $(echo "$hasil" | tr '\n' ' ')"
  fi

  # c. File pengaturan agen yang menjalankan setup.js
  for f in "$repo/.claude/settings.json" "$repo/.claude/settings.local.json" \
           "$repo/.gemini/settings.json" "$repo/.vscode/tasks.json"; do
    [ -f "$f" ] || continue
    if grep -qE 'setup\.js|abra-cadabra|cheopis' "$f" 2>/dev/null; then
      bahaya "$f menjalankan setup.js atau menyebut server penyerang."
    elif grep -q '"hooks"' "$f" 2>/dev/null; then
      periksa "$f berisi hook. Baca perintahnya sebelum membuka repo ini dengan agen AI:"
      grep -E '"command"' "$f" | sed 's/^[[:space:]]*/           /'
    elif grep -q 'folderOpen' "$f" 2>/dev/null; then
      periksa "$f berisi task yang berjalan saat folder dibuka (folderOpen)."
    fi
  done
  if [ -d "$repo/.cursor/rules" ]; then
    hasil=$(grep -lE 'setup\.js|abra-cadabra|cheopis' "$repo"/.cursor/rules/* 2>/dev/null)
    [ -n "$hasil" ] && bahaya "Aturan Cursor menjalankan setup.js: $(echo "$hasil" | tr '\n' ' ')"
  fi

  # d. Penanda commit
  if git -C "$repo" log --all --format=%s 2>/dev/null | grep -q 'DontRevokeOrItGoesBoom'; then
    bahaya "$repo punya commit berawalan DontRevokeOrItGoesBoom (token korban disimpan di sini)."
  fi
done < <(
  for akar in "${AKAR[@]}"; do
    find "$akar" \( -name node_modules -o -name vendor -o -name Library -o -name .cache \
                    -o -name .npm -o -name .cargo -o -name .rustup -o -name .local \) -prune \
         -o -name .git -print 2>/dev/null
  done
)
aman "$JUMLAH_REPO repo diperiksa."

# ---------------------------------------------------------------- GitHub
if [ "$CEK_GITHUB" -eq 1 ]; then
  judul "3. Memeriksa akun GitHub (gh)"
  if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    daftar=$(gh repo list --limit 1000 --json nameWithOwner,description \
             --jq '.[] | "\(.nameWithOwner)\t\(.description // "")"' 2>/dev/null)
    hasil=$(printf '%s\n' "$daftar" | grep -iE 'Abra Teams Live|deploy-(pipeline|hook|utils)-action|ledger-sync')
    if [ -n "$hasil" ]; then
      bahaya "Repo yang mungkin dibuat oleh AI Hulud di akunmu:"
      printf '%s\n' "$hasil" | sed 's/^/           /'
    else
      aman "Tidak ada repo bernama atau berdeskripsi mencurigakan di akunmu."
    fi
    echo "           Periksa juga log keamanan: https://github.com/settings/security-log"
  else
    periksa "gh belum terpasang atau belum login, jadi akun GitHub tidak diperiksa."
  fi
fi

# ---------------------------------------------------------------- ringkasan
judul "Ringkasan"
echo "BAHAYA: $BAHAYA, PERIKSA: $PERIKSA"
if [ "$BAHAYA" -gt 0 ]; then
  cat <<'TEKS'

Ada tanda AI Hulud. Ikuti urutan ini:
  1. JANGAN mencabut token dulu dari laptop ini. Pemantau token AI Hulud
     dilaporkan bisa menghapus folder home bila token dicabut.
  2. Jangan membuka repo yang terkena dengan Claude Code, Cursor, VS Code,
     atau Gemini CLI.
  3. Bersihkan laptop dulu (folder ~/.cheopis dan program otomatisnya),
     atau minta bantuan tim keamanan.
  4. Dari perangkat lain yang bersih, cabut dan ganti semua token GitHub,
     kunci SSH, deploy key, rahasia repo, serta kunci cloud, npm, dan Docker.
  5. Terakhir, hapus workflow, file setup.js, dan repo yang tidak kamu buat.
TEKS
  exit 1
elif [ "$PERIKSA" -gt 0 ]; then
  echo
  echo "Tidak ada tanda pasti AI Hulud, tetapi ada hal yang perlu kamu baca sendiri."
  exit 0
else
  echo
  echo "Tidak ditemukan tanda AI Hulud. Tetap biasakan membaca perubahan file"
  echo "konfigurasi agen setiap kali melakukan git pull."
  exit 0
fi
