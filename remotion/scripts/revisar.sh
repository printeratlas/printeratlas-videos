#!/usr/bin/env bash
# Extrai um frame por capítulo (vídeo longo) e monta uma contact sheet. Não publica nada.
#   remotion/scripts/revisar.sh <slug>      (usa out/<slug>.mp4 e videos/<slug>/timeline.json)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SLUG="${1:?uso: revisar.sh <slug>}"
VIDEO="$ROOT/out/$SLUG.mp4"
OUT="$ROOT/out/review-$SLUG"
if [[ ! -f "$VIDEO" ]]; then
  echo "Vídeo não encontrado: $VIDEO"
  echo "Renderize antes: node remotion/scripts/render.mjs $SLUG (ou use o Actions)"
  exit 1
fi
mkdir -p "$OUT/frames"
# Tempos dos segmentos no timeline
python3 - "$ROOT" "$VIDEO" "$OUT" "$SLUG" << 'PY'
import json, re, subprocess, sys
from pathlib import Path
root, video, out = map(Path, sys.argv[1:4])
tl = json.loads((root / "videos" / sys.argv[4] / "timeline.json").read_text())
frames_dir = out / "frames"
times = []
for i, seg in enumerate(tl["segments"], 1):
    t = min(seg["start"] + min(1.0, seg["speech"] * 0.35), seg["end"] - 0.05)
    slug = Path(seg["file"]).stem
    dest = frames_dir / f"{i:02d}-{slug}.png"
    subprocess.check_call([
        "ffmpeg", "-y", "-ss", f"{t:.3f}", "-i", str(video),
        "-frames:v", "1", "-q:v", "3", str(dest),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    times.append((t, dest.name))
# contact sheet 3x3
files = sorted(frames_dir.glob("*.png"))
inputs = []
for f in files:
    inputs += ["-i", str(f)]
n = len(files)
cols = 3
rows = (n + cols - 1) // cols
# pad if needed
layout = "".join(
    f"[{i}:v]scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2,setsar=1[v{i}];"
    for i in range(n)
)
# build xstack
# simpler: use tile
subprocess.check_call([
    "ffmpeg", "-y", *[a for f in files for a in ("-i", str(f))],
    "-filter_complex", f"scale=640:360,tile={cols}x{rows}:padding=8:color=0x0F172A",
    "-frames:v", "1", "-q:v", "3", str(out / "contact-sheet.jpg"),
], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print("frames:", n, "sheet:", out / "contact-sheet.jpg")
print("Confira especialmente: espaços nas legendas (nada colado), destaque sem scale, cursor no botão certo, ilustração legendada.")
PY
