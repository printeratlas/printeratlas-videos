# Prompt para colar no Codex (ou outra IA de código)

Copie o bloco abaixo, troque o modelo entre colchetes e cole numa conversa nova com este repositório aberto.

---

Você vai produzir o próximo vídeo do canal Printer Atlas (printeratlas.com) neste repositório: https://github.com/printeratlas/printeratlas-videos. É um repositório **PÚBLICO**: nunca coloque nele senha, token, cookie, `.env`, endereço/login do painel de voz, identificador da voz clonada, áudio de referência da voz, amostras e tomadas `.wav` da voz, instaladores ou drivers de fabricantes, nem dado pessoal.

Modelo: **[ex.: Elgin i8]** · Formato: **[Short 9:16 | longo 16:9]**
Página de referência (única): **[ex.: https://printeratlas.com/impressoras-termicas/elgin/i8/]**

Trabalho para o Aleksey Majeski. Responda em português do Brasil, curto e prático. Não publique nada (YouTube, site, anúncios, afiliados) sem o ok explícito dele. Não invente tela, versão de driver, passo nem métrica.

Leia, nesta ordem: `README.md` (seção "Como adicionar um vídeo novo"), `docs/PROCESSO.md`, `docs/pronuncia.md`, `docs/LICENCAS.md`, `colab/voz_qwen3_tts.ipynb`, e a pasta de um vídeo pronto parecido (`videos/elgin-i9-short/` para Short, `videos/elgin-i9/` para longo).

Regras:
1. Confira a página do modelo no PrinterAtlas: versão do driver, nome do arquivo, gerações irmãs. Se o driver de outro modelo "parece" servir, **não** reutilize telas dele (a i8 tem pacote próprio, diferente da i9).
2. Roteiro com texto falado (`narracao-fish.txt`, só com as grafias de `docs/pronuncia.md`: drá-iver, nôutibúqui, siglas e números por extenso; **texto normal no resto**) e legenda (`captions.json`, grafia correta, mesmas palavras e ordem). Mostre ao Aleksey antes de gerar a voz.
3. A voz é gerada no notebook do Colab (Qwen3-TTS, modo de clonagem completo, referência no Google Drive privado do Aleksey: nunca no repositório) seguindo `docs/PROCESSO.md`. Você não gera nem baixa a voz sozinho: o Aleksey (ou o Grok Bot) roda o notebook e entrega os MP3 finais, que você salva em `videos/<slug>/public/audio/voices/`. Não peça nem grave login/senha/token/áudio de referência. Antes de publicar, siga o *checklist antes de publicar* do `docs/PROCESSO.md`.
4. Telas: só capturas reais (página do site e instalador oficial). Esquema desenhado precisa de legenda dizendo que é esquema. Ilustração: sempre "Não é a <modelo>".
5. Crie `videos/<slug>/` conforme o README, rode os scripts de áudio, faça commit numa branch, abra PR. O GitHub Actions renderiza o MP4 e deixa como artifact para o Aleksey assistir.
6. Antes de qualquer push rode a varredura de segredos descrita no README.
7. Se faltar dado, tela ou autorização, pare e pergunte.
