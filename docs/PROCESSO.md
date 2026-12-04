# Processo dos vídeos — Printer Atlas

Guia passo a passo, para quem nunca fez um vídeo aqui. Foi escrito a partir do que **realmente** foi feito nos vídeos *USB não reconhece* (longo + Short, versão 2, dezembro de 2026), aprovados pelo Aleksey como padrão: a voz saiu do **Qwen3-TTS 1.7B Base em modo de clonagem completo**, com a gravação "voz B" do Aleksey como referência.

O visual segue o padrão aprovado da Elgin i9 (https://youtu.be/ErhbvrSK0jo): motion graphics em Remotion, telas reais com zoom e cursor, legendas palavra a palavra, música baixa com ducking.

**Regras fixas:** só ferramenta gratuita; não inventar versão de driver nem passo; **nada é publicado sem o ok do Aleksey**; repositório público = **nada sensível** (ver o fim deste arquivo).

Documentos ligados a este: [`pronuncia.md`](pronuncia.md) (como escrever o texto falado), [`../colab/voz_qwen3_tts.ipynb`](../colab/voz_qwen3_tts.ipynb) (gera a voz no Colab) e [`../kaggle/voz_qwen3_tts_kaggle.ipynb`](../kaggle/voz_qwen3_tts_kaggle.ipynb) (a mesma coisa no Kaggle), [`LICENCAS.md`](LICENCAS.md), [`PROMPT-PARA-IA.md`](PROMPT-PARA-IA.md).

## Visão geral

| # | Etapa | Onde |
|---|---|---|
| 1 | Escolher a página e escrever o roteiro | repositório |
| 2 | Escrever o **texto falado** (grafias de pronúncia) e a **legenda** | `narracao-fish.txt` e `captions.json` |
| 3 | Gerar a voz (2–3 tomadas por frase) | Colab ou Kaggle (notebook) |
| 4 | Escolher as tomadas (Whisper + medidas + ouvido) | Colab |
| 5 | Regravar só as frases ruins | Colab |
| 6 | Normalizar e exportar MP3 | Colab |
| 7 | Conferir legenda = fala | Colab |
| 8 | Tempos das palavras e montagem do áudio | scripts do repositório |
| 9 | Render no GitHub Actions e revisão | GitHub |
| 10 | Checklist e ok do Aleksey | — |
| 11 | Publicar (só com o ok) | YouTube |

## 1. Página e roteiro

1. Escolha **uma** página do PrinterAtlas por vídeo e confira versão do driver, nome do arquivo e modelos irmãos. Não reutilize tela de outro driver.
2. Roteiro em `videos/<slug>/roteiro.md`. Short: 45–60 s. Longo: o que o assunto pedir (o *USB não reconhece* tem 6 min). Mostre ao Aleksey antes de gerar a voz.

## 2. Texto falado e legenda

São **dois textos diferentes**, com as mesmas palavras na mesma ordem:

- **Legenda** (`captions.json`, na grafia correta): `"Sua impressora USB não é reconhecida no Windows?"`
- **Falado** (`narracao-fish.txt`, com grafias de pronúncia só onde a voz erra): `"…reinstalar o drá-iver…"`. O nome do arquivo é histórico (vinha da voz antiga); o conteúdo é o texto que a voz lê.

Formato do `narracao-fish.txt` (um bloco por MP3):

```
[01_abertura.mp3]
Texto falado do primeiro trecho.

[02_teste.mp3]
Texto falado do segundo trecho.
```

Regra de ouro: **texto normal por padrão**. Só troque a grafia de uma palavra quando alguém **ouvir** um erro (tabela em [`pronuncia.md`](pronuncia.md): `drá-iver`, `nôutibúqui`/`nôutibúquis`, `Contrôle`, `râb`, siglas e números por extenso). Nada de acentuar o texto todo: isso já foi testado e piorou.

## 3. A voz: referência, modelo e geração

### 3.1 A referência (voz B) — fica FORA do repositório

- Arquivos: `referencia_aleksey_v2_trecho.wav` e `referencia_aleksey_v2_trecho.txt`.
- **Onde guardar:** no Google Drive do Aleksey, pasta **`printeratlas-voz`** (em *Meu Drive*), **privada, sem link compartilhado**. O notebook monta o Drive e lê de lá. Não existem esses arquivos no GitHub, e **não devem existir**.
- **Áudio:** trecho contínuo de ~30,7 s da gravação nova dele, **mono, 24 kHz, 16 bits**, pico perto de −1,5 dBFS e ~−18,6 LUFS. Contém *resolver, USB, Windows, porta, dispositivo, driver*. Para criar um trecho novo (fora do Colab):
  `ffmpeg -i gravacao.m4a -ss 0.85 -to 31.95 -ac 1 -ar 24000 -af loudnorm=I=-18:TP=-1.5 referencia_aleksey_v2_trecho.wav`
  (ajuste `-ss/-to`; o corte tem de ser contínuo, sem pedaços colados).
- **Transcrição (`.txt`):** UTF-8, **um parágrafo**, exatamente o que ele fala, com pontuação normal. Sem horários, sem nome de falante, sem aspas. Números por extenso ("dez"). O nome como se escreve ("Aleksey"). Foi feita com o Whisper e **corrigida à mão** ouvindo o áudio. Transcrição que não bate com o áudio estraga a voz.
- A referência antiga (v1, 14 s, texto bíblico) foi **substituída**: deixava "porta" e "resolve" com vogal fechada e S chiado. Não use.

### 3.2 O modelo e os parâmetros que realmente foram usados

| Item | Valor aprovado |
|---|---|
| Modelo | `Qwen/Qwen3-TTS-12Hz-1.7B-Base` (Apache 2.0, grátis para uso comercial), pacote `qwen-tts 0.1.1` |
| Modo | **Clonagem COMPLETA**: `x_vector_only_mode=False` (áudio **e** texto da referência). **Nunca** "somente timbre": foi reprovado, a voz fica robótica |
| Idioma | `language="Portuguese"` |
| Amostragem | padrões do modelo (não são passados): `temperature 0.9`, `top_k 50`, `top_p 1.0`, `repetition_penalty 1.05` |
| Limite de tokens | `max_new_tokens=1024` |
| Sementes | `torch.manual_seed(s)` antes de cada tomada. **Short:** 11, 22, 33 em todas as frases. **Longo:** 11 e 22 em todos os pedaços (~36 pedaços), depois 33, 44 e 55 só nos que saíram ruins |
| Tomadas por frase | **2–3** (mais só nas frases problemáticas) |
| Pedaços | o texto de cada trecho é dividido em frases inteiras de até **220 caracteres** (frase maior quebra na vírgula); cada pedaço vira uma geração |
| Pontas | silêncio cortado com `top_db=40`, deixando 0,06 s de folga |
| GPU T4 (Colab) | `float16` + atenção `sdpa` (a T4 não tem bfloat16 nem FlashAttention 2) |
| CPU (reserva) | `float32`. Na máquina do Grok Bot (8 núcleos): ~47 s por frase (fator ≈ 3,7× o tempo do áudio) |

**Atenção 1:** os vídeos USB v2 foram gerados **na CPU em float32** (o Colab estava sem GPU naquele dia). Nas rodadas anteriores o Qwen já tinha rodado em float16 na T4 (com a referência antiga v1), então deve dar qualidade equivalente, mas o caminho "referência v2 + T4 float16" **ainda não foi validado de ouvido**. Na primeira vez no Colab, gere o Short, ouça tudo e compare com o v2 publicado antes de aceitar.

**Atenção 2:** a mesma semente em hardware diferente (T4 fp16 × CPU fp32) **não** dá o mesmo áudio. A semente serve para ter variedade controlada, não para "refazer igualzinho". Por isso o que vale é **guardar a tomada escolhida** e, para corrigir uma frase depois, **emendar** (item 5), não regerar o vídeo todo.

### 3.3 Rodando no Colab

1. Abra o notebook pelo botão do README (ou direto: `colab/voz_qwen3_tts.ipynb`).
2. *Ambiente de execução → Alterar tipo → GPU T4*.
3. Preencha as configurações (só o `slug` e, se precisar, a `branch`; o resto já é o padrão aprovado) e rode as células em ordem. A primeira vez leva 5–10 min (instala e baixa o modelo, 4–5 GB).
4. As "etapas" citadas aqui (1 a 14) são os títulos numerados do próprio notebook.
5. O Colab pede acesso ao Drive: autorize. As tomadas e os MP3 ficam em `Meu Drive/printeratlas-voz/saida/<slug>/`. Se a sessão cair, rode de novo: o notebook **pula o que já foi gerado**.

Problemas conhecidos:
- **"Service Unavailable"** ao pedir a GPU: provável cota gratuita esgotada (em 03/12 as 5 tentativas seguidas falharam). Espere algumas horas e tente de novo, sem insistir em loop. Reserva: marcar *usar_cpu_se_sem_gpu* (lento no Colab, que costuma ter só 2 núcleos; na máquina do Grok Bot são 8).
- **Erro numérico** (`assert`, `nan`) ou chiado em float16: reiniciar a sessão e usar **float32**.
- **Memória:** não rodar o Whisper junto com a geração na CPU (o processo morre por falta de memória). Na GPU não tem problema.

### 3.4 Rodando no Kaggle (GPU grátis, alternativa ao Colab)

Quando o Colab responde "Service Unavailable", o Kaggle é a segunda opção grátis: **~30 horas de GPU por semana** (T4 x2 ou P100; o modelo usa uma GPU só), sessão de até ~9 h, zera uma vez por semana. Confira o que sobrou em *Settings → Account → Accelerator quota* ou com `kaggle quota`. Precisa de **telefone verificado** na conta (senão a GPU e a internet não ligam). Notebook: [`../kaggle/voz_qwen3_tts_kaggle.ipynb`](../kaggle/voz_qwen3_tts_kaggle.ipynb). É o mesmo processo e os mesmos parâmetros da seção 3.2 e do notebook do Colab, só mudou onde ficam a referência e as saídas.

**Onde fica a referência (privada):** dataset **privado** `printeratlas/printeratlas-voz` no Kaggle (conta `printeratlas`), com os dois arquivos `referencia_aleksey_v2_trecho.wav` e `.txt`. **Nunca** tornar o dataset público e **nunca** subir esses arquivos no GitHub. O dataset aparece dentro do notebook em `/kaggle/input/.../`; a etapa 4 do notebook acha os arquivos sozinha.

**Como rodar (pelo site, sem instalar nada):**
1. Kaggle → *Code → New Notebook → File → Import Notebook* e envie `kaggle/voz_qwen3_tts_kaggle.ipynb` (baixe do GitHub). Deixe o notebook **Private**.
2. Painel da direita → *Add Input → Datasets → Your Datasets →* `printeratlas-voz`.
3. *Session options*: **Accelerator = GPU T4 x2** e **Internet = On**. A GPU só liga depois da verificação do telefone da conta.
4. Na célula de configurações (etapa 1) mude só o `slug` (e a `branch`, se o texto ainda não estiver na main). O padrão já é o aprovado: 1.7B, clonagem completa, **float32**, sementes 11, 22, 33.
5. *Run All* e siga as etapas 8 a 14 do notebook como no Colab (escolher as tomadas, regravar só as ruins, exportar MP3, conferir legenda = fala). Ouça tudo antes de publicar.
6. As tomadas e os MP3 ficam em `/kaggle/working/saida/<slug>/` (aba *Output*; baixe o zip `voices_<slug>.zip`). **Pare a sessão** (*Session → Stop*) quando terminar para não gastar a cota.

**Pela linha de comando (opcional, para o Grok Bot):** copie [`../kaggle/kernel-metadata.example.json`](../kaggle/kernel-metadata.example.json) para uma pasta de trabalho **fora do repositório**, troque `SEU_USUARIO_KAGGLE`, coloque o notebook ao lado e rode `kaggle kernels push -p <pasta> -t 3000` (`is_private: true`, `enable_gpu: true`, `enable_internet: true`, `machine_shape: NvidiaTeslaT4`). Depois `kaggle kernels status <usuario>/<kernel>` e `kaggle kernels output <usuario>/<kernel> -p <pasta>`. O `kaggle.json` (chave da conta) fica em `~/.kaggle/` com `chmod 600` e **nunca** vai para o repositório. O `-t` limita o tempo de execução, para o Kaggle não gastar a cota se algo travar.

**Teste de 04/12/2026 (T4, 1.7B, clonagem completa, referência voz B, 3 frases do USB v2 × sementes 11 e 22):**

| | float32 (padrão) | float16 |
|---|---|---|
| Tempo de geração / segundo de áudio | 2,3–2,5× (1,5 s de áudio em 5,2 s; frase de 12 s em ~30 s) | 2,8–3,4× |
| Memória da GPU com o modelo carregado | ~7,9 GB | ~4,0 GB |
| Carregar o modelo (1ª vez, com download) | ~50 s | ~50 s |
| Referência no Whisper (T4, medium float32) | só "Alexei" e "10" diferentes (normal) | — |

Na CPU do Grok Bot (8 núcleos, float32) o fator é ~3,7×; na T4 do Kaggle ficou ~2,4×. **float16 não foi mais rápido na T4**, então o padrão no Kaggle é **float32**, que é a precisão dos vídeos v2. Ritmo, altura da voz e pausas ficaram na mesma faixa dos vídeos publicados (5–6 sílabas/s, altura mediana de 105–125 Hz; a referência do Aleksey tem 4,8 sílabas/s e 114 Hz). A mesma semente em T4 e CPU **não** dá o mesmo áudio, como na seção 3.2. Como sempre: **ouvir** é o que decide; a primeira vez no Kaggle, gere o Short, ouça tudo e compare com o v2 publicado.

Problemas conhecidos no Kaggle: sem internet ou GPU recusada (telefone não verificado ou cota semanal acabou); `pip` avisa conflitos de versão (pode ignorar); o Whisper no Kaggle roda na GPU (`cuda`) e cai sozinho para a CPU se não abrir.

## 4. Escolher as tomadas

O notebook faz isso na etapa 9. A regra, nesta ordem:

1. **Whisper** `medium`, modo **completo** (`float32`; o `int8` ficou instável), com **0,5 s de silêncio antes e 1 s depois** do áudio (sem isso ele engole a primeira palavra). Compara o que ouviu com a legenda e conta as palavras erradas. Menos erros ganha.
2. Empate: a **mais curta**, **a menos que** tenha menos de 85 % da duração da segunda (fala atropelada): aí vale a segunda.
3. **Ouvir.** A conta só filtra. A decisão é de ouvido: ritmo natural e **um pouco rápido** (dinâmica humana), sem "cara de Portugal" e sem pausa interna longa (mais de ~0,8 s).
4. Medidas (etapa 10, opcional) para decidir casos duvidosos:
   - **F1 do "ó"** em *porta/resolve*: aberto ≈ 415–590 Hz, fechado ≈ 350 Hz.
   - **Centróide do S**: o do Aleksey fica em ~5,0–5,4 kHz antes de T; ~3 kHz é S chiado.
   - Sinais de sotaque de Portugal medidos: S chiado em fim de sílaba 3–5× mais vezes, ~40 % mais vogais engolidas, fala ~20 % mais rápida que a dele.

## 5. Regravar só as frases ruins (e emendar)

- Regrave **apenas** a frase com problema, com **sementes novas** (etapa 11). Nunca a voz toda. Nunca troque a grafia do texto inteiro.
- Se a palavra é o problema, teste **uma** grafia só naquele pedaço. Foi assim: *driver* → `drá-iver` (testamos dráiver, drá iver, drá-i-ver, dráever, drá-i-vêr; `drá-iver` deu o "á" mais longo/aberto e manteve o "ver" no fim), *notebook(s)* → `nôutibúqui`/`nôutibúquis`, *Painel de Controle* → `Contrôle`, *hub* → `râb` (só onde a tomada engolia o "hub").
- Para trocar uma frase **dentro de um MP3 que já existe** (os outros pedaços continuam idênticos), use a **etapa 13** (`emendar`): corta no ponto de menor energia dentro do silêncio entre frases, encaixa a tomada nova **com o mesmo volume** da frase que sai e o resto fica igual. Foi assim que o longo v2 ganhou *notebook*, *Painel de Controle* e *notebooks*, e o Short ganhou só *"Driver não resolve isso."*.
- Os pedaços de um mesmo trecho são separados por **0,25 s de zeros exatos**.

## 6. Normalizar e exportar

- **−16 LUFS** no conjunto: calcula-se **um ganho só** sobre todos os trechos do vídeo juntos e aplica-se **o mesmo ganho** em todos (a voz não muda de volume entre um MP3 e outro). Se o pico passar de 0,97, o ganho diminui.
- **MP3 44,1 kHz, mono, 128 kbps** (ffmpeg a partir do WAV de 16 bits). Nome do trecho: `01_abertura.mp3`…
- Destino no repositório: `videos/<slug>/public/audio/voices/`. **Só os MP3 finais entram no git** (`.wav` é ignorado pelo `.gitignore` de propósito).
- O notebook grava o ganho usado em `ganho.json` (no Drive), que a etapa 13 reaproveita.

## 7. Legenda = fala

- A legenda tem as **mesmas palavras, na mesma ordem**, do que é falado. Nunca trocar uma palavra só no áudio.
- Etapa 14 do notebook: Whisper (modo completo) em cada MP3 final contra o `captions.json`. Zero diferença é o objetivo. Diferença só de grafia ("USB 001", "printeratlas .com") é aceita. Palavra trocada ou engolida: regrave o pedaço com outra semente.

## 8. Tempos das palavras e áudio mixado (no repositório)

Precisa de `ffmpeg` e `pip install faster-whisper`. Na raiz do repositório, com o vídeo em `videos/<slug>/`:

```bash
# tempo de cada palavra (usa o Whisper medium, float32, com o mesmo enchimento de silêncio)
python3 remotion/scripts/voice_words.py --voices videos/<slug>/public/audio/voices \
  --captions videos/<slug>/captions.json --out videos/<slug>/voice-words.json
# mixa a voz com a música (ducking) e escreve a timeline
python3 remotion/scripts/make_short.py videos/<slug>/short.spec.json     # Short
python3 remotion/scripts/make_short.py videos/<slug>/long.spec.json      # longo montado em TSX (kind "long-def")
```

Depois confira os `RW('trecho', 'palavra', n)` do `.tsx` do vídeo: cada um marca o instante de um destaque/clique pela n-ésima ocorrência de uma palavra do trecho. Se a palavra foi trocada ou engolida, o destaque cai no tempo errado (ou some). Este script (feito para o **vídeo longo**, onde o primeiro argumento do `RW` é o nome do trecho sem o número, como `energia` de `05_energia.mp3`) confere se **cada palavra existe no `captions.json`** do trecho, o número de vezes pedido (com um terceiro argumento qualquer ele mostra o contexto). **No Short** o primeiro argumento é o id do clipe do `short.spec.json` (`hook`, `teste`…): lá, confira a mão que a palavra está no trecho de voz do clipe:

<details><summary>conferir_rw.py (cole num arquivo, rode na raiz do repositório)</summary>

```python
import re, json, sys, unicodedata
def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', s)
tsx, caps = sys.argv[1], sys.argv[2]   # ex.: remotion/src/shorts/defs/usb-nao-reconhece.tsx videos/usb-nao-reconhece-short/captions.json
cap = {k.split('_', 1)[1].rsplit('.', 1)[0]: v for k, v in json.load(open(caps)).items()}
src = open(tsx).read(); bad = 0
for m in re.finditer(r"RW\('([^']+)',\s*'([^']+)'(?:,\s*(\d+))?", src):
    c, w, n = m.group(1), m.group(2), int(m.group(3) or 1)
    words = [norm(x) for x in cap.get(c, '').split()]
    pre = w.endswith('*'); k = norm(w)
    hits = [i for i, x in enumerate(words) if (x.startswith(k) if pre else x == k)]
    if c not in cap or len(hits) < n:
        bad += 1; print('FALTA', c, w, n, len(hits))
    elif len(sys.argv) > 3:
        raw = cap[c].split(); i = hits[n - 1]
        print(f"{c:13s} {w:14s} {n} | {' '.join(raw[max(0,i-4):i])} [{raw[i]}] {' '.join(raw[i+1:i+5])}")
print('erros:', bad)
```

</details>

## 9. Render no GitHub Actions e revisão

1. `git switch -c video/<slug>`; commit só do que deve ir (MP3 finais, json, md, png, tsx); **PR separado por vídeo**.
2. Push em `videos/**` dispara o render; ou *Actions → Render videos → Run workflow* (slug). Não mexa em `.github/workflows` por causa de vídeo.
3. Baixe o MP4 em *Artifacts* (`video-<slug>`, 14 dias) e **assista inteiro**: palavras coladas, cursor no botão certo, ilustração legendada, duração, o texto visível = fala.
4. Rode também o Whisper no áudio do MP4 final e compare com a legenda (os dois vídeos v2 foram conferidos assim).

## 10. Checklist antes de publicar

- [ ] Ouvi **todos** os trechos no vídeo final, não só a tabela do notebook.
- [ ] Voz: ritmo natural e um pouco rápido; sem sotaque de Portugal (S chiado, vogais engolidas); "drá-i-ver", "porta", "resolve", "notebook(s)", "Painel de Controle", siglas e números certos.
- [ ] Legenda = fala (etapa 14 com 0 diferença; `voice-words.json` gerado depois do áudio final).
- [ ] `RW()` conferidos; sem palavra "sem alvo".
- [ ] MP4 do Actions assistido inteiro; duração certa (Short ≤ 60 s; capítulos do longo batem com a `long.timeline.json`).
- [ ] Página do site usada no vídeo confere (versão do driver, nome do arquivo, passos).
- [ ] Varredura de segredos (README, passo 9): `git status` sem `.wav`, sem amostra de voz, sem áudio de referência, sem token/senha/`.env`.
- [ ] **Ok explícito do Aleksey** para publicar.
- [ ] Antes de enviar: título, descrição com a URL do guia por extenso, capa, SRT pt-BR, **marcação de conteúdo alterado por IA = Sim**, "não é para crianças". Comentários e notificações: perguntar ao Aleksey.
- [ ] Vídeo substituído: **upload novo e o antigo vira PRIVADO. Nunca excluir.**

## 11. O que foi testado e rejeitado (não repetir sem motivo novo)

| Opção | Resultado |
|---|---|
| **Qwen3-TTS "somente timbre"** (`x_vector_only_mode=True`) | reprovado: voz robótica. Sempre modo completo |
| **Acentuar/trocar letras em massa** (regra de "ss" no S de fim de sílaba, acentos em todo o texto, "Uíndous", "dispositivós") | piorou ou ficou absurdo. Só correção pontual |
| **Referência antiga (v1)** | vogais fechadas e S chiado. Substituída pela v2 |
| **dots.tts-soar (2.2B, Apache 2.0)** — testado em 04/12/2026 no Colab T4 (float16, ~15 s de geração por segundo de áudio; bfloat16 muito lento; float32 2,3× mais lento), 6 frases × sementes 11 e 22 | **rejeitado.** Trocou ou engoliu palavras ("Consegurações", "alter a configurações"), coisa que o Qwen não fez; levou ~4× mais tempo; em compensação puxou menos para Portugal e acertou "drá-iver". Ouvindo a mesma frase nos dois, um depois do outro, o Aleksey preferiu o Qwen ("esse tá melhor"). O Qwen continua sendo a voz dos vídeos |
| **Chatterbox Multilingual PT-BR** (MIT) | inteligível, mas ~10–25 % mais lento que a fala dele e com pausas internas de ~0,8 s. Semelhança de voz 0,925 contra 0,935 do Qwen com a referência nova |
| F5-TTS PT-BR, OmniVoice, XTTS, Breeze-TTS-2 PT-BR | descartados: licença **não comercial** |
| Ajuste fino (treino) do Qwen com 10–20 min de voz | ideia futura, **não feita**. Ofereceu-se preparar textos para o Aleksey gravar, ainda sem decisão |
| Painel de voz antigo (vídeos da Elgin/Epson) | usado nos primeiros vídeos; termos do plano gratuito são não comerciais. Os vídeos novos usam o Qwen |

Comparação de semelhança de voz (VoiceEncoder contra um trecho da gravação nova que não entrou na referência): referência antiga 0,881, referência nova 0,935.

## 12. Publicar (só com o ok)

Upload no YouTube Studio com o título/descrição do `roteiro.md`, capa, capítulos (do `long.timeline.json`), SRT pt-BR, marcação de IA. Os dois vídeos *USB não reconhece* v2 foram publicados assim: o longo com capítulos ajustados e o Short; as versões antigas ficaram **privadas**.

## O que NUNCA entra neste repositório (ele é público)

Áudio de referência da voz, **amostras e tomadas em `.wav`**, o `kaggle.json` (chave da conta do Kaggle) e qualquer saída de notebook com a voz, qualquer áudio da voz que não seja o MP3 final do vídeo, senhas, tokens, chaves de API, cookies, `.env`, endereço/login de painel de voz, instaladores e drivers de fabricantes, dados pessoais. O `.gitignore` bloqueia os formatos comuns; mesmo assim olhe o `git status` antes de cada commit. Salve o notebook **sem saídas** (a saída pode conter o player com o áudio).
