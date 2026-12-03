#!/usr/bin/env python3
"""Monta a narração e a mixagem de um Short a partir de trechos de voz JÁ existentes.

Não gera voz nova. Corta (e reordena) trechos de 01_abertura.mp3 … 09_fechamento.mp3,
mixa Sleepy Cat com ducking (mesma cadeia do vídeo longo) e SFX discretos, e escreve
o timeline (início de cada trecho e tempo de cada palavra já alinhada à grafia da tela).

Uso (na raiz do repositório):
  python3 remotion/scripts/make_short.py videos/<slug>/short.spec.json

short.spec.json:
{
  "id": "elgin-i9",
  "voicesDir": "public/audio/voices",            # relativo a videos/<slug>/
  "voiceWords": "voice-words.json",              # relativo a videos/<slug>/ (de voice_words.py)
  "gap": 0.26, "tail": 1.3,
  "clips": [ {"id": "hook", "voice": "01_abertura.mp3", "in": 0, "out": 2.4}, ... ],
  "sfx": {"clicks": [ {"clip": "baixar", "t": 3.04} ]},    # t = segundo dentro do MP3 de origem
  "audioOut": "short-<id>.m4a", "timelineOut": "short.timeline.json", "maxDuration": 60   # opcionais
}
Também serve para vídeo longo montado em TSX (kind "long-def"): use timelineOut "long.timeline.json".
Saída: videos/<slug>/public/audio/short-<id>.m4a e videos/<slug>/short.timeline.json
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _paths import OUT, SFX, find_music  # noqa: E402


def run(cmd):
    subprocess.check_call(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def dur(p: Path) -> float:
    return float(
        subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
            text=True,
        ).strip()
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec", type=Path)
    args = ap.parse_args()
    root = args.spec.resolve().parent  # pasta do vídeo: videos/<slug>/
    spec = json.loads(args.spec.read_text(encoding="utf-8"))
    sid = spec["id"]
    voices = root / spec["voicesDir"]
    vw = json.loads((root / spec["voiceWords"]).read_text(encoding="utf-8"))
    gap = float(spec.get("gap", 0.26))
    tail = float(spec.get("tail", 1.3))
    work = OUT / f"audio-work-{sid}"
    work.mkdir(parents=True, exist_ok=True)
    out_audio = root / "public/audio"
    out_audio.mkdir(parents=True, exist_ok=True)

    sil = work / "sil.wav"
    tsil = work / "tail.wav"
    run(["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", f"{gap}", str(sil)])
    run(["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", f"{tail}", str(tsil)])

    clips, words, lines = [], [], []
    t = 0.0
    for i, c in enumerate(spec["clips"]):
        src = voices / c["voice"]
        full = dur(src)
        cin = float(c.get("in", 0.0))
        cout = float(c.get("out") or full)
        cout = min(cout, full)
        length = cout - cin
        wav = work / f"{i:02d}_{c['id']}.wav"
        fade_in = 0.02 if cin > 0 else 0.0
        fo = 0.07
        af = f"afade=t=out:st={max(0.0, length - fo):.3f}:d={fo}"
        if fade_in:
            af = f"afade=t=in:st=0:d={fade_in}," + af
        run([
            "ffmpeg", "-y", "-ss", f"{cin:.3f}", "-t", f"{length:.3f}", "-i", str(src),
            "-af", af, "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", str(wav),
        ])
        length = dur(wav)
        clips.append({
            "id": c["id"], "voice": c["voice"], "in": cin, "out": cout,
            "start": round(t, 4), "end": round(t + length, 4),
        })
        for w in vw[c["voice"]]["words"]:
            if w["start"] >= cin - 0.03 and w["end"] <= cout + 0.06:
                words.append({
                    "word": w["word"],
                    "start": round(t + max(0.0, w["start"] - cin), 3),
                    "end": round(t + min(length, w["end"] - cin), 3),
                    "clip": c["id"],
                })
        lines.append(f"file '{wav.resolve()}'")
        last = i == len(spec["clips"]) - 1
        lines.append(f"file '{(tsil if last else sil).resolve()}'")
        t += length + (tail if last else gap)

    concat = work / "concat.txt"
    concat.write_text("\n".join(lines) + "\n")
    narration = work / "narration.wav"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat), "-c:a", "pcm_s16le", str(narration)])
    total = dur(narration)

    by_id = {c["id"]: c for c in clips}

    def absolute(ref):
        c = by_id[ref["clip"]]
        return c["start"] + (float(ref["t"]) - c["in"])

    whooshes = [0.02] + [max(0.0, c["start"] - 0.04) for c in clips[1:]]
    for extra in (spec.get("sfx") or {}).get("whooshes", []):
        whooshes.append(max(0.0, absolute(extra) - 0.04))
    clicks = [round(absolute(r), 3) for r in (spec.get("sfx") or {}).get("clicks", [])]

    music = find_music()
    click = SFX / "click.wav"
    whoosh = SFX / "whoosh.wav"
    # -stream_loop -1: repete a música quando o vídeo é mais longo que a faixa (vídeos longos)
    inputs = ["-i", str(narration), "-stream_loop", "-1", "-i", str(music)]
    fo_start = max(0.0, total - 1.0)
    fc = (
        f"[1:a]atrim=0:{total:.3f},asetpts=PTS-STARTPTS,volume=-13dB,afade=t=out:st={fo_start:.3f}:d=1.0[bg];"
        f"[0:a]volume=2.5dB,asplit=2[voice][sc];"
        f"[bg][sc]sidechaincompress=threshold=0.03:ratio=7:attack=30:release=280:makeup=1[ducked];"
    )
    labels = ["[ducked]", "[voice]"]
    idx = 2
    for t0 in whooshes:
        inputs += ["-i", str(whoosh)]
        d = int(max(0, t0) * 1000)
        fc += (f"[{idx}:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,"
               f"adelay={d}|{d},volume=-8.0dB,apad=whole_dur={total:.3f}[sfx{idx}];")
        labels.append(f"[sfx{idx}]"); idx += 1
    for t0 in clicks:
        inputs += ["-i", str(click)]
        d = int(max(0, t0) * 1000)
        fc += (f"[{idx}:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,"
               f"adelay={d}|{d},volume=-6.0dB,apad=whole_dur={total:.3f}[sfx{idx}];")
        labels.append(f"[sfx{idx}]"); idx += 1
    fc += "".join(labels) + f"amix=inputs={len(labels)}:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[a]"
    mixed = work / "mixed.wav"
    run(["ffmpeg", "-y", *inputs, "-filter_complex", fc, "-map", "[a]", "-c:a", "pcm_s16le",
         "-ar", "48000", "-ac", "2", "-t", f"{total:.3f}", str(mixed)])
    audio_name = spec.get("audioOut", f"short-{sid}.m4a")
    aac = out_audio / audio_name
    run(["ffmpeg", "-y", "-i", str(mixed), "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(aac)])

    fps = 30
    frames = int(round(total * fps))
    tl = {"id": sid, "duration": round(total, 4), "fps": fps, "frames": frames, "clips": clips,
          "words": words, "clicks": clicks, "whooshes": [round(x, 3) for x in whooshes],
          "audioFile": f"audio/{audio_name}"}
    dest = args.spec.parent / spec.get("timelineOut", "short.timeline.json")
    dest.write_text(json.dumps(tl, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps({"id": sid, "duration": tl["duration"], "frames": frames, "clips": [(c["id"], c["start"], c["end"]) for c in clips], "m4a": str(aac)}, ensure_ascii=False, indent=1))
    if total > float(spec.get("maxDuration", 60)):
        print(f"ATENÇÃO: passou de {spec.get('maxDuration', 60)} s")


if __name__ == "__main__":
    main()
