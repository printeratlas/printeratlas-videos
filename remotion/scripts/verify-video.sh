#!/usr/bin/env bash
# Confere um MP4 renderizado: resolução, fps, duração e um frame de amostra.
#   scripts/verify-video.sh out/<slug>.mp4 <slug>
set -euo pipefail
MP4="$1"; SLUG="$2"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
KIND=$(python3 -c "import json;print(json.load(open('$ROOT/videos/$SLUG/meta.json'))['kind'])")
if [ "$KIND" = long ]; then W=1920; H=1080; EXP=$(python3 -c "import json;print(json.load(open('$ROOT/videos/$SLUG/timeline.json'))['duration'])"); elif [ "$KIND" = long-def ]; then W=1920; H=1080; EXP=$(python3 -c "import json;print(json.load(open('$ROOT/videos/$SLUG/long.timeline.json'))['duration'])"); else W=1080; H=1920; EXP=$(python3 -c "import json;print(json.load(open('$ROOT/videos/$SLUG/short.timeline.json'))['duration'])"); fi
read -r VW VH FPS <<<"$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$MP4" | awk -F, '{split($3,a,"/"); print $1,$2,a[1]/a[2]}')"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$MP4")
HAS_AUDIO=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$MP4")
echo "slug=$SLUG kind=$KIND resolucao=${VW}x${VH} fps=$FPS duracao=${DUR}s (esperado ~${EXP}s) audio=${HAS_AUDIO:-NENHUM}"
python3 - "$VW" "$VH" "$W" "$H" "$DUR" "$EXP" "${HAS_AUDIO:-}" <<'PY'
import sys
vw,vh,w,h=map(int,sys.argv[1:5]); dur,exp=float(sys.argv[5]),float(sys.argv[6]); audio=sys.argv[7]
errs=[]
if (vw,vh)!=(w,h): errs.append(f"resolução {vw}x{vh} != {w}x{h}")
if abs(dur-exp)>0.5: errs.append(f"duração {dur:.2f}s difere de {exp:.2f}s")
if not audio: errs.append("sem faixa de áudio")
if errs: print("FALHOU:", "; ".join(errs)); sys.exit(1)
print("OK")
PY
FRAME="${MP4%.mp4}.frame.jpg"
ffmpeg -v error -y -ss "$(python3 -c "print(round($DUR*0.4,2))")" -i "$MP4" -frames:v 1 -q:v 3 "$FRAME"
test -s "$FRAME" && echo "frame de amostra: $FRAME ($(stat -c%s "$FRAME") bytes)"
