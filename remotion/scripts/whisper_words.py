#!/usr/bin/env python3
"""Tempos de cada palavra (faster-whisper) alinhados à grafia oficial das legendas.

Uso (na raiz do repositório):
  python3 remotion/scripts/whisper_words.py <slug>
  python3 remotion/scripts/whisper_words.py <slug> --modelo medium

Lê videos/<slug>/public/audio/audio-meta.json e as legendas em videos/<slug>/video.json
(se houver "captions") ou no timeline.json anterior. Escreve videos/<slug>/timeline.json
e um .srt em out/.
"""
from __future__ import annotations

import argparse
import json
import re
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _paths import OUT, video_dir  # noqa: E402

# Copiado do pipeline aprovado da Elgin i9 v1b.


def norm(s: str) -> str:
    s = s.lower().strip()
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")
    s = re.sub(r"[^\w]+", "", s)
    aliases = {
        "eujim": "elgin",
        "eugen": "elgin",
        "eljin": "elgin",
        "inove": "i9",
        "inovefull": "i9full",
        "epson": "epson",
        "epson": "epson",
        "opcao": "epson",
    }
    return aliases.get(s, s)


def tokenize_caption(text: str):
    return [w for w in text.split() if w]


def align(official, whispered):
    a = [norm(w) for w in official]
    b = [norm(w["word"]) for w in whispered]
    sm = SequenceMatcher(a=a, b=b, autojunk=False)
    mapping = {}
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                mapping[i1 + k] = j1 + k
        elif tag == "replace":
            if (i2 - i1) == (j2 - j1):
                for k in range(i2 - i1):
                    mapping[i1 + k] = j1 + k
            elif (i2 - i1) > 0 and (j2 - j1) > 0:
                for k in range(i2 - i1):
                    mapping[i1 + k] = j1 + min(j2 - j1 - 1, int(k * (j2 - j1) / (i2 - i1)))
    out = []
    last_end = whispered[0]["start"] if whispered else 0
    for i, word in enumerate(official):
        if i in mapping and mapping[i] < len(whispered):
            w = whispered[mapping[i]]
            start, end = w["start"], w["end"]
        else:
            prev = next((k for k in range(i, -1, -1) if k in mapping), None)
            nxt = next((k for k in range(i, len(official)) if k in mapping), None)
            if prev is not None and nxt is not None and nxt != prev:
                t0 = whispered[mapping[prev]]["end"]
                t1 = whispered[mapping[nxt]]["start"]
                span = max(nxt - prev, 1)
                start = t0 + (t1 - t0) * ((i - prev) / span)
                end = t0 + (t1 - t0) * ((i - prev + 1) / span)
            elif prev is not None:
                start = whispered[mapping[prev]]["end"]
                end = start + 0.25
            elif nxt is not None:
                end = whispered[mapping[nxt]]["start"]
                start = max(0, end - 0.25)
            else:
                start = last_end
                end = start + 0.3
        start = max(0, start)
        end = max(start + 0.08, end)
        last_end = end
        out.append({"word": word, "start": round(start, 3), "end": round(end, 3)})
    return out


def srt_timestamp(seconds: float) -> str:
    ms = int(round(max(0, seconds) * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_srt(words, dest: Path):
    # Agrupa por frase (quebra após . ? !)
    cues = []
    buf = []
    for w in words:
        buf.append(w)
        if re.search(r"[.?!]$", w["word"]) or len(buf) >= 10:
            cues.append(buf)
            buf = []
    if buf:
        cues.append(buf)
    blocks = []
    for i, cue in enumerate(cues, 1):
        a, b = cue[0]["start"], cue[-1]["end"]
        text = " ".join(w["word"] for w in cue)
        blocks.append(f"{i}\n{srt_timestamp(a)} --> {srt_timestamp(b)}\n{text}\n")
    dest.write_text("\n".join(blocks) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--modelo", default="medium")
    args = ap.parse_args()
    ddir = video_dir(args.slug)
    meta = json.loads((ddir / "public/audio/audio-meta.json").read_text(encoding="utf-8"))
    video = json.loads((ddir / "video.json").read_text(encoding="utf-8"))
    captions = video.get("captions")
    if not captions:
        # tenta timeline anterior
        prev = ddir / "timeline.json"
        if prev.exists():
            captions = json.loads(prev.read_text(encoding="utf-8")).get("captions")
    if not captions:
        raise SystemExit(
            "Inclua o objeto 'captions' (um texto por arquivo de voz, grafia da tela) "
            "em video.json, como no exemplo da Elgin i9 em timeline.json."
        )

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        raise SystemExit("faster-whisper não está instalado. pip install faster-whisper")

    model = WhisperModel(args.modelo, device="cpu", compute_type="int8")
    all_words = []
    raw = {}
    for seg in meta["segments"]:
        path = ddir / "public/audio/voices" / seg["file"]
        print("transcribe", path.name, flush=True)
        segments, info = model.transcribe(str(path), language="pt", word_timestamps=True, vad_filter=False)
        whispered = []
        asr_text = []
        for s in segments:
            asr_text.append(s.text.strip())
            for w in s.words or []:
                whispered.append({
                    "word": w.word.strip(),
                    "start": round(w.start, 3),
                    "end": round(w.end, 3),
                    "p": round(w.probability, 3),
                })
        official = tokenize_caption(captions[seg["file"]])
        aligned = align(official, whispered)
        offset = seg["start"]
        for w in aligned:
            all_words.append({
                "word": w["word"],
                "start": round(w["start"] + offset, 3),
                "end": round(w["end"] + offset, 3),
                "seg": Path(seg["file"]).stem,
            })
        raw[seg["file"]] = {"asr": " ".join(asr_text), "whispered": whispered, "aligned": aligned}

    out = {
        "duration": meta["duration"],
        "fps": 30,
        "frames": meta["frames"],
        "segments": meta["segments"],
        "captions": captions,
        "words": all_words,
    }
    (ddir / "timeline.json").write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    OUT.mkdir(exist_ok=True)
    (OUT / f"whisper-raw-{ddir.name}.json").write_text(json.dumps(raw, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    srt_path = OUT / f"{ddir.name}.srt"
    write_srt(all_words, srt_path)
    print("words", len(all_words), "duration", meta["duration"], "srt", srt_path)


if __name__ == "__main__":
    main()
