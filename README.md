# printeratlas-videos

Montagem automática dos vídeos do canal **Printer Atlas** com [Remotion](https://www.remotion.dev). O GitHub Actions renderiza o MP4 sozinho e deixa o arquivo como *artifact* (14 dias). **Nada é enviado ao YouTube**: publicar é sempre decisão do Aleksey, depois de assistir.

> ⚠️ **Repositório PÚBLICO.** Nunca commite senha, token, cookie, `.env`, endereço/login do painel de voz, identificador da voz clonada, amostras de voz de treino, instaladores/drivers de fabricantes ou dados pessoais. Ver [`docs/LICENCAS.md`](docs/LICENCAS.md).

## Estrutura

```
remotion/                   projeto Remotion COMPARTILHADO (componentes, cenas, scripts)
  src/                      Composition (16:9 longo), shorts/ (9:16), components/, scenes/
  src/shorts/defs/          cena-a-cena de cada Short (elgin.tsx, epson.tsx, ...)
  public-shared/            ícone, ilustração, foto USB, SFX (comuns a todos os vídeos)
  scripts/                  render.mjs, list-videos.mjs, verify-video.sh, scripts de áudio (Python)
videos/<slug>/              UMA pasta por vídeo
  meta.json                 kind (long|short), título, página, status (pronto|sem-narracao|publicado)
  roteiro.md                roteiro, narração (pronúncia) e legenda
  video.json + timeline.json         (longo) cenas e tempo de cada palavra
  short.spec.json, captions.json,
  voice-words.json, short.timeline.json   (Short) cortes de voz, legenda e tempos
  public/audio/voices/*.mp3 narração final por trecho
  public/audio/*.m4a        áudio mixado (voz + música baixa)
  public/screens/*.png      telas reais (site e instalador)
.github/workflows/render.yml  render automático
docs/                       processo (PROCESSO.md), pronúncia, licenças, prompt para o Codex
colab/                      notebook que gera a voz (Qwen3-TTS) no Colab
kaggle/                     o mesmo notebook para o Kaggle (GPU grátis, ~30 h/semana) + modelo do kernel-metadata
```

Vídeos hoje: `usb-nao-reconhece` (longo) e `usb-nao-reconhece-short`, os dois com a voz Qwen3-TTS (v2, o padrão atual); `elgin-i9` (longo 16:9), `elgin-i9-short`, `epson-tm-t20-short` e `elgin-i8-short`, com a voz do painel anterior, e `elgin-l42-pro-full-short`, com o Qwen3-TTS e a referência antiga (v1).

## Renderizar

**No GitHub (padrão):** Actions → *Render videos* → *Run workflow* → slug do vídeo (ou `all`).
Também roda sozinho a cada push em `videos/**`, só para os vídeos alterados. O MP4 aparece no fim da execução, em *Artifacts* (`video-<slug>`), junto com um frame de amostra e a conferência do ffprobe. Opção `release`: publica o MP4 como GitHub Release (fica **público**: só use depois do ok para publicar).

**Na sua máquina** (Node 22, ffmpeg, Chrome):

```bash
cd remotion && npm ci
node scripts/render.mjs elgin-i9-short            # gera ../out/elgin-i9-short.mp4
# se o Chrome não for achado: --browser /usr/bin/google-chrome-stable
cd .. && remotion/scripts/verify-video.sh out/elgin-i9-short.mp4 elgin-i9-short   # ffprobe + frame
```

## Como adicionar um vídeo novo (passo a passo)

Exemplo: Short da **Elgin i8** (`elgin-i8-short`, já tem roteiro em `videos/elgin-i8-short/`).

1. **Branch e pasta.** `git switch -c video/<slug>` e copie a pasta de um vídeo parecido (`videos/elgin-i9-short/` para Short, `videos/elgin-i9/` para longo) para `videos/<slug>/`. Use o slug em minúsculas com hífens.
2. **Confira a página** do modelo no printeratlas.com (versão do driver, nome do arquivo, modelos irmãos). Não reutilize telas de outro driver.
3. **Roteiro.** Escreva `roteiro.md` com a narração (pronúncia, ver `docs/pronuncia.md`) e a legenda (grafia correta). Short: 45–60 s. Longo: abaixo de 2 min. Mostre ao Aleksey.
4. **Voz.** Gere os MP3 no notebook do Colab (seção *Narração com a voz clonada*, abaixo; passo a passo em `docs/PROCESSO.md`) a partir do texto falado `videos/<slug>/narracao-fish.txt` (formato `[01_abertura.mp3]` + texto) e da legenda `captions.json`. Salve um MP3 por trecho em `videos/<slug>/public/audio/voices/` (`01_abertura.mp3`, `02_passo1.mp3`, … `09_fechamento.mp3`). **Só o MP3 final entra no git**: nunca o áudio de referência, amostras, `.wav`, login, URL de painel ou ID de voz.
5. **Telas reais.** Capture a página do PrinterAtlas e o instalador oficial (Windows) e salve em `videos/<slug>/public/screens/`. Não commite o instalador, só as imagens.
6. **Meta.** Edite `meta.json` (`slug`, `kind`, `shortId` se Short, `title`, `pageUrl`, `status: "pronto"`). Com `"status": "sem-narracao"` o Actions ignora o vídeo.
7. **Áudio e tempos** (precisa de `ffmpeg` e `pip install faster-whisper`; música em `assets/music/`, ver `docs/LICENCAS.md`):
   - **Short:**
     ```bash
     python3 remotion/scripts/voice_words.py --voices videos/<slug>/public/audio/voices \
       --captions videos/<slug>/captions.json --out videos/<slug>/voice-words.json
     # ajuste cortes e cliques em videos/<slug>/short.spec.json
     python3 remotion/scripts/make_short.py videos/<slug>/short.spec.json
     ```
     Gera `public/audio/short-<id>.m4a` e `short.timeline.json`. Depois copie `remotion/src/shorts/defs/elgin.tsx` para `<id>.tsx`, troque telas, destaques (`box` em pixels da imagem) e cliques (`R('trecho', segundo_no_mp3)`), e registre o id em `SHORTS` no `remotion/src/shorts/TutorialVertical.tsx`.
   - **Longo:** preencha `video.json` (veja `docs/video.modelo.json`), com `captions` (um texto por MP3), e rode
     `python3 remotion/scripts/prepare_audio.py <slug>` e `python3 remotion/scripts/whisper_words.py <slug>`.
   - **Longo montado em TSX** (`kind: long-def`, como `usb-nao-reconhece`): `voice_words.py` e depois `make_short.py videos/<slug>/long.spec.json`; ver o passo 8 de `docs/PROCESSO.md`.
8. **Teste local rápido** (opcional): em `remotion/`, `node scripts/render.mjs <slug> --frames 0-89` (3 s da abertura).
9. **Varredura de segredos** antes de commitar (obrigatório, repo público):
   ```bash
   git add -A && git diff --cached --name-only        # só o que deve ir: mp3 finais, png, json, md, tsx
   git diff --cached | rg -i "(api[_-]?key|secret|token|passw|senha|cookie|bearer|workers\.dev|fish|reference_id|BEGIN .*PRIVATE|gh[pousr]_[A-Za-z0-9]{20,}|AKIA)"
   ```
   O comando de busca deve voltar vazio (arquivos `.wav`, `.zip`, `.exe` e pastas como `fish-raw/` já são ignorados pelo `.gitignore`). Nenhum arquivo acima de ~50 MB.
10. **Commit, push e PR.** O push em `videos/**` dispara o render. Baixe o MP4 em *Actions → execução → Artifacts*, assista inteiro e confira: palavras coladas, cursor no botão certo, ilustração legendada, duração.
11. **Publicar:** só com o ok do Aleksey (título/descrição em `roteiro.md`). Para substituir um vídeo no ar: upload novo e o antigo vira privado, nunca excluir.

## Narração com a voz clonada (Colab gratuito)

[![Abrir no Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/printeratlas/printeratlas-videos/blob/main/colab/voz_qwen3_tts.ipynb)

O notebook [`colab/voz_qwen3_tts.ipynb`](colab/voz_qwen3_tts.ipynb) reproduz o processo aprovado dos vídeos *USB não reconhece* v2: [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) 1.7B Base (Apache 2.0) em **modo de clonagem completo** com a referência "voz B", 2–3 tomadas por frase, escolha com Whisper + medidas, regravação só das frases ruins, normalização em −16 LUFS e MP3 44,1 kHz mono 128 kbps. Abra o link, escolha a GPU T4, preencha o `slug` e rode as células em ordem. Ele lê `videos/<slug>/narracao-fish.txt` direto deste repositório.

Resumo: [`docs/PROCESSO.md`](docs/PROCESSO.md) (passo a passo, checklist antes de publicar, o que foi rejeitado, incluindo o teste do dots.tts) e [`docs/pronuncia.md`](docs/pronuncia.md) (como escrever o texto falado).

**Alternativa: Kaggle.** Se o Colab estiver sem GPU, use [`kaggle/voz_qwen3_tts_kaggle.ipynb`](kaggle/voz_qwen3_tts_kaggle.ipynb) (mesmo processo, ~30 h de GPU grátis por semana; como rodar em [`docs/PROCESSO.md`](docs/PROCESSO.md), seção 3.4). A referência fica num dataset **privado** do Kaggle (`printeratlas-voz`).

> 🔒 O áudio de referência (a voz) **nunca** entra neste repositório. Ele fica no **Google Drive privado** do Aleksey, na pasta `printeratlas-voz` (`referencia_aleksey_v2_trecho.wav` + `.txt`), e o notebook lê de lá. No Kaggle, ele fica no dataset **privado** `printeratlas-voz` (nunca público). O notebook é salvo sem saídas; não salve cópias com saídas aqui.

## Regras

- Só ferramentas gratuitas. Repo público: Actions sem limite de minutos.
- Nada de upload automático no YouTube.
- Música "Sleepy Cat" (Mixkit) não é versionada; só o áudio mixado.
- Prompt pronto para o Codex: [`docs/PROMPT-PARA-IA.md`](docs/PROMPT-PARA-IA.md). Processo completo: [`docs/PROCESSO.md`](docs/PROCESSO.md).
