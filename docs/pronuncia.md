# Guia de pronúncia da narração (voz clonada, Qwen3-TTS)

Objetivo: sotaque neutro/paranaense, com **S sibilante (sem chiado)** e vogais abertas/fechadas certas. A legenda sempre mostra a grafia correta; a grafia abaixo só vai para o texto falado (`narracao-fish.txt`).

## Configuração que funcionou (medida, dez/2026)

- Clonagem em modo **somente timbre** (x-vector da referência, sem texto de referência). No modo completo (ICL com o texto da referência), o modelo puxa o S chiado e fecha o ó de "porta".
- Evidência (F1 do ó tônico; ó aberto tem F1 maior):
  - modo completo: "porta" F1 ≈ 401 Hz, praticamente igual ao controle fechado "pôrta" (≈ 390 Hz); "pórta" ≈ 444 Hz.
  - somente timbre (3 sementes): "resôlve" (fechado) 349–357 Hz contra "resólve" 447–506 Hz; "pôrta" ≈ 346 Hz contra "pórta" 431–496 Hz.
- Evidência do S (centróide espectral do S antes de consoante; /s/ ≈ 5 kHz, /ʃ/ ≈ 3–3,5 kHz):
  - voz real do Aleksey: ≈ 5,0–5,4 kHz em "está", "esta" e "mas";
  - modo completo: ≈ 3,1–3,3 kHz em "teste" (chiado);
  - somente timbre: ≈ 3,8–4,4 kHz;
  - somente timbre com "ss" na coda: "desconecte" passa de 3,2–3,75 kHz para 4,1–4,9 kHz.
- Grafias testadas e descartadas:
  - "ç" no lugar do S: o modelo inventa palavras ("desce segundo osse").
  - "pó-rta": sai "porrita".
  - hífens e vogal dobrada: não ganham do acento simples.

## Regra do S (automática: `s_coda` em textos.py / srule.py)

- S antes de consoante dentro da palavra vira **ss**: desconecte → dessconecte, espere → esspére, teste → tésste, mesmo → mêssmo.
- S ou Z no fim da palavra, antes de consoante ou de pausa, vira **ss**: mais → maiss, dez → déss, vez → vêss.
- Antes de vogal fica como está, porque ali o som já é de Z ("as obras", "dois usam").
- Não mexe em "Windows" nem em siglas.

### Palavras do roteiro afetadas pela regra do S

Nesste, desscobrir, vess, Vamoss, tésste, mósstra, esstá, Depoiss, dicass, impressorass, térmicass, Disspositivoss, dessconecte, esspére, lissta, Disspositivo, dessconhecido, mass, Filass, Pórtass, dass, tráss, esstensão, àss, vezess, desscritor, dessligue, déss, segundoss, mêssmo, assisstência, cosstuma, doiss, raiss, dessmarque, esste, Opçõess, configuraçõess, avançadass, susspensão, ajusste, Outross, atráss, modêloss, parecidoss, pacotess, diferentess, Atlass, váriass, antess, esscâners, ass, antigass, mêssma, Propriedadess, Mosstrar, disspositivos, ocultoss, maiss, pessquise, esscolha, arquivoss, passta, sísstem, Muitass, essess, várioss, sisstema, trêss, nass, oss, doss, próximoss, tutoriaiss

## Vogais abertas (é/ó) e fechadas (ê/ô)

| palavra | grafia falada | motivo |
|---|---|---|
| porta | pórta | vogal aberta |
| portas | pórtas | vogal aberta |
| agora | agóra | vogal aberta |
| volte | vólte | vogal aberta |
| nova | nóva | vogal aberta |
| troca | tróca | vogal aberta |
| troque | tróque | vogal aberta |
| remova | remóva | vogal aberta |
| resolve | resólve | vogal aberta |
| some | sóme | vogal aberta |
| mostra | móstra | vogal aberta |
| modelo | modêlo | vogal fechada |
| modelos | modêlos | vogal fechada |
| aberta | abérta | vogal aberta |
| certa | cérta | vogal aberta |
| certo | cérto | vogal aberta |
| ela | éla | vogal aberta |
| dela | déla | vogal aberta |
| ele | êle | vogal fechada |
| tela | téla | vogal aberta |
| janela | janéla | vogal aberta |
| rede | rêde | vogal fechada |
| espere | espére | vogal aberta |
| elgin | Élgin | vogal fechada |
| erro | êrro | vogal fechada |
| mesmo | mêsmo | vogal fechada |
| mesma | mêsma | vogal fechada |
| novo | nôvo | vogal fechada |
| jogo | jôgo | vogal fechada |
| ordem | órdem | vogal aberta |
| teste | téste | vogal aberta |
| pare | páre | vogal fechada |
| aquele | aquêle | vogal fechada |
| dez | déz | vogal aberta |
| solta | sólta | vogal aberta (não aparece no roteiro, mas fica na regra) |
| cola | cóla | vogal aberta (não aparece no roteiro, mas fica na regra) |
| só | só | vogal aberta |

## Siglas, marcas e termos (grafia falada)

| texto | falado |
|---|---|
| `Hub USB raiz` | râb ú ésse bê raiz |
| `Drivers` | Dráivers |
| `Driver` | Dráiver |
| `printeratlas\.com` | printer atlas ponto com |
| `PrinterAtlas` | Printer Atlas |
| `USB001` | ú ésse bê zero zero um |
| `USB002` | ú ésse bê zero zero dois |
| `USB` | ú ésse bê |
| `drivers` | dráivers |
| `driver` | dráiver |
| `TM-T20II` | tê ême tê vinte dois |
| `TM-T20` | tê ême tê vinte |
| `MP-4200 TH` | ême pê quarenta e dois zero zero tê agá |
| `MP-4200 HS` | ême pê quarenta e dois zero zero agá ésse |
| `Epson` | Épson |
| `Bematech` | Bematéc |
| `COM e LPT` | cóm e éle pê tê |
| `COM3` | cóm três |
| `COM7` | cóm séte |
| `COM` | cóm |
| `PDV` | pê dê vê |
| `Spooler` | Spúler |
| `spooler` | spúler |
| `spool` | spúl |
| `System32` | sístem trinta e dois |
| `PRINTERS` | printers |
| `hub` | râb |
| `scanners` | escâners |
| `like` | láique |
| `do tipo A para B` | do tipo á para bê |
| `Faça` | Fássa |

## Legenda = fala

- Toda troca falada tem que ser só de pronúncia, nunca de palavra. Exemplos: Faça → "Fássa", e não "Faz"; hub → "râb", e não "concentrador de portas".
- Depois de gerar a voz, rodar `voice_words.py`, que alinha as palavras pelo whisper, e comparar legenda com whisper trecho a trecho. As únicas diferenças aceitas são de grafia (USB001 × "USB 001", printeratlas.com × "printer atlas .com").

## Outros ajustes que a medição mostrou

- **Ritmo.** No modo somente timbre o modelo fala uns 12% mais devagar. Por isso os trechos passam por `atempo=1.12` no ffmpeg, que acelera sem mudar o tom. O Short ficou com 52,6 s.
- **Elisão do "e" final antes de "a".** "desligue a impressora" e "ligue a impressora" saem como "desliga a" e "liga a", e aí a fala não bate com a legenda. Nesses casos, testar variantes e escolher pela comparação com o whisper.
- **"várias vezes".** Com "ss" nas duas palavras ("váriass vezess"), o modelo embola a fala. O whisper ouve "VZs".
- **"no escuro".** "esscuro" saía "escro". O roteiro passou a dizer "no chute", e a legenda acompanhou.
- **Spooler.** "o spúler" é ouvido pelo whisper como "os puller", porque o S de "spúler" se cola ao "o". O som é o mesmo e a fala está certa; é só limitação da transcrição.

## Checklist ao gerar uma voz nova

1. Montar o texto falado com `textos.py`: legenda, depois vogais, siglas e regra do S.
2. Gerar no modo somente timbre (`VOZ_MODO="somente timbre"`).
3. Converter para MP3 com `atempo=1.12`.
4. Rodar `voice_words.py` e comparar legenda com whisper. Divergência de palavra real exige regerar o trecho; divergência só de grafia pode ficar.
5. Para conferir, medir F1 de "porta"/"resolve" e o centróide do S com praat-parselmouth.
