#!/bin/bash
# Lingkungan rekam tutorial Kurir Senja (idempoten).
set -u; PROD=/home/user/kurir-prod; mkdir -p /tmp/claude-0 /home/user/proyek/kurir-senja /root/Downloads
python3 -c "import cv2, PIL, playwright, numpy" 2>/dev/null || pip install -q opencv-python-headless pillow numpy playwright==1.63.0
if [ ! -x /home/user/cs/node_modules/.bin/code-server ]; then
  mkdir -p /tmp/vscode-ripgrep-cache-1.15.14
  [ -s /tmp/vscode-ripgrep-cache-1.15.14/ripgrep-v13.0.0-13-x86_64-unknown-linux-musl.tar.gz ] || curl -sL -o /tmp/vscode-ripgrep-cache-1.15.14/ripgrep-v13.0.0-13-x86_64-unknown-linux-musl.tar.gz https://github.com/microsoft/ripgrep-prebuilt/releases/download/v13.0.0-13/ripgrep-v13.0.0-13-x86_64-unknown-linux-musl.tar.gz
  mkdir -p /home/user/cs && (cd /home/user/cs && npm i --unsafe-perm code-server@4.105.1 >/tmp/claude-0/cs_install.log 2>&1)
fi
mkdir -p /root/.local/share/code-server/User
cp $PROD/vscode_settings.json /root/.local/share/code-server/User/settings.json
cp $PROD/terminal.rc /home/user/proyek/.rc
pgrep -x Xvfb >/dev/null || (setsid nohup Xvfb :99 -screen 0 2560x1440x24 >/dev/null 2>&1 &)
# zip aset untuk langkah Persiapan (isi sama dengan bahan-tutorial/kurir-senja-dari-nol/aset-kurir-senja.zip)
Z=/home/user/animasi-informatika/bahan-tutorial/kurir-senja-dari-nol/aset-kurir-senja.zip
if [ ! -s $Z ]; then (cd /home/user/kurir-tutor/akhir && zip -qr $Z public); fi
cp $Z /root/Downloads/
echo "env siap: $(ls /home/user/cs/node_modules/.bin/code-server) xvfb=$(pgrep -x Xvfb)"
