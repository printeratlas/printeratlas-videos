import React from 'react';
import {colors} from '../../theme';
import type {ShortDef} from '../def';
import {RW} from '../types';
import type {T} from '../types';
import {CONTENT_W, PAD_X, Pop, STAGE_Y} from '../vui';
import {VEnd, VHook, VScene} from '../VScenes';
import {Scaled} from '../../win/base';
import {DeviceManager, HubPower, PrinterProps, Services, PRINTER_NAME} from '../../win/screens';
import {IlluTag} from '../../win/diagrams';

/** Short "Impressora USB não reconhecida": telas do Windows desenhadas em código (ilustrativas), sem marca. */
const TOTAL = 5;

const Row: React.FC<{n?: string; at: T; top: number; kicker?: string; text: string; size?: number; tone?: 'blue' | 'green' | 'red'}> = ({n, at, top, kicker, text, size = 46, tone = 'blue'}) => {
  const c = {blue: colors.blue, green: colors.green, red: '#C2410C'}[tone];
  return (
    <Pop
      at={at}
      from="up"
      style={{position: 'absolute', left: PAD_X, top, width: CONTENT_W, display: 'flex', alignItems: 'center', gap: 24, background: colors.white, border: `5px solid ${c}`, borderRadius: 28, padding: '22px 28px', boxShadow: '0 18px 40px rgba(15,23,42,0.14)', boxSizing: 'border-box'}}
    >
      {n && (
        <div style={{width: 72, height: 72, borderRadius: 36, flexShrink: 0, background: c, color: colors.white, fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      )}
      <div style={{minWidth: 0}}>
        {kicker && <div style={{fontSize: 26, fontWeight: 700, color: colors.muted, marginBottom: 6}}>{kicker}</div>}
        <div style={{fontSize: size, fontWeight: 800, color: colors.navy, lineHeight: 1.14}}>{text}</div>
      </div>
    </Pop>
  );
};

const Stage: React.FC<{w: number; h: number; height: number; cam?: React.ComponentProps<typeof Scaled>['cam']; top?: number; children: React.ReactNode}> = ({w, h, height, cam, top = STAGE_Y, children}) => (
  <>
    <Scaled w={w} h={h} x={PAD_X} y={top} width={CONTENT_W} height={height} cam={cam}>
      {children}
    </Scaled>
    <IlluTag x={PAD_X + CONTENT_W - 280} y={top + height + 6} />
  </>
);

const FILA = 'Filas de impressão';
const USBC = 'Controladores USB (barramento serial universal)';

export const usbNaoReconheceShort: ShortDef = {
  id: 'usb-nao-reconhece',
  scenes: [
    {
      id: 'hook',
      from: RW('hook', 'Impressora', 1, -0.05),
      el: (
        <VHook
          size={104}
          lines={[
            [
              {text: 'Impressora', at: RW('hook', 'Impressora')},
              {text: 'USB', at: RW('hook', 'USB'), color: 'yellow'},
            ],
            [
              {text: 'não', at: RW('hook', 'não'), color: 'yellow'},
              {text: 'reconhecida', at: RW('hook', 'reconhecida'), color: 'yellow'},
            ],
            [{text: 'no Windows?', at: RW('hook', 'Windows?')}],
          ]}
          chips={[
            {text: 'Teste antes de reinstalar o driver', at: 2.6},
            {text: 'Windows 11 e 10', at: 3.1},
          ]}
        />
      ),
    },
    {
      id: 'teste',
      from: RW('teste', 'Abra', 1, -0.1),
      el: (
        <VScene step={1} total={TOTAL} title="O teste decisivo">
          <Stage w={960} h={720} height={660} cam={[{t: 0, cx: 480, cy: 360, z: 1}, {t: RW('teste', 'desconecte', 1, -0.2), cx: 0, cy: 420, z: 1.35}]}>
            <DeviceManager
              items={[
                {cat: FILA, label: 'Microsoft Print to PDF', icon: 'printer'},
                {cat: FILA, label: PRINTER_NAME, icon: 'printer', until: RW('teste', 'cabo', 1, 0.1)},
                {cat: FILA, label: PRINTER_NAME, icon: 'printer', at: RW('teste', 'novo', 1, 0.1)},
              ]}
              expand={[FILA]}
            />
          </Stage>
        </VScene>
      ),
    },
    {
      id: 'nada',
      from: RW('nada', 'Se', 1, -0.1),
      el: (
        <VScene step={2} total={TOTAL} title="Nada muda? É físico">
          <Row n="1" at={RW('nada', 'fonte')} top={STAGE_Y + 10} text="Fonte da impressora ligada" size={44} />
          <Row n="2" at={RW('nada', 'outro')} top={STAGE_Y + 180} text="Outro cabo USB, curto" size={44} />
          <Row n="3" at={RW('nada', 'porta')} top={STAGE_Y + 350} text="Porta de trás do PC" size={44} />
          <Row n="4" at={RW('nada', 'hub.')} top={STAGE_Y + 520} text="Sem hub e sem extensão" size={44} tone="red" />
        </VScene>
      ),
    },
    {
      id: 'desc1',
      from: RW('desconhecido', 'Se', 1, -0.1),
      el: (
        <VScene step={3} total={TOTAL} title="Dispositivo USB desconhecido">
          <Stage w={960} h={720} height={660} cam={[{t: 0, cx: 0, cy: 300, z: 1.45}]}>
            <DeviceManager
              items={[
                {cat: USBC, label: 'Controlador de Host Extensível USB 3.0', icon: 'usb'},
                {cat: USBC, label: 'Dispositivo USB Desconhecido (Falha na Solicitação de Descritor de Dispositivo)', icon: 'unknown', at: RW('desconhecido', 'Dispositivo', 1, 0.2)},
                {cat: USBC, label: 'Hub USB Raiz (USB 3.0)', icon: 'usb'},
              ]}
            />
          </Stage>
        </VScene>
      ),
    },
    {
      id: 'desc2',
      from: RW('desconhecido', 'desligue', 1, -0.1),
      el: (
        <VScene step={3} total={TOTAL} title="Religue na ordem">
          <Row n="1" at={RW('desconhecido', 'desligue')} top={STAGE_Y + 10} text="Desligue tudo" size={46} />
          <Row n="2" at={RW('desconhecido', 'ligue')} top={STAGE_Y + 170} text="Ligue a impressora" size={46} />
          <Row n="3" at={RW('desconhecido', 'depois')} top={STAGE_Y + 330} text="Só depois o cabo" size={46} tone="green" />
          <Row at={RW('desconhecido', 'Driver')} top={STAGE_Y + 500} kicker="Atenção" text="Reinstalar o driver não resolve isso." size={40} tone="red" />
        </VScene>
      ),
    },
    {
      id: 'porta',
      from: RW('porta', 'Se', 1, -0.1),
      el: (
        <VScene step={4} total={TOTAL} title="Aparece, mas não imprime?">
          <Stage
            w={960}
            h={720}
            height={660}
            cam={[
              {t: 0, cx: 480, cy: 360, z: 1},
              {t: RW('porta', 'Portas,', 1, -0.2), cx: 0, cy: 420, z: 1.4},
            ]}
          >
            <PrinterProps from="USB001" to="USB002" hiRows={[{port: 'USB002', at: RW('porta', 'marque')}]} switchAt={RW('porta', 'certa.', 1, -0.2)} applyAt={RW('porta', 'certa.', 1, 0.4)} />
          </Stage>
        </VScene>
      ),
    },
    {
      id: 'spooler',
      from: RW('porta', 'Depois,', 1, -0.1),
      el: (
        <VScene step={4} total={TOTAL} title="Reinicie o Spooler">
          <Stage w={1000} h={640} height={660} cam={[{t: 0, cx: 520, cy: 330, z: 1.3}]}>
            <Services selAt={0.2} menuAt={RW('porta', 'reinicie', 1, 0.1)} restartAt={RW('porta', 'impressão.', 1, 0.2)} />
          </Stage>
        </VScene>
      ),
    },
    {
      id: 'energia',
      from: RW('energia', 'E', 1, -0.1),
      el: (
        <VScene step={5} total={TOTAL} title="Some depois de um tempo?">
          <Stage w={700} h={600} height={640} cam={[{t: 0, cx: 350, cy: 300, z: 1}]}>
            <HubPower w={700} h={600} hiAt={RW('energia', 'desative')} uncheckAt={RW('energia', 'desative', 1, 0.6)} />
          </Stage>
        </VScene>
      ),
    },
    {
      id: 'cta',
      from: RW('cta', 'O', 1, -0.1),
      el: <VEnd kicker="Passo a passo completo no site" domain="printeratlas.com" path="/impressoras-termicas/usb-nao-reconhece/" button="Abrir o guia" sub="Teste · Cabo e porta · USB001 · Spooler" />,
    },
  ],
};
