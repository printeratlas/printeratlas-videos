# Guia de pronúncia da narração (voz clonada, Qwen3-TTS)

## Configuração padrão (decisão do Aleksey, 03/12/2026)

- **Referência padrão: v2.** É a gravação nova do Aleksey, lendo um texto sobre impressora USB, de onde sai o trecho contínuo `referencia_aleksey_v2_trecho` (30,7 s), com a transcrição corrigida à mão como texto da referência. O trecho tem "resolver", "USB", "Windows", "porta", "dispositivo" e "driver". O áudio fica **fora do repositório** e nunca é commitado.
- Modelo: Qwen3-TTS 1.7B Base, clonagem no modo **completo** (áudio mais texto da referência). O modo "somente timbre" foi reprovado porque deixa a voz robótica.
- A voz tem que manter a **dinâmica humana**, com ritmo um pouco rápido e natural. Na escolha das tomadas vale primeiro a naturalidade e o ritmo, depois a medição.
- **Texto falado = texto normal.** Com a referência v2, palavras como "Windows", "porta", "resolve" e "USB" já saem certas sem acento nem troca de letra. Exemplo: o F1 do "ó" de porta/resolve fica entre 415 e 500 Hz, ou seja, aberto. A grafia "Uíndous" foi testada e ficou pior que "Windows".
- **Nada de acentuação ou troca de letras em massa.** Só se altera uma palavra pontual quando o Aleksey ouvir um erro, e só nas frases que têm essa palavra.

## Alterações pontuais aprovadas (referência v2)

| palavra | texto falado | motivo |
|---|---|---|
| driver / drivers | **drá-iver / drá-ivers** | deve soar "Drá-i-ver": três sílabas, á aberto e tônico. Sem a grafia sai "draiver". Também testamos dráiver, drá iver, drá-i-ver, dráever e drá-i-vêr: "drá-iver" deu o á mais longo e aberto e manteve o "ver" no fim (drá-i-ver e drá-i-vêr viraram "dráivi"). |
| notebook / notebooks (só no longo, 1:15 e 2:38) | **nôutibuk / nôutibukes** | sem a grafia saía "noubuk" (sumia o "ti"); com "nôutibuks" soava português de Portugal. Escolhidas pelo Aleksey (03/12/2026) |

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

Ficam com a grafia normal: Spooler, hub, Epson, Bematech, scanners e like. Se o Aleksey ouvir algum deles errado, entra na tabela de alterações pontuais.

## Legenda = fala

- A legenda mostra a grafia correta e tem as **mesmas palavras, na mesma ordem**, do que é falado. Nunca trocar uma palavra só no áudio.
- Depois de gerar, alinhar com o whisper (`remotion/scripts/voice_words.py`) e comparar legenda com transcrição trecho a trecho. Se uma palavra foi trocada ou engolida, regerar o trecho com outra semente.
- Diferenças só de grafia ficam como estão: "os pullers" para "o Spooler", "printeratlas .com", "USB 001".

## Histórico

- Referência v1, de 14 s com texto bíblico: precisava de grafias como resólve, pórta e ú ésse bê para abrir as vogais. Foi substituída pela v2.
- O F1 é o formante que separa vogal aberta de fechada: ó aberto tem F1 maior (cerca de 450 a 550 Hz). Com a v1 o ó saía fechado (cerca de 350 Hz).
