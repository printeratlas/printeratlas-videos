# Short — Elgin i8 não imprime no Windows 11? Instale o driver

- **Formato:** Short 9:16 (1080×1920, 30 fps), alvo 45–60 s
- **Página (CTA):** https://printeratlas.com/impressoras-termicas/elgin/i8/
- **Driver (conferido na página em 02/12/2026):** Elgin i8 Windows Driver v7.1.7, arquivo `Elgin_i8_Windows_Driver_v7.1.7.zip`
- **Atenção:** a página manda NÃO usar o driver da i9 (v1.8.0) nem o da i7 Plus. As telas do instalador da i9 não valem para este vídeo.
- **Status:** narração pronta (voz do Aleksey, Qwen3-TTS; pronúncia Elgin + dráiver). **Ainda faltam as telas reais do instalador v7.1.7** — o Short usa cenas genéricas e a captura da página, sem telas da i9.

## Trechos (um MP3 por trecho em `public/audio/voices/`)

| Arquivo | Cena | Narração (texto para o painel de voz — pronúncia) | Legenda (grafia da tela) |
|---|---|---|---|
| `01_abertura.mp3` | Gancho | Sua Eujim i oito não imprime no Windows onze? Em menos de um minuto, você instala o driver certo. | Sua Elgin i8 não imprime no Windows 11? Em menos de um minuto, você instala o driver certo. |
| `02_passo1.mp3` | Aviso: driver próprio | Primeiro, um aviso: não usa o driver da i nove. A i oito tem um pacote só dela, na versão sete ponto um ponto sete. | Primeiro, um aviso: não use o driver da i9. A i8 tem um pacote só dela, na versão 7.1.7. |
| `03_passo2.mp3` | Baixar na página | Entra na página da i oito no Printer Atlas e clica em Baixar driver Windows. Salva o pacote oficial no computador. | Entre na página da i8 no PrinterAtlas e clique em Baixar driver Windows. Salve o pacote oficial no computador. |
| `04_passo3.mp3` | Extrair o ZIP | Extrai o arquivo compactado por completo. Não executa o instalador de dentro dele. | Extraia o arquivo compactado por completo. Não execute o instalador de dentro dele. |
| `05_passo4.mp3` | Executar como administrador | Clica com o botão direito no instalador e escolhe Executar como administrador. Segue o assistente. | Clique com o botão direito no instalador e escolha Executar como administrador. Siga o assistente. |
| `06_passo5.mp3` | Conexão USB e teste | Escolhe a conexão u esse bê. Liga a i oito e conecta o cabo direto no computador, sem concentrador de portas. Depois, faz uma página de teste em Impressoras e scanners. | Escolha a conexão USB. Ligue a i8 e conecte o cabo direto no computador, sem hub. Depois, faça uma página de teste em Impressoras e scanners. |
| `09_fechamento.mp3` | CTA | Funcionou? O guia completo está no site printer atlas ponto com. | Funcionou? O guia completo está no site printeratlas.com. |

Pronúncia: Elgin→Eujim, i8→i oito, i9→i nove, USB→u esse bê, PrinterAtlas→Printer Atlas, hub→concentrador de portas (esse era o guia da voz antiga; a tabela "Vídeos antigos" está em `docs/pronuncia.md`).
Nenhum passo do assistente além de "executar como administrador" e "escolher USB" foi afirmado: a página da i8 não descreve as telas do instalador. Só detalhar mais depois de capturar as telas reais.

## Cenas (para o `defs/elgin-i8.tsx`)

1. **hook** — "Sua Elgin **i8** não imprime no Windows 11?" (chips: "Windows 11 e 10", "Driver oficial v7.1.7")
2. **aviso** — card "Não use o driver da i9" / "i8 = pacote próprio v7.1.7" (esquema legendado; sem foto falsa)
3. **baixar** — `screens/i8-pa-hero-download.png` (já capturada da página, 1440×700; botão "Baixar driver Windows" em ≈ x 120–368, y 395–450)
4. **extrair** — fluxo ZIP → pasta (componente `VZipFlow`), aviso "Não execute de dentro do ZIP"
5. **admin** — menu "Executar como administrador" (`VAdminMenu`) — nome real do instalador: conferir ao capturar
6. **usb** — `VUsb` ("Conecte direto no computador. Sem concentrador de portas.") e tela real da escolha de conexão (**falta captura**)
7. **cta** — `VEnd` com `printeratlas.com` + `/impressoras-termicas/elgin/i8/`

## Título, descrição e hashtags (para quando for publicar — só com ok do Aleksey)

Título: Elgin i8 não imprime no Windows 11? Instale o driver #Shorts

Descrição:
Passo a passo para instalar o driver oficial da Elgin i8 no Windows 11.
Tutorial completo: https://printeratlas.com/impressoras-termicas/elgin/i8/

Créditos
Narração: voz do próprio Aleksey Majeski, recriada com IA pela Fish Audio (voz Alex)
Música: "Sleepy Cat", Alejandro Magaña, via Mixkit, Mixkit Stock Music Free License
Vídeo em motion graphics: Remotion (licença gratuita para indivíduos e empresas de até 3 pessoas)

Hashtags: #Shorts #ElginI8 #ImpressoraTermica #Windows11 #PrinterAtlas
