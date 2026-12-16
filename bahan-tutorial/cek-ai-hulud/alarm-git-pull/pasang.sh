#!/usr/bin/env bash
# pasang.sh — memasang "alarm git pull" ke satu atau banyak repo.
#
#   bash pasang.sh                    # repo di folder saat ini
#   bash pasang.sh ~/proyek/toko      # repo tertentu
#   bash pasang.sh --semua ~/proyek   # semua repo di dalam ~/proyek
#   bash pasang.sh --lepas ~/proyek/toko   # melepas alarm
#
# Windows: jalankan perintah yang sama di Git Bash.
# Hook git yang sudah ada TIDAK ditimpa; skrip ini akan memberi tahu bila
# ada hook lain dengan nama yang sama.

set -u
DIR=$(cd "$(dirname "$0")" && pwd)
SUMBER="$DIR/alarm.sh"
PENANDA="ALARM-GIT-PULL"
NAMA_HOOK="post-merge post-rewrite post-checkout"
MODE=pasang
REPO=()

while [ $# -gt 0 ]; do
  case "$1" in
    --semua) shift
      while IFS= read -r g; do REPO+=("$(dirname "$g")"); done < <(
        find "${1:-.}" -name node_modules -prune -o -name .git -print 2>/dev/null)
      ;;
    --lepas) MODE=lepas ;;
    -h|--help) sed -n '2,11p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) REPO+=("$1") ;;
  esac
  shift
done
[ ${#REPO[@]} -eq 0 ] && REPO=(".")

for r in "${REPO[@]}"; do
  if ! git -C "$r" rev-parse --git-dir >/dev/null 2>&1; then
    echo "[LEWAT] $r bukan repo Git."; continue
  fi
  hooks=$(cd "$r" && git rev-parse --path-format=absolute --git-path hooks 2>/dev/null || echo "$(git -C "$r" rev-parse --absolute-git-dir)/hooks")
  mkdir -p "$hooks"
  for h in $NAMA_HOOK; do
    t="$hooks/$h"
    if [ "$MODE" = lepas ]; then
      if [ -f "$t" ] && grep -q "$PENANDA" "$t"; then rm "$t"; echo "[LEPAS] $t"; fi
      continue
    fi
    if [ -f "$t" ] && ! grep -q "$PENANDA" "$t"; then
      echo "[LEWAT] $t sudah berisi hook lain. Gabungkan sendiri bila perlu."
      continue
    fi
    cp "$SUMBER" "$t" && chmod +x "$t"
  done
  if [ "$MODE" = pasang ]; then echo "[OK]    Alarm terpasang di $r"; fi
done
