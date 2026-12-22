#!/usr/bin/env bash
# cek-tes-coding.sh — periksa repository tes coding SEBELUM kamu menjalankannya.
#
# Skrip ini HANYA MEMBACA file. Ia tidak menjalankan npm, composer, pip,
# atau kode apa pun dari repository yang diperiksa.
#
# Pemakaian:
#   bash cek-tes-coding.sh                # periksa folder saat ini
#   bash cek-tes-coding.sh ~/tes-kerja    # periksa folder tertentu
#
# Label:
#   [BAHAYA]  pola yang sering dipakai tes coding palsu. Jangan jalankan dulu.
#   [PERIKSA] belum tentu jahat, tetapi baca sendiri perintahnya.
#   [AMAN]    pemeriksaan itu tidak menemukan apa-apa.
#
# Alat ini BUKAN antivirus. Hasil AMAN bukan jaminan repository itu aman.
# Dibuat untuk video @iTeachSWE tentang tes coding palsu (Desember 2026).

set -u

BAHAYA=0
PERIKSA=0
AKAR="${1:-.}"
case "$AKAR" in -h|--help) sed -n '2,17p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;; esac
if [ ! -d "$AKAR" ]; then echo "Folder tidak ditemukan: $AKAR"; exit 2; fi
AKAR="$(cd "$AKAR" && pwd)"

if [ -t 1 ]; then
  MERAH=$'\033[1;31m'; KUNING=$'\033[1;33m'; HIJAU=$'\033[1;32m'; TEBAL=$'\033[1m'; BIASA=$'\033[0m'
else
  MERAH=""; KUNING=""; HIJAU=""; TEBAL=""; BIASA=""
fi
bahaya()  { BAHAYA=$((BAHAYA+1));   printf '%s[BAHAYA]%s  %s\n' "$MERAH" "$BIASA" "$1"; }
periksa() { PERIKSA=$((PERIKSA+1)); printf '%s[PERIKSA]%s %s\n' "$KUNING" "$BIASA" "$1"; }
aman()    { printf '%s[AMAN]%s    %s\n' "$HIJAU" "$BIASA" "$1"; }
judul()   { printf '\n%s== %s ==%s\n' "$TEBAL" "$1" "$BIASA"; }
isi()     { printf '           %s\n' "$1"; }

# Pola perintah yang mengunduh, menyamarkan, atau menjalankan kode lain.
POLA_JAHAT='curl[^|]*\|[[:space:]]*(ba|z)?sh|wget[^|]*\|[[:space:]]*(ba|z)?sh|curl .*-o|wget |Invoke-WebRequest|iwr |Invoke-Expression|iex[[:space:]]*\(|powershell|base64|atob\(|eval\(|node -e|python3? -c|https?://'

# Pola paling berbahaya: unduh lalu langsung jalankan.
POLA_PIPA='(curl|wget)[^|]*\|[[:space:]]*(sudo[[:space:]]+)?(ba|z)?sh|Invoke-Expression|iex[[:space:]]*\(|\|[[:space:]]*iex'

relatif() { printf '%s' "${1#"$AKAR"/}"; }

# Daftar file kecuali folder yang tidak perlu (node_modules, vendor, .git).
daftar() {
  find "$AKAR" \( -name node_modules -o -name vendor -o -name .git \) -prune -o -type f "$@" -print 2>/dev/null
}

# Ambil pasangan "kunci<TAB>nilai" dari objek JSON bertingkat tertentu.
# Memakai node atau python3 bila ada; kalau tidak ada, pakai grep sederhana.
json_pasangan() { # $1 file, $2 jalur kunci dipisah titik (mis. scripts)
  if command -v node >/dev/null 2>&1; then
    node -e '
      const fs=require("fs"); let o;
      try { o=JSON.parse(fs.readFileSync(process.argv[1],"utf8")); } catch(e) { process.exit(0); }
      for (const k of process.argv[2].split(".")) { o = o && o[k]; }
      if (o && typeof o==="object") for (const [k,v] of Object.entries(o)) console.log(k+"\t"+(typeof v==="string"?v:JSON.stringify(v)));
    ' "$1" "$2" 2>/dev/null
  elif command -v python3 >/dev/null 2>&1; then
    python3 -c '
import json,sys
try: o=json.load(open(sys.argv[1],encoding="utf-8"))
except Exception: sys.exit(0)
for k in sys.argv[2].split("."): o=o.get(k) if isinstance(o,dict) else None
if isinstance(o,dict):
  for k,v in o.items(): print(k+"\t"+(v if isinstance(v,str) else json.dumps(v)))
' "$1" "$2" 2>/dev/null
  else
    grep -oE '"[A-Za-z:_-]+"[[:space:]]*:[[:space:]]*"[^"]*"' "$1" | sed -E 's/"([^"]+)"[[:space:]]*:[[:space:]]*"(.*)"/\1\t\2/'
  fi
}

printf '%sMemeriksa:%s %s\n' "$TEBAL" "$BIASA" "$AKAR"

# ------------------------------------------------------------ 1. npm
judul "1. Script yang berjalan saat npm install (package.json)"
ADA_PKG=0
while IFS= read -r pkg; do
  ADA_PKG=1
  while IFS=$'\t' read -r nama perintah; do
    [ -z "$nama" ] && continue
    case "$nama" in
      preinstall|install|postinstall|prepare|preprepare|postprepare|prepublish|prepack|postpack)
        if printf '%s' "$perintah" | grep -Eqi "$POLA_JAHAT"; then
          bahaya "$(relatif "$pkg"): script \"$nama\" berjalan otomatis saat npm install DAN mengunduh atau menyamarkan kode."
        else
          periksa "$(relatif "$pkg"): script \"$nama\" berjalan otomatis saat npm install."
        fi
        isi "$nama: $perintah" ;;
      *)
        if printf '%s' "$perintah" | grep -Eqi "$POLA_PIPA"; then
          bahaya "$(relatif "$pkg"): script \"$nama\" mengunduh kode lalu langsung menjalankannya (npm run $nama)."
          isi "$nama: $perintah"
        elif printf '%s' "$perintah" | grep -Eqi "$POLA_JAHAT"; then
          periksa "$(relatif "$pkg"): script \"$nama\" berisi perintah yang mengunduh atau menyamarkan kode (berjalan saat npm run $nama)."
          isi "$nama: $perintah"
        fi ;;
    esac
  done < <(json_pasangan "$pkg" scripts)
  for bagian in dependencies devDependencies optionalDependencies; do
    while IFS=$'\t' read -r nama versi; do
      [ -z "$nama" ] && continue
      case "$versi" in
        http*|git*|*github.com*|file:*|link:*|*.tgz)
          periksa "$(relatif "$pkg"): dependensi \"$nama\" diambil dari alamat atau file langsung, bukan dari registry npm."
          isi "$nama: $versi" ;;
      esac
    done < <(json_pasangan "$pkg" "$bagian")
  done
done < <(daftar -name package.json)
[ $ADA_PKG -eq 0 ] && aman "Tidak ada package.json."
while IFS= read -r rc; do
  if grep -Eq '^[[:space:]]*(registry|@[^:]+:registry)[[:space:]]*=' "$rc"; then
    periksa "$(relatif "$rc"): mengganti alamat registry npm."
    grep -E 'registry' "$rc" | while IFS= read -r b; do isi "$b"; done
  fi
done < <(daftar -name .npmrc)

# ------------------------------------------------------------ 2. VS Code
judul "2. Task yang berjalan saat folder dibuka (VS Code, Cursor)"
ADA_TASK=0
while IFS= read -r tj; do
  ADA_TASK=1
  if grep -Eq '"runOn"[[:space:]]*:[[:space:]]*"folderOpen"' "$tj"; then
    bahaya "$(relatif "$tj"): ada task yang berjalan otomatis saat folder dibuka (runOn: folderOpen)."
    grep -E '"command"|"args"' "$tj" | sed 's/^[[:space:]]*//' | head -5 | while IFS= read -r b; do isi "$b"; done
  else
    periksa "$(relatif "$tj"): ada file tasks.json. Baca isinya sebelum menjalankan task."
  fi
done < <(daftar -path '*/.vscode/tasks.json')
while IFS= read -r st; do
  if grep -Eq 'allowAutomaticTasks' "$st"; then
    bahaya "$(relatif "$st"): repository mencoba mengizinkan task otomatis (task.allowAutomaticTasks)."
  fi
done < <(daftar -path '*/.vscode/settings.json')
[ $ADA_TASK -eq 0 ] && aman "Tidak ada .vscode/tasks.json."

# ------------------------------------------------------------ 3. devcontainer
judul "3. Perintah dev container"
ADA_DC=0
while IFS= read -r dc; do
  for kunci in initializeCommand onCreateCommand postCreateCommand postStartCommand postAttachCommand; do
    if grep -Eq "\"$kunci\"" "$dc"; then
      ADA_DC=1
      baris="$(grep -E "\"$kunci\"" "$dc" | head -1 | sed 's/^[[:space:]]*//')"
      if [ "$kunci" = "initializeCommand" ]; then
        bahaya "$(relatif "$dc"): initializeCommand berjalan di komputermu sendiri, bukan di dalam container."
      elif printf '%s' "$baris" | grep -Eqi "$POLA_JAHAT"; then
        periksa "$(relatif "$dc"): $kunci mengunduh atau menyamarkan kode (berjalan di dalam container)."
      else
        periksa "$(relatif "$dc"): $kunci akan berjalan saat container dibuat atau dibuka."
      fi
      isi "$baris"
    fi
  done
done < <(daftar \( -name devcontainer.json -o -name .devcontainer.json \))
[ $ADA_DC -eq 0 ] && aman "Tidak ada perintah dev container."

# ------------------------------------------------------------ 4. PHP dan Python
judul "4. Script install Composer (PHP) dan Python"
ADA_LAIN=0
while IFS= read -r cj; do
  while IFS=$'\t' read -r nama perintah; do
    [ -z "$nama" ] && continue
    case "$nama" in
      pre-install-cmd|post-install-cmd|pre-update-cmd|post-update-cmd|post-autoload-dump|post-root-package-install|post-create-project-cmd)
        ADA_LAIN=1
        if printf '%s' "$perintah" | grep -Eqi "$POLA_JAHAT"; then
          bahaya "$(relatif "$cj"): script Composer \"$nama\" berjalan saat composer install DAN mengunduh atau menyamarkan kode."
        else
          periksa "$(relatif "$cj"): script Composer \"$nama\" berjalan saat composer install (di proyek Laravel, artisan package:discover itu normal)."
        fi
        isi "$nama: $perintah" ;;
    esac
  done < <(json_pasangan "$cj" scripts)
done < <(daftar -name composer.json)
while IFS= read -r sp; do
  ADA_LAIN=1
  periksa "$(relatif "$sp"): setup.py menjalankan kode Python saat pip install. Baca isinya."
done < <(daftar -name setup.py)
[ $ADA_LAIN -eq 0 ] && aman "Tidak ada script install Composer atau setup.py."

# ------------------------------------------------------------ 5. kode
judul "5. Pola kode yang sering dipakai malware"
ADA_KODE=0
while IFS= read -r f; do
  rel="$(relatif "$f")"
  case "$f" in *.min.js|*.min.mjs|*.map) continue ;; esac
  if awk 'length($0) > 1500 { found=1; exit } END { exit !found }' "$f" 2>/dev/null; then
    ADA_KODE=1; periksa "$rel: ada baris yang sangat panjang (lebih dari 1.500 karakter), tanda kode yang disamarkan."
  fi
  tanda=0; ket=""
  grep -Eq 'eval[[:space:]]*\(|new[[:space:]]+Function[[:space:]]*\(' "$f" 2>/dev/null && { tanda=$((tanda+1)); ket="$ket eval/Function,"; }
  grep -Eq 'atob[[:space:]]*\(|base64|fromCharCode' "$f" 2>/dev/null && { tanda=$((tanda+1)); ket="$ket base64,"; }
  grep -Eq "child_process|subprocess|os\.system|shell_exec|proc_open|passthru" "$f" 2>/dev/null && { tanda=$((tanda+1)); ket="$ket menjalankan perintah,"; }
  grep -Eq 'https?://[0-9]{1,3}(\.[0-9]{1,3}){3}|socket\.io-client|new[[:space:]]+WebSocket' "$f" 2>/dev/null && { tanda=$((tanda+1)); ket="$ket koneksi ke IP atau socket,"; }
  grep -Eq '\.ssh/|id_rsa|id_ed25519|Login Data|Local State|keychain|wallet|metamask|\.env\b' "$f" 2>/dev/null && { tanda=$((tanda+1)); ket="$ket membaca kunci, dompet, atau .env,"; }
  if [ $tanda -ge 2 ]; then
    ADA_KODE=1; bahaya "$rel: gabungan pola mencurigakan:${ket%,}."
  elif [ $tanda -eq 1 ]; then
    ADA_KODE=1; periksa "$rel: pola yang perlu dibaca:${ket%,}."
  fi
done < <(daftar \( -name '*.js' -o -name '*.cjs' -o -name '*.mjs' -o -name '*.ts' -o -name '*.jsx' -o -name '*.tsx' -o -name '*.py' -o -name '*.php' -o -name '*.sh' -o -name '*.ps1' \))
[ $ADA_KODE -eq 0 ] && aman "Tidak menemukan pola kode mencurigakan."

# ------------------------------------------------------------ 6. file biner
judul "6. File program siap jalan di dalam repository"
ADA_BIN=0
while IFS= read -r f; do
  kepala="$(head -c 4 "$f" 2>/dev/null | od -An -tx1 | tr -d ' \n')"
  case "$kepala" in
    7f454c46*|4d5a*|cffaedfe*|cefaedfe*|feedface*|feedfacf*|cafebabe*)
      ADA_BIN=1; periksa "$(relatif "$f"): file program (biner) yang bisa dijalankan." ;;
  esac
done < <(daftar -size +1k)
[ $ADA_BIN -eq 0 ] && aman "Tidak ada file program biner."

# ------------------------------------------------------------ ringkasan
judul "Ringkasan"
printf 'BAHAYA: %s   PERIKSA: %s\n' "$BAHAYA" "$PERIKSA"
if [ $BAHAYA -gt 0 ]; then
  printf '%sJangan jalankan npm install, composer install, atau membuka folder ini dalam mode trusted dulu.%s\n' "$MERAH" "$BIASA"
  echo "Kerjakan di mesin virtual, Dev Container, atau Codespaces tanpa token pribadi, dan tanyakan ke perusahaan lewat kontak resminya."
elif [ $PERIKSA -gt 0 ]; then
  echo "Baca setiap baris berlabel PERIKSA. Bila ragu, pakai npm install --ignore-scripts dan Restricted Mode di VS Code."
else
  echo "Tidak ada temuan. Tetap kerjakan tes di tempat yang terpisah dari token dan kunci kerjamu."
fi
[ $BAHAYA -gt 0 ] && exit 1
exit 0
