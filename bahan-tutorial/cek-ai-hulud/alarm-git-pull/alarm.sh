#!/bin/sh
# ALARM-GIT-PULL (dipasang oleh pasang.sh, https://github.com/listyantidewi1/animasi-informatika/tree/main/bahan-tutorial/cek-ai-hulud)
# Memberi peringatan bila git pull, git checkout, atau git rebase mengubah file
# yang dibaca otomatis oleh agen AI coding. Hook ini hanya membaca dan selalu
# selesai dengan kode 0, jadi tidak pernah menggagalkan perintah git-mu.

nama=$(basename "$0")
case "$nama" in
  post-checkout)
    [ "${3:-0}" = "1" ] || exit 0
    case "$1" in 0000000*) exit 0 ;; esac
    dari="$1"; ke="$2" ;;
  *)
    dari="ORIG_HEAD"; ke="HEAD" ;;
esac

berubah=$(git diff --name-only "$dari" "$ke" 2>/dev/null | grep -E \
  '(^|/)(\.claude|\.gemini|\.cursor|\.vscode|\.github)/|(^|/)(\.mcp\.json|CLAUDE\.md|AGENTS\.md|GEMINI\.md)$')
[ -z "$berubah" ] && exit 0

if [ -t 2 ]; then M=$(printf '\033[1;31m'); B=$(printf '\033[0m'); else M=""; B=""; fi
{
  echo ""
  echo "${M}=================================================================${B}"
  echo "${M} ALARM GIT PULL: file yang dibaca agen AI baru saja berubah${B}"
  echo "${M}=================================================================${B}"
  echo "$berubah" | sed 's/^/   - /'
  for f in $(echo "$berubah" | grep -E '(settings(\.local)?\.json|tasks\.json)$'); do
    if [ -f "$f" ] && grep -qE '"hooks"|folderOpen' "$f"; then
      echo ""
      echo " $f berisi perintah yang bisa berjalan otomatis:"
      grep -E '"command"' "$f" | sed 's/^[[:space:]]*/     /'
    fi
  done
  if [ -f .github/setup.js ]; then
    u=$(wc -c < .github/setup.js | tr -d ' ')
    [ "$u" -gt 1000000 ] && echo "" && echo "${M} .github/setup.js berukuran $u byte. Ini cocok dengan pemuat AI Hulud!${B}"
  fi
  echo ""
  echo " Baca perubahannya dulu sebelum membuka folder ini dengan Claude Code,"
  echo " Cursor, VS Code, atau Gemini CLI:"
  echo "   git diff $dari $ke -- $(echo "$berubah" | tr '\n' ' ')"
  echo ""
} >&2
exit 0
