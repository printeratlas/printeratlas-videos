#!/usr/bin/env python3
"""Concatena as 9 vozes e mixa Sleepy Cat com ducking + SFX.

Uso (na raiz do repositório):
  python3 remotion/scripts/prepare_audio.py <slug>

Lê vozes em videos/<slug>/public/audio/voices/, a música (assets/music/, fora do git)
e os instantes de clique em videos/<slug>/video.json (campo sfx.clicks).
Gera videos/<slug>/public/audio/mixed.m4a e audio-meta.json.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _paths import OUT, SFX, find_music, video_dir  # noqa: E402

SILENCE, END_SILENCE = 0.26, 0.55


def run(cmd):
    subprocess.check_call(cmd)


def dur(p: Path) -> float:
    return float(
        subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
            text=True,
        ).strip()
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    args = ap.parse_args()
    vdir = video_dir(args.slug)
    video = json.loads((vdir / "video.json").read_text(encoding="utf-8"))
    voices = vdir / "public/audio/voices"
    click = SFX / "click.wav"
    whoosh = SFX / "whoosh.wav"
    out_dir = vdir / "public/audio"
    out_dir.mkdir(parents=True, exist_ok=True)
    work = OUT / f"audio-work-{vdir.name}"
    work.mkdir(parents=True, exist_ok=True)

    files = sorted(p.name for p in voices.glob("*.mp3"))
    if len(files) < 9:
        raise SystemExit(f"Esperava 9 MP3 em {voices}, achei {files}")

    segs = []
    t = 0.0
    for i, name in enumerate(files):
        d = dur(voices / name)
        pad = END_SILENCE if i == len(files) - 1 else SILENCE
        segs.append({"file": name, "start": round(t, 4), "speech": round(d, 4), "pad": pad, "end": round(t + d + pad, 4)})
        t += d + pad

    sil = work / "sil.wav"
    esil = work / "esil.wav"
    run(["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(SILENCE), str(sil)])
    run(["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(END_SILENCE), str(esil)])

    lines = []
    for i, seg in enumerate(segs):
        wav = work / f"{Path(seg['file']).stem}.wav"
        run(["ffmpeg", "-y", "-i", str(voices / seg["file"]), "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(wav)])
        lines.append(f"file '{wav.resolve()}'")
        lines.append(f"file '{(esil if i == len(segs) - 1 else sil).resolve()}'")
    concat = work / "concat.txt"
    concat.write_text("\n".join(lines) + "\n")
    narration = work / "narration.wav"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat), "-c:a", "pcm_s16le", str(narration)])
    total = dur(narration)
    print(f"narração {total:.3f}s")

    whooshes = [0.02 if i == 0 else max(0.0, seg["start"] - 0.04) for i, seg in enumerate(segs)]
    clicks = list((video.get("sfx") or {}).get("clicks") or [])

    music = find_music()
    inputs = ["-i", str(narration), "-i", str(music)]
    fc = (
        f"[1:a]atrim=0:{total:.3f},asetpts=PTS-STARTPTS,volume=-13dB[bg];"
        f"[0:a]volume=2.5dB,asplit=2[voice][sc];"
        f"[bg][sc]sidechaincompress=threshold=0.03:ratio=7:attack=30:release=280:makeup=1[ducked];"
    )
    labels = ["[ducked]", "[voice]"]
    idx = 2
    for t0 in whooshes:
        inputs += ["-i", str(whoosh)]
        delay = int(max(0, t0) * 1000)
        fc += (
            f"[{idx}:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,"
            f"adelay={delay}|{delay},volume=-8.0dB,apad=whole_dur={total:.3f}[sfx{idx}];"
        )
        labels.append(f"[sfx{idx}]")
        idx += 1
    for t0 in clicks:
        inputs += ["-i", str(click)]
        delay = int(max(0, t0) * 1000)
        fc += (
            f"[{idx}:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,"
            f"adelay={delay}|{delay},volume=-6.0dB,apad=whole_dur={total:.3f}[sfx{idx}];"
        )
        labels.append(f"[sfx{idx}]")
        idx += 1
    n = len(labels)
    fc += "".join(labels) + f"amix=inputs={n}:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[a]"
    mixed = work / "mixed.wav"
    run([
        "ffmpeg", "-y", *inputs,
        "-filter_complex", fc, "-map", "[a]",
        "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2",
        "-t", f"{total:.3f}", str(mixed),
    ])
    aac = out_dir / "mixed.m4a"
    run(["ffmpeg", "-y", "-i", str(mixed), "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(aac)])
    meta = {
        "duration": total,
        "fps": 30,
        "frames": int(round(total * 30)),
        "segments": segs,
        "whooshes": whooshes,
        "clicks": clicks,
        "mixed_m4a": "public/audio/mixed.m4a",
    }
    (out_dir / "audio-meta.json").write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({"duration": total, "frames": meta["frames"], "mixed_m4a": str(aac)}, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
