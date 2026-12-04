import React from 'react';
import {colors} from '../../theme';
import type {ShortDef} from '../def';
import {RW} from '../types';
import type {T} from '../types';
import {CONTENT_W, PAD_X, Pop, STAGE_Y, VScreen} from '../vui';
import {VAdminMenu, VEnd, VFileCard, VHook, VScene, VWarnBanner, VZipFlow} from '../VScenes';
import {Scaled} from '../../win/base';
import {SettingsPrinters} from '../../win/screens';
import {IlluTag} from '../../win/diagrams';
import {RealShot, shotH} from '../../win/shots';

/**
 * Short "Elgin i8 não imprime no Windows?" (v2, voz B / Qwen3-TTS).
 * Telas do instalador = capturas REAIS do driver oficial (i8_Windows Driver_V7.17.exe, pacote Elgin_i8_Windows_Driver_v7.1.7.zip).
 * Configurações do Windows = ilustração (selo "Tela ilustrativa").
 */
const TOTAL = 5;
const WIZ_W = 1000;
const WIZ_H = 641;
const CFG_W = 669;
const CFG_H = 539;
const RealTag: React.FC<{y: number; text?: string}> = ({y, text = 'Tela real do instalador oficial (v7.17)'}) => (
  <div style={{position: 'absolute', left: PAD_X, top: y, width: CONTENT_W, textAlign: 'right', fontSize: 22, fontWeight: 700, color: colors.muted}}>{text}</div>
);

const Row: React.FC<{n?: string; at: T; top: number; kicker?: string; text: string; size?: number; tone?: 'blue' | 'green' | 'red'}> = ({n, at, top, kicker, text, size = 46, tone = 'blue'}) => {
  const c = {blue: colors.blue, green: colors.green, red: '#C2410C'}[tone];
  return (
    <Pop
      at={at}
      from="up"
      style={{position: 'absolute', left: PAD_X, top, width: CONTENT_W, display: 'flex', alignItems: 'center', gap: 24, background: colors.white, border: `5px solid ${c}`, borderRadius: 28, padding: '22px 28px', boxShadow: '0 18px 40px rgba(15,23,42,0.14)', boxSizing: 'border-box'}}
    >
      {n && <div style={{width: 72, height: 72, borderRadius: 36, flexShrink: 0, background: c, color: colors.white, fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>}
      <div style={{minWidth: 0}}>
        {kicker && <div style={{fontSize: 26, fontWeight: 700, color: colors.muted, marginBottom: 6}}>{kicker}</div>}
        <div style={{fontSize: size, fontWeight: 800, color: colors.navy, lineHeight: 1.14}}>{text}</div>
      </div>
    </Pop>
  );
};

const CFG_BOX = {
  win10: [350, 182, 495, 209] as [number, number, number, number],
  usb: [262, 252, 340, 279] as [number, number, number, number],
  i8: [100, 352, 222, 379] as [number, number, number, number],
  check: [42, 456, 221, 495] as [number, number, number, number],
  install: [276, 456, 425, 495] as [number, number, number, number],
};

export const elginI8: ShortDef = {
  id: 'elgin-i8',
  scenes: [
    {
      id: 'hook',
      from: RW('hook', 'Sua', 1, -0.05),
      el: (
        <VHook
          size={112}
          lines={[
            [
              {text: 'Sua', at: RW('hook', 'Sua')},
              {text: 'Elgin', at: RW('hook', 'Elgin')},
              {text: 'i8', at: RW('hook', 'i8'), color: 'yellow'},
            ],
            [
              {text: 'não', at: RW('hook', 'não'), color: 'yellow'},
              {text: 'imprime', at: RW('hook', 'imprime'), color: 'yellow'},
            ],
            [{text: 'no Windows?', at: RW('hook', 'Windows?')}],
          ]}
          chips={[
            {text: 'Driver oficial v7.1.7', at: 2.4},
            {text: 'Windows 11 e 10', at: 2.9},
          ]}
        />
      ),
    },
    {
      id: 'baixar',
      from: RW('baixar', 'Baixe', 1, -0.1),
      el: (
        <VScene step={1} total={TOTAL} title="Baixe o driver da i8">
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
              {t: RW('baixar', 'versão', 1, -0.2), cx: 560, cy: 350, z: 1},
              {t: RW('baixar', 'página'), cx: 280, cy: 430, z: 1.9},
            ]}
            highlights={[{box: [120, 394, 449, 488], t: RW('baixar', 'página')}]}
            clicks={[{t: RW('baixar', 'PrinterAtlas.', 1, 0.1), x: 284, y: 441}]}
            cursorStart={[1000, 640]}
            cursorFromT={RW('baixar', 'versão')}
            callouts={[{text: 'Driver Windows v7.1.7', from: RW('baixar', 'versão')}]}
          />
          <VWarnBanner at={RW('baixar', 'Não')} text="Não use o driver da i9." top={STAGE_Y + 520} />
        </VScene>
      ),
    },
    {
      id: 'extrair',
      from: RW('instalar', 'Extraia', 1, -0.1),
      el: (
        <VScene step={2} total={TOTAL} title="Extraia e instale">
          <VZipFlow zipLabel="Pacote v7.1.7" folderLabel="Extraia tudo antes de abrir" />
          <VFileCard at={0.9} kicker="Dentro do ZIP" fileName="i8_Windows Driver_V7.17.exe" meta="Instalador oficial · 7.17 = 7.1.7" top={STAGE_Y + 290} />
        </VScene>
      ),
    },
    {
      id: 'admin',
      from: RW('instalar', 'execute', 1, -0.1),
      el: (
        <VScene step={2} total={TOTAL} title="Execute como administrador">
          <VAdminMenu fileName="i8_Windows Driver_V7.17.exe" rightClickAt={RW('instalar', 'execute', 1, 0.1)} adminAt={RW('instalar', 'administrador')} />
        </VScene>
      ),
    },
    {
      id: 'finish',
      from: RW('instalar', 'avance', 1, -0.1),
      el: (
        <VScene step={2} total={TOTAL} title="Deixe o configurador marcado">
          <Scaled
            w={WIZ_W + 2}
            h={shotH(WIZ_H)}
            x={PAD_X}
            y={STAGE_Y + 20}
            width={CONTENT_W}
            cam={[
              {t: 0, cx: 500, cy: 340, z: 1},
              {t: RW('instalar', 'caixinha', 1, -0.3), cx: 500, cy: 340, z: 1},
              {t: RW('instalar', 'caixinha', 1, 0.3), cx: 520, cy: 300, z: 1.45},
            ]}
            cursor={[
              {t: RW('instalar', 'caixinha', 1, -0.4), x: 900, y: 600},
              {t: RW('instalar', 'marcada.', 1, 0.2), x: 730, y: 645, click: true},
            ]}
          >
            <RealShot
              w={WIZ_W}
              h={WIZ_H}
              title="Setup - POS Printer Driver V7.17"
              layers={[{src: 'screens/i8-wiz-w06.png'}]}
              boxes={[
                {box: [350, 226, 694, 249], at: RW('instalar', 'caixinha')},
                {box: [656, 578, 806, 619], at: RW('instalar', 'marcada.')},
              ]}
            />
          </Scaled>
          <RealTag y={STAGE_Y + 20 + 610} />
        </VScene>
      ),
    },
    {
      id: 'config',
      from: RW('config', 'Na', 1, -0.1),
      el: (
        <VScene step={3} total={TOTAL} title="Configure a instalação">
          <Scaled
            w={CFG_W + 2}
            h={shotH(CFG_H)}
            x={PAD_X}
            y={STAGE_Y}
            width={CONTENT_W}
            height={690}
            cam={[
              {t: 0, cx: 335, cy: 230, z: 1},
              {t: RW('config', 'USB.', 1, 0.2), cx: 335, cy: 260, z: 1},
              {t: RW('config', 'Marque', 1, 0.1), cx: 250, cy: 410, z: 1.35},
            ]}
            cursor={[
              {t: RW('config', 'Marque', 1, -0.6), x: 600, y: 560},
              {t: RW('config', 'Marque', 1, 0.3), x: 116, y: 412, click: true},
            ]}
          >
            <RealShot
              w={CFG_W}
              h={CFG_H}
              title="Install Configuration"
              layers={[{src: 'screens/i8-cfg01.png'}, {src: 'screens/i8-cfg02.png', at: RW('config', 'Marque', 1, 0.35)}]}
              boxes={[
                {box: CFG_BOX.win10, at: RW('config', 'Windows'), until: RW('config', 'USB.', 1, -0.1)},
                {box: CFG_BOX.usb, at: RW('config', 'USB.'), until: RW('config', 'Marque')},
                {box: CFG_BOX.i8, at: RW('config', 'ELGIN')},
              ]}
            />
          </Scaled>
          <Pop at={RW('config', 'mesmo')} from="up" style={{position: 'absolute', left: PAD_X, top: STAGE_Y + 700, width: CONTENT_W, textAlign: 'center', fontSize: 34, fontWeight: 800, color: colors.blueDark}}>
            No Windows 11, deixe Windows 10 marcado
          </Pop>
        </VScene>
      ),
    },
    {
      id: 'porta',
      from: RW('porta', 'Ligue', 1, -0.1),
      el: (
        <VScene step={4} total={TOTAL} title="Confira a porta e instale">
          <Pop at={RW('porta', 'Ligue')} from="up" style={{position: 'absolute', left: PAD_X, top: STAGE_Y - 10, width: CONTENT_W, textAlign: 'center', fontSize: 34, fontWeight: 800, color: colors.navy}}>
            i8 ligada · cabo direto no PC, sem hub
          </Pop>
          <Scaled
            w={CFG_W + 2}
            h={shotH(CFG_H)}
            x={PAD_X}
            y={STAGE_Y + 50}
            width={CONTENT_W}
            height={660}
            cam={[
              {t: 0, cx: 335, cy: 300, z: 1},
              {t: RW('porta', 'confira', 1, -0.2), cx: 335, cy: 300, z: 1},
              {t: RW('porta', 'confira', 1, 0.4), cx: 240, cy: 470, z: 1.3},
            ]}
            cursor={[
              {t: RW('porta', 'confira', 1, -0.5), x: 560, y: 380},
              {t: RW('porta', 'USB.', 1, 0.0), x: 132, y: 522, click: true},
              {t: RW('porta', 'instalar.', 1, 0.0), x: 350, y: 522, click: true},
            ]}
          >
            <RealShot
              w={CFG_W}
              h={CFG_H}
              title="Install Configuration"
              layers={[{src: 'screens/i8-cfg02.png'}]}
              boxes={[
                {box: CFG_BOX.check, at: RW('porta', 'confira'), until: RW('porta', 'Depois,')},
                {box: CFG_BOX.install, at: RW('porta', 'instalar.', 1, -0.2)},
              ]}
              dialogs={[{src: 'screens/i8-msg-succeed.png', w: 513, h: 142, title: 'POS Printer Driver V7.17', at: RW('porta', 'instalar.', 1, 0.7), x: 78, y: 170}]}
            />
          </Scaled>
          <RealTag y={STAGE_Y + 720} />
        </VScene>
      ),
    },
    {
      id: 'teste',
      from: RW('teste', 'Pronto:', 1, -0.1),
      el: (
        <VScene step={5} total={TOTAL} title="Página de teste">
          <Scaled w={1000} h={700} x={PAD_X} y={STAGE_Y} width={CONTENT_W} height={640} cam={[{t: 0, cx: 500, cy: 350, z: 1}, {t: RW('teste', 'página', 1, -0.2), cx: 640, cy: 260, z: 1.3}]}>
            <SettingsPrinters name="ELGIN i8" printerAt={RW('teste', 'imprima', 1, 0.1)} testHiAt={RW('teste', 'página')} />
          </Scaled>
          <IlluTag x={PAD_X + CONTENT_W - 280} y={STAGE_Y + 646} />
        </VScene>
      ),
    },
    {
      id: 'autoteste',
      from: RW('teste', 'Não', 1, -0.1),
      el: (
        <VScene step={5} total={TOTAL} title="Não imprimiu? Autoteste">
          <Row n="1" at={RW('teste', 'autoteste,')} top={STAGE_Y + 10} text="Desligue a i8" size={46} />
          <Row n="2" at={RW('teste', 'segurando')} top={STAGE_Y + 175} text="Segure o botão AVANÇO" size={46} />
          <Row n="3" at={RW('teste', 'ligar.')} top={STAGE_Y + 340} text="Ligue e solte em ~2 s" size={46} />
          <Row at={RW('teste', 'ligar.', 1, 0.6)} top={STAGE_Y + 520} kicker="Saiu o autoteste?" text="A impressora está boa: revise driver, cabo e porta." size={36} tone="green" />
        </VScene>
      ),
    },
    {
      id: 'cta',
      from: RW('cta', 'O', 1, -0.1),
      el: <VEnd kicker="Passo a passo completo no site" domain="printeratlas.com" path="/impressoras-termicas/elgin/i8/" button="Abrir o guia" sub="Driver v7.1.7 · Instalação · Autoteste · Vídeo completo no canal" />,
    },
  ],
};
