#!/usr/bin/env bash
# Cai moi thu can de dung video. Chay lai nhieu lan khong sao: bash tools/cai_dat.sh
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -f /root/.ccr/ca-bundle.crt ]; then export REQUESTS_CA_BUNDLE=/root/.ccr/ca-bundle.crt SSL_CERT_FILE=/root/.ccr/ca-bundle.crt PIP_CERT=/root/.ccr/ca-bundle.crt; fi
command -v ffmpeg >/dev/null || { echo "Thieu ffmpeg: apt-get install -y ffmpeg"; exit 1; }
command -v node >/dev/null || { echo "Thieu node 18 tro len"; exit 1; }
echo "1/4 Python"; python3 -c "import numpy, PIL" 2>/dev/null || python3 -m pip install -q numpy pillow || python3 -m pip install -q --break-system-packages numpy pillow
echo "2/4 Remotion"; [ -d remotion/node_modules/remotion ] || (cd remotion && npm install --no-audit --no-fund --silent)
echo "3/4 Giong VieNeu (vai tram MB)"; [ -x .venv-giong/bin/python ] || python3 -m venv .venv-giong
.venv-giong/bin/python -c "import vieneu" 2>/dev/null || .venv-giong/bin/pip install -q vieneu==3.8.7 "tokenizers<0.23"
echo "4/4 Thu doc mot cau (lan dau tai mo hinh)"
# Máy nghe lại để chọn bản đọc hay nhất cho phim dài (tools/dien.py)
[ -x .venv-nghe/bin/python ] || python3 -m venv .venv-nghe
.venv-nghe/bin/python -c "import faster_whisper" 2>/dev/null || .venv-nghe/bin/pip install -q faster-whisper==1.2.1
T=$(mktemp -d); echo "[{\"text\":\"Chồng ơi.\",\"voice\":\"$(python3 -c 'import gen; print(gen.VN_VOICE["w"])')\",\"out\":\"$T/a.wav\"}]" > "$T/j.json"
.venv-giong/bin/python vn_tts.py "$T/j.json" >/dev/null && [ -s "$T/a.wav" ] && echo "XONG: giong doc chay duoc." ; rm -rf "$T"
