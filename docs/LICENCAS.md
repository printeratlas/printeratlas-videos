# Licenças e regra "só ferramenta gratuita"

Nada aqui é pago. Não assine serviço, não gaste crédito de API e não use gerador de vídeo/imagem pago.

## O que pode usar

- Remotion (React para vídeo): grátis para indivíduos e empresas de até 3 pessoas. https://www.remotion.dev/docs/licensing
- ffmpeg/ffprobe, Python, faster-whisper: livres e locais.
- Tipografia Inter (SIL OFL) via `@remotion/google-fonts`.
- Música "Sleepy Cat", Alejandro Magaña, Mixkit Stock Music Free License. **A faixa original NÃO fica no repositório** (a licença não permite redistribuir a música avulsa). Só entra o áudio já mixado do vídeo (`public/audio/*.m4a`). Para mixar um vídeo novo, baixe a faixa no Mixkit e salve em `assets/music/Sleepy-Cat-Alejandro-Magana.mp3` (pasta ignorada pelo git).
- Foto do conector USB: Evan-Amos, CC0.
- Ilustração de impressora térmica: original PrinterAtlas. Sempre legendada como ilustração ("Não é a <modelo>").
- Recortes do site printeratlas.com e telas do instalador oficial: capturas para o tutorial, com crédito na descrição.

## Voz

Vídeos novos (a partir de *USB não reconhece* v2): a narração é a voz do próprio Aleksey Majeski, recriada com IA pelo **Qwen3-TTS 1.7B Base** (Apache 2.0, uso comercial liberado) a partir de uma gravação dele. A gravação de referência fica fora do repositório. O YouTube recebe a marcação de conteúdo alterado por IA.

Vídeos anteriores (Elgin i9, i8, Epson…): voz "Alex", gerada num painel privado, cujos termos do plano gratuito são não comerciais; isso já foi combinado com o Aleksey. Se a série for monetizada, vale reler os termos ou regravar com o Qwen3-TTS.

Modelos de voz testados e **descartados** por licença não comercial: F5-TTS PT-BR, OmniVoice, XTTS (CPML), Breeze-TTS-2 PT-BR. Testados e rejeitados por qualidade: dots.tts-soar (Apache 2.0) e Chatterbox PT-BR (MIT); detalhes em `PROCESSO.md`.

## O que NUNCA entra neste repositório (ele é público)

Senhas, tokens, chaves de API, cookies, `.env`; endereço ou login do painel de voz; identificador do modelo de voz clonada; áudio de referência da voz, amostras e tomadas `.wav` da voz; instaladores e drivers de fabricantes (`.exe`, `.zip`...); dados pessoais. O `.gitignore` bloqueia os formatos mais comuns; mesmo assim, olhe o `git status` antes de cada commit.
