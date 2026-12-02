import React from 'react';
import type {ShortDef} from '../def';
import {R} from '../types';
import {STAGE_Y, VScreen} from '../vui';
import {VAdminMenu, VEnd, VFileCard, VHook, VLabel, VScene, VUsb, VWarnBanner, VZipFlow} from '../VScenes';

const ART = 'Ilustração de uma impressora térmica de cupom de 80 mm. Não é a Elgin i9.';
const FILE = 'ELGIN Printer Driver_v-1.8.0 1.exe';

export const elgin: ShortDef = {
  id: 'elgin-i9',
  scenes: [
    {
      id: 'hook',
      from: R('hook', 0),
      el: (
        <VHook
          size={124}
          lines={[
            [
              {text: 'Sua', at: R('hook', 0)},
              {text: 'Elgin', at: R('hook', 0.42)},
              {text: 'i9', at: R('hook', 0.72), color: 'yellow'},
            ],
            [
              {text: 'não', at: R('hook', 1.04), color: 'yellow'},
              {text: 'imprime', at: R('hook', 1.32), color: 'yellow'},
            ],
            [
              {text: 'no', at: R('hook', 1.7)},
              {text: 'Windows?', at: R('hook', 1.84)},
            ],
          ]}
          chips={[
            {text: 'Windows 11 e 10', at: 1.5},
            {text: 'Driver oficial v1.8.0', at: 1.9},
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
          chips={[
            {text: 'i9', ok: true, at: R('etiqueta', 3.6)},
            {text: 'i9 Full', ok: true, at: R('etiqueta', 4.54)},
            {text: 'i9 Full 2', ok: false, at: R('etiqueta', 6.44)},
          ]}
          note={{text: 'Full 2: pare aqui. O driver é outro.', at: R('etiqueta', 8.2)}}
        />
      ),
    },
    {
      id: 'baixar',
      from: R('baixar', 0),
      el: (
        <VScene step={2} title="Baixe o driver oficial">
          <VScreen
            src="screens/pa-hero-download.png"
            iw={1440}
            ih={700}
            x={88}
            y={STAGE_Y}
            w={904}
            h={640}
            title="printeratlas.com/impressoras-termicas/elgin/i9/"
            cam={[
              {t: 0, cx: 560, cy: 350, z: 1},
              {t: 1.9, cx: 560, cy: 350, z: 1},
              {t: 2.9, cx: 300, cy: 400, z: 1.9},
            ]}
            highlights={[{box: [115, 420, 340, 488], t: 2.0}]}
            clicks={[{t: R('baixar', 3.04), x: 227, y: 454}]}
            cursorStart={[1000, 640]}
            cursorFromT={1.3}
            callouts={[{text: 'Clique aqui', from: 1.8}]}
          />
        </VScene>
      ),
    },
    {
      id: 'extrair',
      from: R('extrair', 0),
      el: (
        <VScene step={3} title="Extraia o ZIP por completo">
          <VZipFlow zipLabel="Pacote oficial" folderLabel="Todos os arquivos em uma pasta local" />
          <VFileCard
            at={R('extrair', 4.16)}
            kicker="Arquivo real dentro do ZIP oficial"
            fileName={FILE}
            meta="ElginDeveloperCommunity  ·  v1.8.0"
            top={STAGE_Y + 270}
          />
          <VWarnBanner at={R('extrair', 8.34)} text="Não execute de dentro do ZIP." top={STAGE_Y + 520} />
        </VScene>
      ),
    },
    {
      id: 'admin-menu',
      from: R('admin', 0),
      el: (
        <VScene step={4} title="Execute como administrador">
          <VAdminMenu fileName={FILE} rightClickAt={R('admin', 1.02)} adminAt={R('admin', 1.88)} />
        </VScene>
      ),
    },
    {
      id: 'admin-licenca',
      from: R('admin', 3.8),
      el: (
        <VScene step={4} title="Aceite o contrato e avance">
          <VScreen
            src="screens/ui-02-licenca-aceito.png"
            iw={1491}
            ih={1080}
            boxScale={3}
            x={88}
            y={STAGE_Y}
            w={904}
            h={655}
            title="Instalador oficial Elgin  ·  v1.8.0"
            cam={[
              {t: 0, cx: 745, cy: 540, z: 1},
              {t: R('admin', 4.0), cx: 560, cy: 860, z: 1.5},
              {t: R('admin', 5.0), cx: 560, cy: 860, z: 1.5},
              {t: R('admin', 5.85), cx: 1000, cy: 860, z: 1.6},
            ]}
            highlights={[
              {box: [38, 264, 150, 288], t: R('admin', 3.95)},
              {box: [318, 324, 400, 352], t: R('admin', 5.4)},
            ]}
            clicks={[
              {t: R('admin', 4.4), x: 300, y: 830},
              {t: R('admin', 6.04), x: 1075, y: 1015},
            ]}
            cursorStart={[1000, 420]}
            cursorFromT={0.1}
            callouts={[
              {text: 'Aceito o contrato', from: R('admin', 4.0), to: R('admin', 5.3)},
              {text: 'Clique em Seguinte', from: R('admin', 5.4)},
            ]}
          />
        </VScene>
      ),
    },
    {
      id: 'inst-tipo',
      from: R('instalar', 0),
      el: (
        <VScene step={5} title="Instale o driver da impressora">
          <VScreen
            src="screens/ui-03-tipo-instalacao.png"
            iw={1491}
            ih={1080}
            boxScale={3}
            x={88}
            y={STAGE_Y}
            w={904}
            h={655}
            title="Tela real do instalador oficial"
            cam={[
              {t: 0, cx: 745, cy: 540, z: 1},
              {t: 1.1, cx: 700, cy: 420, z: 1.3},
            ]}
            highlights={[{box: [100, 109, 286, 131], t: 0.8}]}
            clicks={[{t: R('instalar', 1.42), x: 580, y: 360}]}
            cursorStart={[1300, 800]}
            cursorFromT={0.45}
            callouts={[{text: 'Selecione esta opção', from: 0.8}]}
          />
        </VScene>
      ),
    },
    {
      id: 'inst-usb',
      from: R('instalar', 3.3),
      el: (
        <VUsb
          step={5}
          title="Conecte direto na porta USB"
          lines={[
            {text: 'Conecte a i9 direto no computador.', size: 46, color: 'navy'},
            {text: 'Sem concentrador de portas.', size: 40, color: 'blueDark'},
          ]}
        />
      ),
    },
    {
      id: 'inst-porta',
      from: R('instalar', 8.4),
      el: (
        <VScene step={5} title="Confira o modelo ELGIN i9(USB)">
          <VScreen
            src="screens/ui-04.png"
            iw={1491}
            ih={1080}
            boxScale={3}
            x={88}
            y={STAGE_Y}
            w={904}
            h={655}
            title="Tela real do instalador oficial"
            cam={[
              {t: 0, cx: 745, cy: 540, z: 1},
              {t: 0.9, cx: 800, cy: 340, z: 1.5},
            ]}
            highlights={[{box: [250, 80, 346, 104], t: 0.15}]}
            clicks={[{t: R('instalar', 10.45), x: 860, y: 277}]}
            cursorStart={[1300, 800]}
            cursorFromT={0.3}
            callouts={[{text: 'Modelo: ELGIN i9(USB)', from: 0.2}]}
          />
        </VScene>
      ),
    },
    {
      id: 'cta',
      from: R('cta', 3.8),
      el: (
        <VEnd
          kicker="Tutorial completo no canal"
          domain="printeratlas.com"
          path="/impressoras-termicas/elgin/i9/"
          button="Inscreva-se"
          sub="Passo a passo · Windows 11 e 10"
        />
      ),
    },
  ],
};
