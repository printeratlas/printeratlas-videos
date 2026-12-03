import React from 'react';
import {colors} from '../../theme';
import type {ShortDef} from '../def';
import {R} from '../types';
import type {T} from '../types';
import {CONTENT_W, PAD_X, Pop, STAGE_Y, VScreen} from '../vui';
import {VEnd, VFileCard, VHook, VLabel, VScene, VUsb} from '../VScenes';

/** Cartão de texto numerado (passos de calibração e teste). */
const Row: React.FC<{n?: string; at: T; top: number; kicker?: string; text: string; size?: number; accent?: boolean}> = ({
  n,
  at,
  top,
  kicker,
  text,
  size = 46,
  accent,
}) => (
  <Pop
    at={at}
    from="up"
    style={{
      position: 'absolute',
      left: PAD_X,
      top,
      width: CONTENT_W,
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      background: colors.white,
      border: `5px solid ${accent ? colors.green : colors.blue}`,
      borderRadius: 28,
      padding: '24px 28px',
      boxShadow: '0 18px 40px rgba(15,23,42,0.14)',
    }}
  >
    {n && (
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 36,
          flexShrink: 0,
          background: accent ? colors.green : colors.blue,
          color: colors.white,
          fontSize: 42,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {n}
      </div>
    )}
    <div style={{minWidth: 0}}>
      {kicker && <div style={{fontSize: 26, fontWeight: 700, color: colors.muted, marginBottom: 6}}>{kicker}</div>}
      <div style={{fontSize: size, fontWeight: 800, color: colors.navy, lineHeight: 1.14}}>{text}</div>
    </div>
  </Pop>
);

export const elginL42ProFull: ShortDef = {
  id: 'elgin-l42-pro-full',
  scenes: [
    {
      id: 'hook',
      from: R('hook', 0),
      el: (
        <VHook
          size={100}
          lines={[
            [
              {text: 'Sua', at: R('hook', 0)},
              {text: 'Elgin', at: R('hook', 0.58)},
            ],
            [
              {text: 'L42 Pro Full', at: R('hook', 0.88), color: 'yellow'},
            ],
            [
              {text: 'não', at: R('hook', 2.24), color: 'yellow'},
              {text: 'imprime', at: R('hook', 2.58), color: 'yellow'},
            ],
            [
              {text: 'no', at: R('hook', 2.92)},
              {text: 'Windows?', at: R('hook', 3.1)},
            ],
          ]}
          chips={[
            {text: 'Impressora de etiquetas', at: 1.9},
            {text: 'Driver oficial 2022.1', at: 2.5},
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
          title="Use o pacote da Pro Full"
          question="Qual driver instalar?"
          chips={[
            {text: 'Driver da L42DT', ok: false, at: R('aviso', 2.7)},
            {text: 'Driver da L42 Pro', ok: false, at: R('aviso', 4.3)},
            {text: 'L42 Pro Full · 2022.1', ok: true, at: R('aviso', 5.3)},
          ]}
          note={{text: 'Cada modelo tem o seu pacote.', at: R('aviso', 6.1)}}
        />
      ),
    },
    {
      id: 'baixar',
      from: R('baixar', 0),
      el: (
        <VScene step={2} title="Baixe o driver oficial">
          <VScreen
            src="screens/l42-pa-hero-download.png"
            iw={1440}
            ih={700}
            x={88}
            y={STAGE_Y}
            w={904}
            h={640}
            title="printeratlas.com/impressoras-termicas/elgin/l42-pro-full/"
            cam={[
              {t: 0, cx: 560, cy: 350, z: 1},
              {t: 3.4, cx: 560, cy: 350, z: 1},
              {t: 4.4, cx: 280, cy: 560, z: 1.7},
            ]}
            highlights={[{box: [116, 558, 372, 636], t: 3.6}]}
            clicks={[{t: R('baixar', 4.9), x: 244, y: 596}]}
            cursorStart={[1000, 640]}
            cursorFromT={3.3}
            callouts={[{text: 'Clique aqui', from: 3.7}]}
          />
        </VScene>
      ),
    },
    {
      id: 'instalar',
      from: R('instalar', 0),
      el: (
        <VScene step={3} title="Execute o instalador">
          <VFileCard
            at={0.2}
            top={STAGE_Y + 20}
            kicker="Driver oficial Elgin"
            fileName="L42PRO FULL_Windows_driver_2022.1.exe"
            meta="Windows · versão 2022.1"
          />
          <Row at={R('instalar', 0.7)} top={STAGE_Y + 290} text="Execute o instalador oficial." size={50} accent />
        </VScene>
      ),
    },
    {
      id: 'usb',
      from: R('instalar', 1.75),
      el: (
        <VUsb
          step={3}
          title="Conecte direto na porta USB"
          lines={[
            {text: 'Ligue a L42 Pro Full direto no computador.', size: 44, color: 'navy'},
            {text: 'Sem concentrador de portas.', size: 40, color: 'blueDark'},
          ]}
        />
      ),
    },
    {
      id: 'calibrar',
      from: R('calibrar', 0),
      el: (
        <VScene step={4} title="Calibre o sensor">
          <Row n="1" at={R('calibrar', 0.15)} top={STAGE_Y + 10} kicker="Etiquetas no lugar" text="Ligue e espere só a luz verde acesa" size={42} />
          <Row n="2" at={R('calibrar', 3.2)} top={STAGE_Y + 250} kicker="Botão FEED" text="Segure até a luz verde piscar 2 vezes" size={42} />
          <Row n="3" at={R('calibrar', 6.0)} top={STAGE_Y + 490} text="Solte o botão." size={48} accent />
        </VScene>
      ),
    },
    {
      id: 'teste',
      from: R('teste', 0),
      el: (
        <VScene step={5} title="Faça um teste">
          <Row at={R('teste', 0.2)} top={STAGE_Y + 20} kicker="Pelo driver" text="Imprima uma etiqueta de teste." size={48} />
          <Row at={R('teste', 3.7)} top={STAGE_Y + 270} kicker="Resultado esperado" text="Uma etiqueta por vez, parando no ponto de corte." size={44} accent />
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
          path="/impressoras-termicas/elgin/l42-pro-full/"
          button="Abrir o guia"
          sub="Passo a passo · Calibração · Driver 2022.1"
        />
      ),
    },
  ],
};
