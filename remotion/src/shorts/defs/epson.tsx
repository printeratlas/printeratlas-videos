import React from 'react';
import type {ShortDef} from '../def';
import {R} from '../types';
import {STAGE_Y, VScreen} from '../vui';
import {VAdminMenu, VEnd, VHook, VLabel, VScene, VUsb, VWarnBanner, VZipFlow} from '../VScenes';

const ART = 'Ilustração de uma impressora térmica de cupom de 80 mm. Não é a Epson TM-T20.';
const URL_PA = 'printeratlas.com/impressoras-termicas/epson/tm-t20/';

export const epson: ShortDef = {
  id: 'epson-tm-t20',
  scenes: [
    {
      id: 'hook',
      from: R('hook', 0),
      el: (
        <VHook
          size={118}
          lines={[
            [
              {text: 'Sua', at: R('hook', 0)},
              {text: 'Epson', at: R('hook', 0.28)},
            ],
            [{text: 'TM-T20', at: R('hook', 0.5), color: 'yellow'}],
            [
              {text: 'não', at: R('hook', 1.12), color: 'yellow'},
              {text: 'imprime', at: R('hook', 1.38), color: 'yellow'},
            ],
            [
              {text: 'no', at: R('hook', 1.66)},
              {text: 'Windows?', at: R('hook', 1.8)},
            ],
          ]}
          chips={[
            {text: 'Windows 11 e 10', at: 1.5},
            {text: 'Driver oficial APD 5.13', at: 1.9},
          ]}
        />
      ),
    },
    {
      id: 'etiqueta',
      from: R('etiqueta', 0),
      el: (
        <VLabel
          step={1}
          title="Confira a etiqueta"
          question="O que diz a etiqueta?"
          artCaption={ART}
          chipH={70}
          chips={[
            {text: 'TM-T20 original', ok: true, at: R('etiqueta', 3.74)},
            {text: 'TM-T20II', ok: false, at: R('etiqueta', 6.06)},
            {text: 'TM-T20III', ok: false, at: R('etiqueta', 7.18)},
            {text: 'TM-T20IV', ok: false, at: R('etiqueta', 8.0)},
            {text: 'TM-T20X', ok: false, at: R('etiqueta', 8.96)},
          ]}
          note={{text: 'Outro sufixo: pare aqui. O driver é outro.', at: R('etiqueta', 10.0)}}
        />
      ),
    },
    {
      id: 'baixar-pagina',
      from: R('baixar', 0),
      el: (
        <VScene step={2} title="Baixe o driver oficial">
          <VScreen
            src="screens/t20-pa-hero-download.png"
            iw={1920}
            ih={455}
            x={88}
            y={STAGE_Y + 120}
            w={904}
            h={380}
            title={URL_PA}
            cam={[
              {t: 0, cx: 700, cy: 228, z: 1.4},
              {t: 2.2, cx: 700, cy: 228, z: 1.4},
            ]}
            callouts={[{text: 'Página da TM-T20', from: 0.5}]}
          />
        </VScene>
      ),
    },
    {
      id: 'baixar-botao',
      from: R('baixar', 2.4),
      el: (
        <VScene step={2} title="Baixe o driver oficial">
          <VScreen
            src="screens/t20-pa-botao-apd-513.png"
            iw={740}
            ih={500}
            x={88}
            y={STAGE_Y}
            w={904}
            h={640}
            title={URL_PA}
            cam={[
              {t: 0, cx: 370, cy: 250, z: 1},
              {t: R('baixar', 3.4), cx: 370, cy: 250, z: 1},
              {t: R('baixar', 4.2), cx: 480, cy: 270, z: 1.3},
            ]}
            highlights={[{box: [262, 250, 740, 303], t: R('baixar', 3.3)}]}
            clicks={[{t: R('baixar', 4.4), x: 500, y: 277}]}
            cursorStart={[700, 440]}
            cursorFromT={R('baixar', 2.9)}
            callouts={[{text: 'Baixe o APD 5.13', from: R('baixar', 3.2)}]}
          />
        </VScene>
      ),
    },
    {
      id: 'extrair',
      from: R('extrair', 0),
      el: (
        <VScene step={3} title="Extraia o ZIP por completo">
          <VZipFlow zipLabel="Pacote oficial APD 5.13" folderLabel="Todos os arquivos em uma pasta local" />
          <VScreen
            src="screens/ui-t20-00-arquivos-extraidos.png"
            iw={1446}
            ih={216}
            boxScale={3}
            x={104}
            y={STAGE_Y + 250}
            w={872}
            h={230}
            title="Arquivos reais do pacote oficial"
            enterAt={2.96}
            cam={[{t: 0, cx: 400, cy: 108, z: 1.1}]}
            highlights={[{box: [2, 17, 482, 34], t: R('extrair', 4.24)}]}
          />
          <VWarnBanner at={R('extrair', 8.22)} text="Não execute de dentro do ZIP." top={STAGE_Y + 250 + 52 + 230 + 30} />
        </VScene>
      ),
    },
    {
      id: 'admin-menu',
      from: R('admin', 0),
      el: (
        <VScene step={4} title="Execute como administrador">
          <VAdminMenu
            fileName="APD_513_T20.exe"
            rightClickAt={R('admin', 1.2)}
            adminAt={R('admin', 3.1)}
            afterNote={{text: 'Depois, avance no assistente.', at: R('admin', 4.44)}}
          />
        </VScene>
      ),
    },
    {
      id: 'inst-licenca',
      from: R('instalar', 0),
      el: (
        <VScene step={5} title="Aceite a licença e instale">
          <VScreen
            src="screens/ui-t20-03-license-agree.png"
            iw={1593}
            ih={1203}
            boxScale={3}
            x={88}
            y={STAGE_Y}
            w={904}
            h={683}
            title="Instalador oficial Epson  ·  APD 5.13"
            cam={[
              {t: 0, cx: 796, cy: 600, z: 1},
              {t: 0.5, cx: 600, cy: 900, z: 1.5},
              {t: 1.6, cx: 600, cy: 900, z: 1.5},
              {t: 2.25, cx: 1300, cy: 1000, z: 1.5},
            ]}
            highlights={[
              {box: [169, 330, 224, 349], t: 1.0},
              {box: [446, 370, 527, 395], t: R('instalar', 1.9)},
            ]}
            clicks={[
              {t: R('instalar', 1.4), x: 600, y: 1018},
              {t: R('instalar', 2.45), x: 1450, y: 1148},
            ]}
            cursorStart={[1300, 500]}
            cursorFromT={0.35}
            callouts={[
              {text: 'Aceite a licença', from: 0.8, to: 1.9},
              {text: 'Clique em Install', from: 2.0},
            ]}
          />
        </VScene>
      ),
    },
    {
      id: 'inst-usb',
      from: R('instalar', 2.9),
      el: (
        <VUsb
          step={5}
          title="Conecte direto na porta USB"
          lines={[
            {text: 'Conecte a TM-T20 direto no computador.', size: 46, color: 'navy'},
            {text: 'Sem concentrador de portas.', size: 40, color: 'blueDark'},
          ]}
        />
      ),
    },
    {
      id: 'inst-porta',
      from: R('instalar', 7.9),
      el: (
        <VScene step={5} title="Se precisar, escolha a porta">
          <VScreen
            src="screens/t20-pa-passos-instalacao.png"
            iw={1760}
            ih={850}
            x={88}
            y={STAGE_Y}
            w={904}
            h={640}
            title="Guia do PrinterAtlas  ·  passo 6"
            cam={[
              {t: 0, cx: 640, cy: 585, z: 2.0},
              {t: R('instalar', 8.9), cx: 640, cy: 585, z: 2.0},
              {t: R('instalar', 9.6), cx: 960, cy: 585, z: 2.0},
            ]}
            highlights={[{box: [292, 548, 1478, 625], t: 0.3}]}
            clicks={[{t: R('instalar', 9.5), x: 990, y: 603}]}
            cursorStart={[1250, 720]}
            cursorFromT={R('instalar', 8.4)}
            callouts={[{text: 'Porta USB, se precisar', from: R('instalar', 8.6)}]}
          />
        </VScene>
      ),
    },
    {
      id: 'cta',
      from: R('cta', 3.5),
      el: (
        <VEnd
          kicker="Tutorial completo no canal"
          domain="printeratlas.com"
          path="/impressoras-termicas/epson/tm-t20/"
          button="Inscreva-se"
          sub="Passo a passo · Windows 11 e 10"
        />
      ),
    },
  ],
};
