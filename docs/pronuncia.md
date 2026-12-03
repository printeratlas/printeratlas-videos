# Guia de pronúncia da narração (voz clonada, Qwen3-TTS)

## Regra principal (decisão do Aleksey, 03/12/2026)

- A voz tem que manter a **dinâmica humana**, com ritmo um pouco rápido e natural. Por isso a clonagem é no modo **completo**: áudio de referência mais o texto da referência.
- **Nada de acentuação ou troca de letras em massa.** O texto falado usa a grafia normal do português. Testamos acentuar tudo e trocar todo S de fim de sílaba por "ss", e o resultado ficou artificial ("dispositivós").
- Só se altera uma palavra **pontual** quando o Aleksey ouvir um erro, e só nas frases que têm essa palavra.
- Na escolha das tomadas vale primeiro a naturalidade e o ritmo, com duração próxima da versão aprovada. A medição vem depois.

## Alterações pontuais aprovadas

| palavra | texto falado | motivo |
|---|---|---|
| resolve | resólve | saía com o fechado |
| porta / portas | pórta / pórtas | saía com o fechado |
| USB | ú ésse bê | soletrado em português, com o "é" de "ésse" aberto |
| solta | sólta | saía com o fechado (regra pronta, ainda não usada) |

## Termos estrangeiros e siglas (só a pronúncia, a palavra não muda)

| texto | falado |
|---|---|
| driver / drivers | dráiver / dráivers |
| Spooler | spúler |
| hub (Hub USB raiz) | râb (râb ú ésse bê raiz) |
| printeratlas.com / PrinterAtlas | printer atlas ponto com / Printer Atlas |
| USB001 / USB002 | ú ésse bê zero zero um / dois |
| PDV | pê dê vê |
| COM, COM3, COM7 / COM e LPT | cóm, cóm três, cóm sete / cóm e éle pê tê |
| Epson / Bematech | Épson / Bematéc |
| TM-T20 / TM-T20II | tê eme tê vinte / tê eme tê vinte dois |
| MP-4200 TH / HS | ême pê quarenta e dois zero zero tê agá / agá ésse |
| System32 | sístem trinta e dois |
| scanners / like | escâners / láique |
| tipo A para B | tipo á para bê |

## Legenda = fala

- A legenda mostra a grafia correta e tem as **mesmas palavras, na mesma ordem**, do que é falado. Nunca trocar uma palavra só no áudio (exemplo errado: legenda "Faça", fala "Faz").
- Depois de gerar, rodar `remotion/scripts/voice_words.py`, que usa o whisper para alinhar palavra a palavra, e comparar legenda com transcrição trecho a trecho. Se uma palavra foi trocada ou engolida, regerar o trecho com outra semente.
- Diferenças só de grafia ficam como estão: "USB 001", "printer atlas .com", "os puller" para "o spúler", "conserta" para "COM certa".

## Histórico das medições (para referência)

- A altura do S foi medida em kHz: S sibilante fica perto de 5 kHz, S chiado perto de 3 kHz. O F1 é o formante que separa vogal aberta de fechada: ó aberto tem F1 maior.
- No modo "somente timbre", sem o texto da referência, o S chiava menos (≈ 4 a 4,5 kHz contra 3,1 a 3,3 kHz) e o ó abria mais (F1 de "pórta" ≈ 430 a 500 Hz contra ≈ 346 Hz do controle fechado "pôrta").
- Mas nesse modo a fala ficou lenta e sem dinâmica, e o Aleksey preferiu a naturalidade do modo completo.
