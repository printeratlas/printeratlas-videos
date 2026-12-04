# Guia de pronúncia da narração (voz clonada, Qwen3-TTS)

Este é o **único** guia de pronúncia do repositório (ele juntou o antigo `pronunciacao.md`, que era da voz anterior). O texto que a voz **lê** (`narracao-fish.txt`) não é o mesmo da **legenda** (`captions.json`). Na tela, na legenda e na descrição do YouTube a grafia é sempre a correta. O processo completo está em [`PROCESSO.md`](PROCESSO.md).

## Configuração padrão (decisão do Aleksey, 03/12/2026, aprovada nos vídeos USB v2)

- **Referência padrão: v2 ("voz B").** É a gravação nova do Aleksey, lendo um texto sobre impressora USB, de onde sai o trecho contínuo `referencia_aleksey_v2_trecho` (30,7 s, mono, 24 kHz), com a transcrição corrigida à mão como texto da referência. O trecho tem "resolver", "USB", "Windows", "porta", "dispositivo" e "driver". O áudio fica **fora do repositório** (Google Drive privado do Aleksey, pasta `printeratlas-voz`) e **nunca** é commitado.
- Modelo: Qwen3-TTS 1.7B Base, clonagem no modo **completo** (áudio mais texto da referência). O modo "somente timbre" foi reprovado: deixa a voz robótica.
- A voz tem que manter a **dinâmica humana**, com ritmo um pouco rápido e natural. Na escolha das tomadas vale primeiro a naturalidade e o ritmo, depois a medição.
- **Sotaque neutro/paranaense:** sem S chiado (estilo carioca/Portugal) e com vogais abertas onde cabem ("resólve", "pórta"). Isso se consegue com a referência certa e escolhendo a tomada, **não** com acentos no texto.
- **Texto falado = texto normal.** Com a referência v2, palavras como "Windows", "porta", "resolve" e "USB" já saem certas sem acento nem troca de letra. Exemplo: o F1 do "ó" de porta/resolve fica entre 415 e 500 Hz, ou seja, aberto. A grafia "Uíndous" foi testada e ficou pior que "Windows".
- **Nada de acentuação ou troca de letras em massa.** Só se altera uma palavra pontual quando o Aleksey ouvir um erro, e só nas frases que têm essa palavra. (Quando se tentou em massa, saiu "dispositivós" e a voz ficou pior.)

## Alterações pontuais aprovadas (referência v2)

| legenda | texto falado | motivo |
|---|---|---|
| driver / drivers | **drá-iver / drá-ivers** | deve soar "Drá-i-ver": três sílabas, á aberto e tônico. Sem a grafia sai "draiver". Testamos também dráiver, drá iver, drá-i-ver, dráever e drá-i-vêr: "drá-iver" deu o á mais longo e aberto e manteve o "ver" no fim (drá-i-ver e drá-i-vêr viraram "dráivi") |
| notebook / notebooks | **nôutibúqui / nôutibúquis** | 04/12/2026: com "nôutibuk" o Aleksey ainda ouviu sotaque de Portugal (K final engolido). "nôutibúqui" (vogal final explícita) deu oclusão do K (~110 ms) seguida de vogal final (~110 ms) em 6 sementes; "nôutibúque" saiu com vogal final mais curta (60–90 ms). Antes: "noubuk" sem grafia; "nôutibuks" = Portugal |
| megas | **mégas** | 04/12/2026: "megas" soava Portugal (é fechado/átonas reduzidas). Só na frase em que aparece |
| Painel de Controle (só no longo, 2:24) | **Painel de Contrôle** | o "o" de "Controle" saía fechado ou puxado para Portugal. O `narracao-fish.txt` guarda "Controle"; o acento é só dica na hora de gerar |
| hub | **râbi** (antes "râb") | **só nos pedaços em que a tomada engolia o "hub"** (aconteceu num pedaço da seção de energia do longo). Nos demais, "hub" normal |
| USB | **USB** (normal) | com a referência v2 sai certo. A grafia **ú ésse bê** é o plano B (era necessária com a referência v1): use só se alguém ouvir "usb" errado |

## Evitar sotaque de Portugal (04/12/2026)

O português europeu (PE) **reduz ou engole as vogais átonas** e os finais de palavra ("dente" ≈ "dent", "menino" ≈ "mnino"), chia o S antes de consoante e no fim ("mesmo" ≈ "mejmo", "pastos" ≈ "paxtux") e tolera consoante no fim da sílaba ("notebook" com K mudo). O português brasileiro (PB) mantém **todas as vogais plenas**, abre a tônica ("pórta", "mégas"), põe um **"i" de apoio** depois de consoante final ou de encontro que não forma grupo ("ab**i**surdo", "notebook" = "nôutibúqui", "hub" = "râbi"), troca "-e" final por "i" e "-o" final por "u" e usa S sibilante.

Regras para o texto falado (só na palavra que o Aleksey ouvir errado, nunca em massa):
1. **Estrangeirismo terminado em consoante** (book, hub, ping, zip, like…): escreva a vogal de apoio no fim: `nôutibúqui`, `râbi`. Sem isso o modelo tende a cortar a consoante, que é o traço de PE mais audível.
2. **Vogal tônica que deve ser aberta** e sai fechada: acento agudo (`mégas`, `pórta`, `resólve`).
3. **"e" átono entre consoantes** que some: confira a palavra no Whisper e na energia; se encurtar, gere mais sementes antes de mexer na grafia.
4. Conferir: Whisper (palavra certa) **e** a medida do fim da palavra (`parselmouth`): oclusão curta (80–150 ms) seguida de trecho vozeado (≥ 80 ms) = consoante + vogal final presentes.
5. Sempre mandar a frase corrigida para o Aleksey ouvir antes de publicar.

Fontes: Instituto Camões, "A Pronúncia do Português Europeu"; Wikipédia, "Fonologia da língua portuguesa"; linguagem.pt, "Diferenças entre o PE e o PB".

## Siglas e números (só a forma falada, a legenda não muda)

| legenda | falado |
|---|---|
| PDV | pê dê vê |
| COM, COM3, COM7 / Portas COM e LPT | cóm, cóm três, cóm sete / Portas cóm e éle pê tê |
| USB001 / USB002 | USB zero zero um / USB zero zero dois |
| TM-T20 / TM-T20II | tê eme tê vinte / tê eme tê vinte dois |
| MP-4200 TH / HS | ême pê quarenta e dois zero zero, tê agá / agá ésse |
| System32 | System trinta e dois |
| tipo A para B | tipo á para bê |
| printeratlas.com / PrinterAtlas | printer atlas ponto com / Printer Atlas |

Ficam com a grafia normal: Spooler, Epson, Bematech, scanners e like. Se o Aleksey ouvir algum deles errado, entra na tabela de alterações pontuais. O notebook de voz aplica estas trocas sozinho (lista `GLOSSARIO`, etapa 6); manter as duas listas iguais.

## Legenda = fala

- A legenda mostra a grafia correta e tem as **mesmas palavras, na mesma ordem**, do que é falado. Nunca trocar uma palavra só no áudio.
- Depois de gerar, alinhar com o Whisper (`remotion/scripts/voice_words.py`, ou a etapa 14 do notebook) e comparar legenda com transcrição trecho a trecho. Se uma palavra foi trocada ou engolida, regerar **só aquele pedaço** com outra semente.
- Diferenças só de grafia ficam como estão: "os pullers" para "o Spooler", "printeratlas .com", "USB 001".
- O Whisper escreve o que *ouviu*, não o que está certo ("Eujim" pode virar "Eugen"). Ele filtra, **quem decide é o ouvido**.

## Vídeos antigos (Elgin/Epson, voz do painel anterior) — referência histórica

Os vídeos anteriores (Elgin i9, Elgin i8, Epson TM-T20) foram narrados com **outra voz** (painel de voz anterior), com estas grafias, que **não foram testadas com o Qwen3-TTS v2**. O Short da Elgin L42 Pro Full já usou o Qwen3-TTS, mas com a referência antiga (v1, com a grafia "dráiver"). Se for regravar algum deles com o Qwen, comece pelo texto normal (como acima) e só adapte o que o Aleksey ouvir errado.

| Na tela / na legenda | Texto que era usado na voz antiga |
|---|---|
| Elgin | Eujim |
| i9 | i nove |
| Epson | Épson |
| TM-T20 | tê eme tê vinte |
| TM-T20II, III, IV, X | tê vinte 2, tê vinte 3, tê vinte 4, tê vinte xis |
| USB | u esse bê |
| TMUSB | tê eme u esse bê |
| APD | A P D |
| 5.13 | cinco ponto treze |
| 80 mm / 58 mm | oitenta / cinquenta e oito milímetros |
| hub | concentrador de portas |
| Nome de arquivo em inglês (APD_513_T20.zip, .exe) | não ler o nome do arquivo: "o pacote oficial" / "o instalador oficial" (o nome aparece na tela) |

Abertura padrão dos Shorts antigos (narração): "Sua \<pronúncia do modelo\> não imprime no Windows? Nesse tutorial, em menos de 2 minutos, você vai conseguir instalar sua impressora, rápido e fácil." Legenda: "Sua \<Modelo\> não imprime no Windows? Neste tutorial, em menos de 2 minutos, você instala sua impressora. Rápido e fácil."

## Histórico do que foi testado

- **Referência v1** (14 s, texto bíblico): precisava de grafias como resólve, pórta e ú ésse bê para abrir as vogais. Foi substituída pela v2.
- O **F1** é o formante que separa vogal aberta de fechada: ó aberto tem F1 maior (cerca de 415 a 590 Hz). Com a v1 o ó saía fechado (cerca de 350 Hz).
- **Modo "somente timbre"** e a **regra "ss" no S de fim de sílaba** (para tirar o chiado): reprovados (robótico / sem dinâmica).
- **"Uíndous"** para Windows: pior que "Windows" com a referência v2.
- **Faça → "Fássa"** e **pare → "páre"**: grafias da rodada de acentos em massa, abandonadas. **hub → "râb"** só vale pontual, nos pedaços em que o "hub" é engolido.
- **dots.tts-soar:** rejeitado (ver `PROCESSO.md`, seção "O que foi testado e rejeitado").
