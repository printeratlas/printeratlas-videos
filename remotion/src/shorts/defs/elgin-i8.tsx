import React from 'react';
import {colors} from '../../theme';
import type {ShortDef} from '../def';
import {R} from '../types';
import {CONTENT_W, PAD_X, Pop, STAGE_Y, VScreen} from '../vui';
import {VAdminMenu, VEnd, VHook, VLabel, VScene, VUsb, VWarnBanner, VZipFlow} from '../VScenes';

const ART = 'Ilustração de uma impressora térmica de cupom de 80 mm. Não é a Elgin i8.';

export const elginI8: ShortDef = {
  id: 'elgin-i8',
  scenes: [
    {
      id: 'hook',
      from: R('hook', 0),
      el: (
        <VHook
          size={112}
          lines={[
            [
              {text: 'Sua', at: R('hook', 0)},
              {text: 'Elgin', at: R('hook', 0.44)},
              {text: 'i8', at: R('hook', 0.78), color: 'yellow'},
            ],
            [
              {text: 'não', at: R('hook', 1.38), color: 'yellow'},
              {text: 'imprime', at: R('hook', 1.68), color: 'yellow'},
            ],
            [
              {text: 'no', at: R('hook', 2.02)},
              {text: 'Windows 11?', at: R('hook', 2.18)},
            ],
          ]}
          chips={[
            {text: 'Windows 11 e 10', at: 1.6},
            {text: 'Driver oficial v7.1.7', at: 2.1},
          ]}
        />
      ),
    },
    {
      id: 'aviso',
      from: R('aviso', 0),
      el: (
        <VLabel
          step={1}
          title="Use o pacote da i8"
          question="Qual driver instalar?"
          artCaption={ART}
          chips={[
            {text: 'Driver da i9', ok: false, at: R('aviso', 1.98)},
            {text: 'i8 · v7.1.7', ok: true, at: R('aviso', 3.76)},
          ]}
          note={{text: 'A i8 tem um pacote só dela.', at: R('aviso', 4.56)}}
        />
      ),
    },
    {
      id: 'baixar',
      from: R('baixar', 0),
      el: (
        <VScene step={2} title="Baixe o driver oficial">
          <VScreen
            src="screens/i8-pa-hero-download.png"
            iw={1440}
            ih={700}
            x={88}
            y={STAGE_Y}
            w={904}
            h={640}
            title="printeratlas.com/impressoras-termicas/elgin/i8/"
            cam={[
              {t: 0, cx: 560, cy: 350, z: 1},
              {t: 1.9, cx: 560, cy: 350, z: 1},
              {t: 2.9, cx: 280, cy: 430, z: 1.9},
            ]}
            highlights={[{box: [120, 394, 449, 488], t: 2.0}]}
            clicks={[{t: R('baixar', 3.6), x: 284, y: 441}]}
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
          <VWarnBanner at={R('extrair', 3.02)} text="Não execute de dentro do ZIP." top={STAGE_Y + 520} />
        </VScene>
      ),
    },
    {
      id: 'admin',
      from: R('admin', 0),
      el: (
        <VScene step={4} title="Execute como administrador">
          <VAdminMenu
            fileName="Instalador oficial da i8"
            rightClickAt={R('admin', 1.3)}
            adminAt={R('admin', 3.9)}
            afterNote={{text: 'Siga o assistente.', at: R('admin', 5.1)}}
          />
        </VScene>
      ),
    },
    {
      id: 'usb',
      from: R('usb', 0),
      el: (
        <VUsb
          step={5}
          title="Conecte direto na porta USB"
          lines={[
            {text: 'Conecte a i8 direto no computador.', size: 46, color: 'navy'},
            {text: 'Sem concentrador de portas.', size: 40, color: 'blueDark'},
          ]}
        />
      ),
    },
    {
      id: 'teste',
      from: R('usb', 7.66),
      el: (
        <VScene step={5} title="Faça uma página de teste">
          <Pop
            at={0.1}
            from="up"
            style={{
              position: 'absolute',
              left: PAD_X,
              top: STAGE_Y + 80,
              width: CONTENT_W,
              background: colors.white,
              border: `4px solid ${colors.blue}`,
              borderRadius: 28,
              padding: '36px 32px',
              boxShadow: '0 18px 40px rgba(15,23,42,0.16)',
            }}
          >
            <div style={{fontSize: 28, fontWeight: 700, color: colors.muted, marginBottom: 16}}>
              Depois de instalar
            </div>
            <div style={{fontSize: 52, fontWeight: 800, color: colors.navy, lineHeight: 1.15}}>
              Faça uma página de teste em Impressoras e scanners.
            </div>
          </Pop>
        </VScene>
      ),
    },
    {
      id: 'cta',
      from: R('cta', 1.05),
      el: (
        <VEnd
          kicker="Tutorial completo no site"
          domain="printeratlas.com"
          path="/impressoras-termicas/elgin/i8/"
          button="Abrir o guia"
          sub="Passo a passo · Windows 11 e 10 · Driver v7.1.7"
        />
      ),
    },
  ],
};
