# Short — Elgin i8 não imprime? Instale o driver certo no Windows

- **Formato:** Short 9:16 (1080×1920, 30 fps), ~46 s
- **Página (CTA):** https://printeratlas.com/impressoras-termicas/elgin/i8/
- **Driver (conferido em 04/12/2026):** pacote oficial `Elgin_i8_Windows_Driver_v7.1.7.zip` (GitHub ElginDeveloperCommunity), que traz um único instalador `i8_Windows Driver_V7.17.exe` (Inno Setup "POS Printer Driver V7.17").
- **Telas reais** do instalador e da janela "Install Configuration" capturadas em 04/12/2026 (`public/screens/i8-wiz-*.png`, `i8-cfg0*.png`, `i8-msg-*.png`).
- **Voz:** voz B (Qwen3-TTS 1.7B, clone completo, Kaggle), 3 sementes por frase, escolha por Whisper + medidas.
- **Vídeo longo:** `videos/elgin-i8` (link do longo vai na descrição do Short depois de publicado).

## Trechos

| Arquivo | Fala (grafia para a voz) | Legenda |
|---|---|---|
| `01_abertura.mp3` | Sua Eujim i oito não imprime no Windows? Veja como instalar o drá-iver certo. | Sua Elgin i8 não imprime no Windows? Veja como instalar o driver certo. |
| `02_baixar.mp3` | Baixe o drá-iver da i oito, versão sete ponto um ponto sete, na página do Printer Atlas. Não use o da i nove. | Baixe o driver da i8, versão 7.1.7, na página do PrinterAtlas. Não use o da i9. |
| `03_instalar.mp3` | Extraia o zip, execute como administrador e avance até o fim, com a caixinha do configurador marcada. | Extraia o ZIP, execute como administrador e avance até o fim, com a caixinha do configurador marcada. |
| `04_config.mp3` | Na configuração, deixe o Windows dez, mesmo no onze, e USB. Marque Eujim i oito, que vem desmarcada. | Na configuração, deixe o Windows 10, mesmo no 11, e USB. Marque ELGIN i8, que vem desmarcada. |
| `05_porta.mp3` | Ligue a i oito, conecte o cabo direto no computador e confira a porta USB. Depois, clique em instalar. | Ligue a i8, conecte o cabo direto no computador e confira a porta USB. Depois, clique em instalar. |
| `06_teste.mp3` | Pronto: imprima uma página de teste em Impressoras e scanners. Não imprimiu? Faça o autoteste, segurando o botão de avanço ao ligar. | Pronto: imprima uma página de teste em Impressoras e scanners. Não imprimiu? Faça o autoteste, segurando o botão de avanço ao ligar. |
| `09_fechamento.mp3` | O passo a passo completo está no site printer atlas ponto com. | O passo a passo completo está no site printeratlas.com. |

## Passos conferidos no instalador real

1. Licença: aceitar → Next. 2. Pasta `C:\POS Printer Driver V7.17` → Next. 3. Atalho (opcional) → Next → Install. 4. Finish com "Launch POS Printer Driver V7.17" marcado.
5. Install Configuration: sistema já vem em Windows 10 (a lista vai do XP ao 10; no Windows 11 deixar 10), interface USB, **ELGIN i8 vem desmarcada**, Set Default Printer opcional.
6. Check USB Port (sem impressora: "Have not found a USB printer device !") → Install Now → "Succeed ! Do you want to configure printer now?" (pode responder No).
7. Teste: Configurações › Bluetooth e dispositivos › Impressoras e scanners › ELGIN i8 › Imprimir uma página de teste. Autoteste: desligada, segurar AVANÇO, ligar, soltar após ~2 s.
