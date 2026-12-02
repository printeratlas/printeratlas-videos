#!/usr/bin/env python3
"""Tempos de palavra por trecho de voz (faster-whisper) alinhados à grafia oficial.

Uso (na raiz do repositório):
  python3 remotion/scripts/voice_words.py --voices videos/<slug>/public/audio/voices \
      --captions videos/<slug>/captions.json \
      --out videos/<slug>/voice-words.json

captions.json: {"01_abertura.mp3": "Sua Elgin i9 não imprime no Windows? ...", ...}
Só os arquivos listados em captions.json são processados. Saída:
{"01_abertura.mp3": {"duration": 7.758, "words": [{"word","start","end"}...]}, ...}
Tempos em segundos dentro do próprio trecho de voz. A grafia da tela é sempre a oficial
(Elgin, i9, TM-T20, USB…); o Whisper só fornece os tempos.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from whisper_words import align  # noqa: E402


def decode(path: Path) -> np.ndarray:
    raw = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "s16le", "-ac", "1", "-ar", "16000", "-"]
    )
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voices", type=Path, required=True)
    ap.add_argument("--captions", type=Path, required=True)
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--modelo", default="medium")
    args = ap.parse_args()
    from faster_whisper import WhisperModel

    model = WhisperModel(args.modelo, device="cpu", compute_type="int8")
    caps = json.loads(args.captions.read_text(encoding="utf-8"))
    out = {}
    for name, text in caps.items():
        audio = decode(args.voices / name)
        segs, _ = model.transcribe(audio, language="pt", word_timestamps=True, vad_filter=False)
        ws = []
        raw = []
        for s in segs:
            for w in s.words or []:
                ws.append({"word": w.word.strip(), "start": float(w.start), "end": float(w.end)})
                raw.append(w.word.strip())
        official = [w for w in text.split() if w]
        aligned = align(official, ws)
        out[name] = {"duration": round(len(audio) / 16000, 3), "whisper": " ".join(raw), "words": aligned}
        print(f"{name}: {len(official)} palavras oficiais / {len(ws)} do whisper\n  W: {' '.join(raw)}")
    args.out.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
