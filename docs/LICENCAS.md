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

A narração é a voz do próprio Aleksey Majeski, recriada com IA (voz "Alex"), gerada num painel privado dele. Os termos do plano gratuito do serviço de voz são não comerciais; isso já foi combinado com o Aleksey. Se a série for monetizada, vale reler os termos.

## O que NUNCA entra neste repositório (ele é público)

Senhas, tokens, chaves de API, cookies, `.env`; endereço ou login do painel de voz; identificador do modelo de voz clonada; amostras de voz usadas para treinar a clonagem; instaladores e drivers de fabricantes (`.exe`, `.zip`...); dados pessoais. O `.gitignore` bloqueia os formatos mais comuns; mesmo assim, olhe o `git status` antes de cada commit.
