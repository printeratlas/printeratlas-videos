import React from 'react';
import {Img, staticFile} from 'remotion';
import type {T} from '../shorts/types';
import {useT, W} from './base';

/**
 * Captura REAL de uma janela (PNG sem a barra de título) desenhada dentro de uma moldura de janela,
 * com troca de imagem no tempo (ex.: opção marcada), caixas de destaque e diálogos sobrepostos.
 * Coordenadas em pixels da imagem; a barra de título (TB px) fica acima da imagem.
 * Use dentro de <Scaled w={sw(img)} h={sh(img)}> para zoom/câmera e cursor.
 */
export const TB = 46;
export type ShotLayer = {src: string; at?: T};
export type ShotBox = {box: [number, number, number, number]; at: T; until?: T; color?: string};
export type ShotDialog = {src: string; w: number; h: number; title: string; at: T; until?: T; x: number; y: number; boxes?: ShotBox[]};

const Frame: React.FC<{w: number; h: number; title: string; x?: number; y?: number; shadow?: boolean; children: React.ReactNode}> = ({w, h, title, x = 0, y = 0, shadow, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h + TB,
      background: '#F0F0F0',
      border: `1px solid ${W.border}`,
      overflow: 'hidden',
      boxShadow: shadow ? '0 14px 40px rgba(0,0,0,0.35)' : undefined,
    }}
  >
    <div style={{height: TB, display: 'flex', alignItems: 'center', background: W.white, borderBottom: `1px solid ${W.border}`, fontSize: 20, color: W.text}}>
      <div style={{flex: 1, paddingLeft: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{title}</div>
      <div style={{width: 58, textAlign: 'center', fontSize: 22, color: W.muted}}>✕</div>
    </div>
    <div style={{position: 'relative', width: w, height: h}}>{children}</div>
  </div>
);

const Box: React.FC<{b: ShotBox; on: (a?: T) => boolean; since: (a: T) => number}> = ({b, on, since}) => {
  if (!on(b.at) || (b.until !== undefined && on(b.until))) return null;
  const [x1, y1, x2, y2] = b.box;
  const s = since(b.at);
  const pulse = 0.5 + 0.5 * Math.cos(Math.min(s, 2.4) * Math.PI * 1.6);
  const c = b.color ?? '#FFC800';
  return (
    <div
      style={{
        position: 'absolute',
        left: x1 - 6,
        top: y1 - 6,
        width: x2 - x1 + 12,
        height: y2 - y1 + 12,
        border: `5px solid ${c}`,
        borderRadius: 10,
        boxShadow: `0 0 0 ${4 + 6 * pulse}px rgba(255,200,0,${0.18 + 0.2 * pulse})`,
      }}
    />
  );
};

export const RealShot: React.FC<{
  w: number;
  h: number;
  title: string;
  layers: ShotLayer[];
  boxes?: ShotBox[];
  dialogs?: ShotDialog[];
}> = ({w, h, title, layers, boxes = [], dialogs = []}) => {
  const {on, since} = useT();
  let cur = layers[0].src;
  for (const l of layers) if (l.at === undefined || on(l.at)) cur = l.src;
  return (
    <Frame w={w} h={h} title={title}>
      <Img src={staticFile(cur)} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
      {boxes.map((b, i) => (
        <Box key={i} b={b} on={on} since={since} />
      ))}
      {dialogs.map((d, i) =>
        on(d.at) && !(d.until !== undefined && on(d.until)) ? (
          <Frame key={`d${i}`} w={d.w} h={d.h} title={d.title} x={d.x} y={d.y} shadow>
            <Img src={staticFile(d.src)} style={{position: 'absolute', left: 0, top: 0, width: d.w, height: d.h}} />
            {(d.boxes ?? []).map((b, j) => (
              <Box key={j} b={b} on={on} since={since} />
            ))}
          </Frame>
        ) : null,
      )}
    </Frame>
  );
};

/** Tamanho total (com a barra de título) para o <Scaled>. */
export const shotH = (h: number) => h + TB + 2;
