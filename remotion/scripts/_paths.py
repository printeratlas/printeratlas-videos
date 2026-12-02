"""Caminhos comuns dos scripts de áudio (uso: from _paths import ...)."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

REMOTION = Path(__file__).resolve().parent.parent
REPO = REMOTION.parent
SFX = REMOTION / "public-shared" / "sfx"
OUT = REPO / "out"


def video_dir(arg) -> Path:
    """Aceita 'elgin-i9-short' ou 'videos/elgin-i9-short' ou um caminho."""
    p = Path(arg)
    if not p.exists():
        p = REPO / "videos" / arg
    if not (p / "meta.json").exists():
        raise SystemExit(f"{p} não tem meta.json (crie a pasta do vídeo primeiro)")
    return p.resolve()


def find_music() -> Path:
    """Música Sleepy Cat normalizada. NÃO fica no git (licença Mixkit): baixe uma vez em assets/music/."""
    wav = REPO / "assets/music/Sleepy-Cat-loudnorm-I14.wav"
    if wav.exists() and wav.stat().st_size > 1000:
        return wav
    mp3 = REPO / "assets/music/Sleepy-Cat-Alejandro-Magana.mp3"
    if not mp3.exists():
        raise SystemExit(
            "Música não encontrada. Baixe 'Sleepy Cat' (Alejandro Magaña, Mixkit Stock Music Free License) "
            "e salve como assets/music/Sleepy-Cat-Alejandro-Magana.mp3 (essa pasta é ignorada pelo git)."
        )
    print("Normalizando a música (loudnorm I=-14)...")
    wav.parent.mkdir(parents=True, exist_ok=True)
    subprocess.check_call(["ffmpeg", "-y", "-i", str(mp3), "-af", "loudnorm=I=-14:LRA=11:TP=-1.5",
                           "-ar", "48000", "-ac", "2", str(wav)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return wav
