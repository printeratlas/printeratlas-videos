import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {colors} from '../theme';
import {useClock, useLocalTime} from './clock';
import type {T} from './types';
import {
  CheckIcon,
  CONTENT_W,
  PAD_X,
  Pop,
  springAt,
  STAGE_Y,
  VBg,
  VCursor,
  VStep,
  VTopRow,
} from './vui';

/** Cena padrão: fundo claro + topo com contador de passos + título do passo. */
export const VScene: React.FC<{step: number; title: string; total?: number; children?: React.ReactNode}> = ({
  step,
  title,
  total = 5,
  children,
}) => (
  <VBg>
    <VTopRow step={step} total={total} />
    <VStep step={step} total={total} title={title} />
    {children}
  </VBg>
);

/* -------------------------------------------------------------------- gancho */

type HookWord = {text: string; at: T; color?: 'white' | 'yellow'};

export const VHook: React.FC<{lines: HookWord[][]; size?: number; chips: {text: string; at: number}[]}> = ({
  lines,
  size = 132,
  chips,
}) => {
  const clock = useClock();
  const {frame, fps, t} = useLocalTime();
  const circle = springAt(frame, fps, 0, {stiffness: 60, damping: 18, mass: 1});
  const barP = interpolate(t, [0, 2.2], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <VBg navy>
      <div
        style={{
          position: 'absolute',
          width: 980,
          height: 980,
          borderRadius: 490,
          background: 'rgba(11,116,222,0.42)',
          left: -330,
          top: 230,
          transform: `scale(${0.4 + 0.6 * circle})`,
          opacity: circle,
        }}
      />
      <VTopRow dark />
      <div style={{position: 'absolute', left: PAD_X, top: 470, width: CONTENT_W}}>
        {lines.map((line, li) => (
          <div key={li} style={{whiteSpace: 'nowrap', marginBottom: 6}}>
            {line.map((w, wi) => {
              const p = springAt(frame, fps, clock.loc(w.at), {damping: 13, stiffness: 190, mass: 0.6});
              return (
                <span
                  key={wi}
                  style={{
                    display: 'inline-block',
                    fontSize: size,
                    lineHeight: 1.04,
                    fontWeight: 800,
                    letterSpacing: -3,
                    color: w.color === 'yellow' ? colors.yellow : colors.white,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 70}px) scale(${0.65 + 0.35 * p}) rotate(${(1 - p) * -4}deg)`,
                    marginRight: 26,
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: PAD_X, top: 1050, display: 'flex', gap: 16, flexWrap: 'wrap', width: CONTENT_W}}>
        {chips.map((c, i) => {
          const p = springAt(frame, fps, c.at, {stiffness: 170, damping: 14});
          return (
            <div
              key={i}
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '2px solid rgba(255,255,255,0.35)',
                color: colors.white,
                fontSize: 36,
                fontWeight: 700,
                padding: '12px 26px',
                borderRadius: 40,
                opacity: p,
                transform: `translateY(${(1 - p) * 30}px)`,
              }}
            >
              {c.text}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute',
          left: PAD_X,
          top: 1010,
          height: 10,
          width: CONTENT_W * barP,
          borderRadius: 5,
          background: colors.yellow,
        }}
      />
    </VBg>
  );
};

/* ------------------------------------------------------------------ etiqueta */

export type LabelChip = {text: string; ok: boolean; at: T};

export const VLabel: React.FC<{
  step: number;
  title: string;
  question: string;
  chips: LabelChip[];
  note: {text: string; at: T};
  /** sem artCaption, não mostra a ilustração e os chips ocupam a largura toda */
  artCaption?: string;
  chipH?: number;
}> = ({step, title, question, chips, note, artCaption, chipH = 84}) => {
  const clock = useClock();
  const {frame, fps} = useLocalTime();
  const art = springAt(frame, fps, 0.25, {stiffness: 110, damping: 16});
  const gap = 14;
  const colX = artCaption === undefined ? PAD_X : 440;
  const colW = PAD_X + CONTENT_W - colX;
  return (
    <VScene step={step} title={title}>
      {artCaption !== undefined && (
      <div
        style={{
          position: 'absolute',
          left: PAD_X,
          top: STAGE_Y + 10,
          width: 330,
          opacity: art,
          transform: `translateY(${(1 - art) * 50}px)`,
        }}
      >
        <Img src={staticFile('images/printer-termica-ilustracao-crop.png')} style={{width: 330, filter: 'drop-shadow(0 18px 26px rgba(15,23,42,0.2))'}} />
        <div style={{fontSize: 21, color: colors.muted, lineHeight: 1.3, marginTop: 8, fontWeight: 600}}>{artCaption}</div>
      </div>
      )}
      <Pop at={0.3} from="right" style={{position: 'absolute', left: colX, top: STAGE_Y + 6, width: colW, fontSize: 40, fontWeight: 800, color: colors.muted, lineHeight: 1.1}}>
        {question}
      </Pop>
      <div style={{position: 'absolute', left: colX, top: STAGE_Y + 96, width: colW}}>
        {chips.map((c, i) => {
          const p = springAt(frame, fps, clock.loc(c.at), {stiffness: 170, damping: 14});
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                height: chipH,
                marginBottom: gap,
                padding: '0 22px',
                borderRadius: 24,
                background: c.ok ? '#E8F6EE' : '#FFEFE5',
                border: `4px solid ${c.ok ? colors.green : '#C2410C'}`,
                opacity: p,
                transform: `translateX(${(1 - p) * 90}px) scale(${0.9 + 0.1 * p})`,
                boxShadow: '0 12px 26px rgba(15,23,42,0.12)',
              }}
            >
              <CheckIcon ok={c.ok} size={chipH - 28} />
              <div style={{fontSize: 40, fontWeight: 800, color: c.ok ? colors.green : '#9A3412', whiteSpace: 'nowrap'}}>{c.text}</div>
            </div>
          );
        })}
      </div>
      <Pop
        at={note.at}
        from="up"
        style={{
          position: 'absolute',
          left: colX,
          top: STAGE_Y + 96 + chips.length * (chipH + gap) + 6,
          width: colW,
          background: colors.amberBg,
          border: `4px solid ${colors.amber}`,
          borderRadius: 22,
          padding: '14px 22px',
          fontSize: 36,
          fontWeight: 800,
          color: colors.amber,
          lineHeight: 1.15,
        }}
      >
        {note.text}
      </Pop>
    </VScene>
  );
};

/* ----------------------------------------------------------------- extração */

export const VZipFlow: React.FC<{zipLabel: string; folderLabel: string; at?: T}> = ({zipLabel, folderLabel}) => {
  const {frame, fps, t} = useLocalTime();
  const zip = springAt(frame, fps, 0.2, {stiffness: 130, damping: 14});
  const unpack = interpolate(t, [0.5, 2.4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const folder = springAt(frame, fps, 1.9, {stiffness: 140, damping: 14});
  return (
    <div style={{position: 'absolute', left: PAD_X, top: STAGE_Y, width: CONTENT_W, height: 230}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 10,
          width: 330,
          height: 200,
          borderRadius: 26,
          background: 'linear-gradient(135deg,#F3C970,#E0A93F)',
          boxShadow: '0 18px 40px rgba(180,120,20,0.3)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: zip,
          transform: `scale(${0.7 + 0.3 * zip}) rotate(${(1 - zip) * -6}deg)`,
        }}
      >
        <div style={{fontSize: 84, fontWeight: 800, color: 'rgba(60,40,10,0.7)', letterSpacing: 4, lineHeight: 1}}>ZIP</div>
        <div style={{fontSize: 24, fontWeight: 700, color: 'rgba(60,40,10,0.8)', marginTop: 8}}>{zipLabel}</div>
        {/* zíper */}
        <div style={{position: 'absolute', top: 0, bottom: 0, left: 18, width: 10, background: 'repeating-linear-gradient(0deg, rgba(60,40,10,0.55) 0 8px, transparent 8px 16px)', opacity: 1 - unpack}} />
      </div>
      {/* seta animada */}
      <svg width="150" height="100" viewBox="0 0 150 100" style={{position: 'absolute', left: 356, top: 60, opacity: 0.25 + 0.75 * unpack}}>
        <path d={`M8 50 L${8 + 100 * Math.max(0.15, unpack)} 50`} stroke={colors.blue} strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M108 20 L142 50 L108 80" stroke={colors.blue} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 520,
          top: 10,
          width: 352,
          height: 200,
          borderRadius: 26,
          background: colors.white,
          border: `5px solid ${colors.blue}`,
          boxShadow: '0 18px 40px rgba(15,23,42,0.16)',
          padding: '22px 24px',
          opacity: folder,
          transform: `translateX(${(1 - folder) * 60}px) scale(${0.85 + 0.15 * folder})`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <svg width="56" height="46" viewBox="0 0 56 46">
            <path d="M2 8 Q2 3 7 3 L21 3 L27 10 L49 10 Q54 10 54 15 L54 39 Q54 44 49 44 L7 44 Q2 44 2 39 Z" fill="#4DA3F0" />
          </svg>
          <div style={{fontSize: 30, fontWeight: 800, color: colors.navy}}>Pasta extraída</div>
        </div>
        <div style={{marginTop: 14, fontSize: 26, fontWeight: 600, color: colors.muted, lineHeight: 1.25}}>{folderLabel}</div>
      </div>
    </div>
  );
};

export const VWarnBanner: React.FC<{at: T; text: string; top: number}> = ({at, text, top}) => (
  <Pop
    at={at}
    from="scale"
    style={{
      position: 'absolute',
      left: PAD_X,
      top,
      width: CONTENT_W,
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      background: '#FFEFE5',
      border: '5px solid #C2410C',
      borderRadius: 26,
      padding: '18px 26px',
      boxShadow: '0 14px 30px rgba(194,65,12,0.2)',
    }}
  >
    <CheckIcon ok={false} size={72} />
    <div style={{fontSize: 44, fontWeight: 800, color: '#9A3412', lineHeight: 1.1}}>{text}</div>
  </Pop>
);

export const VFileCard: React.FC<{at: T; kicker: string; fileName: string; meta: string; top: number}> = ({at, kicker, fileName, meta, top}) => (
  <Pop
    at={at}
    from="up"
    style={{
      position: 'absolute',
      left: PAD_X,
      top,
      width: CONTENT_W,
      background: colors.white,
      border: `5px solid ${colors.blue}`,
      borderRadius: 26,
      padding: '22px 28px',
      boxShadow: '0 18px 40px rgba(15,23,42,0.14)',
    }}
  >
    <div style={{fontSize: 24, fontWeight: 800, color: colors.blueDark, letterSpacing: 1.5}}>{kicker.toUpperCase()}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 12}}>
      <div style={{width: 64, height: 74, borderRadius: 10, background: 'linear-gradient(#5CB0F5,#0B74DE)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22, fontWeight: 800, flexShrink: 0}}>
        EXE
      </div>
      <div style={{minWidth: 0}}>
        <div style={{fontSize: 38, fontWeight: 800, color: colors.navy, lineHeight: 1.12, wordBreak: 'break-word'}}>{fileName}</div>
        <div style={{fontSize: 26, fontWeight: 600, color: colors.muted, marginTop: 6}}>{meta}</div>
      </div>
    </div>
  </Pop>
);

/* ------------------------------------------------------- menu de administrador */

export const VAdminMenu: React.FC<{
  fileName: string;
  rightClickAt: T;
  adminAt: T;
  afterNote?: {text: string; at: T};
}> = ({fileName, rightClickAt, adminAt, afterNote}) => {
  const clock = useClock();
  const {frame, fps, t} = useLocalTime();
  const rc = clock.loc(rightClickAt);
  const ad = clock.loc(adminAt);
  const menu = springAt(frame, fps, rc + 0.04, {stiffness: 200, damping: 15, mass: 0.5});
  const rowTop = STAGE_Y + 10;
  const menuTop = rowTop + 150;
  const menuLeft = PAD_X + 40;
  const items = ['Recortar', 'Copiar', 'Executar como administrador', 'Propriedades'];
  const itemH = 76;
  const active = t >= ad - 0.35;
  return (
    <>
      <Pop
        at={0.15}
        from="up"
        style={{
          position: 'absolute',
          left: PAD_X,
          top: rowTop,
          width: CONTENT_W,
          height: 120,
          background: colors.white,
          borderRadius: 24,
          border: `3px solid ${colors.line}`,
          boxShadow: '0 14px 30px rgba(15,23,42,0.12)',
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          padding: '0 26px',
        }}
      >
        <div style={{width: 62, height: 72, borderRadius: 10, background: 'linear-gradient(#5CB0F5,#0B74DE)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22, fontWeight: 800, flexShrink: 0}}>
          EXE
        </div>
        <div style={{fontSize: 32, fontWeight: 800, color: colors.navy, lineHeight: 1.1, background: t >= rc ? 'rgba(11,116,222,0.14)' : undefined, borderRadius: 10, padding: '4px 10px'}}>
          {fileName}
        </div>
      </Pop>
      <div
        style={{
          position: 'absolute',
          left: menuLeft,
          top: menuTop,
          width: 640,
          opacity: menu,
          transform: `scale(${0.85 + 0.15 * menu})`,
          transformOrigin: 'left top',
          borderRadius: 22,
          overflow: 'hidden',
          background: colors.white,
          boxShadow: '0 26px 60px rgba(15,23,42,0.3)',
          border: `2px solid ${colors.line}`,
        }}
      >
        <div style={{background: colors.navy, color: colors.white, fontSize: 24, fontWeight: 700, padding: '10px 20px'}}>
          Esquema do menu do Windows (não é uma captura)
        </div>
        {items.map((it, i) => {
          const isAdmin = i === 2;
          const on = isAdmin && active;
          return (
            <div
              key={it}
              style={{
                height: itemH,
                display: 'flex',
                alignItems: 'center',
                padding: '0 26px',
                fontSize: 38,
                fontWeight: on ? 800 : 600,
                color: on ? colors.white : colors.text,
                background: on ? colors.blue : colors.white,
                borderTop: i ? `1px solid ${colors.line}` : undefined,
              }}
            >
              {it}
            </div>
          );
        })}
      </div>
      {afterNote && (
        <Pop
          at={afterNote.at}
          from="right"
          style={{
            position: 'absolute',
            left: PAD_X,
            top: menuTop + 410,
            width: CONTENT_W,
            background: colors.blue,
            color: colors.white,
            borderRadius: 24,
            padding: '18px 28px',
            fontSize: 42,
            fontWeight: 800,
            boxShadow: '0 14px 30px rgba(11,116,222,0.4)',
          }}
        >
          {afterNote.text}
        </Pop>
      )}
      <VCursor
        pts={[
          {t: rc - 0.9, x: 760, y: rowTop + 330},
          {t: rc, x: 520, y: rowTop + 62, click: true},
          {t: ad, x: menuLeft + 210, y: menuTop + 52 + itemH * 2 + 38, click: true},
        ]}
      />
    </>
  );
};

/* ---------------------------------------------------------------------- USB */

export const VUsb: React.FC<{
  step: number;
  title: string;
  lines: {text: string; size: number; color: 'navy' | 'blueDark' | 'muted'}[];
}> = ({step, title, lines}) => {
  const {frame, fps} = useLocalTime();
  const p = springAt(frame, fps, 0.1, {stiffness: 110, damping: 16});
  const zoom = 1.0 + 0.05 * Math.min(1, frame / 90);
  return (
    <VScene step={step} title={title}>
      <div
        style={{
          position: 'absolute',
          left: PAD_X,
          top: STAGE_Y,
          width: CONTENT_W,
          height: 440,
          borderRadius: 28,
          overflow: 'hidden',
          background: colors.white,
          boxShadow: '0 26px 60px rgba(15,23,42,0.22)',
          opacity: p,
          transform: `translateY(${(1 - p) * 70}px) scale(${0.94 + 0.06 * p})`,
        }}
      >
        <Img
          src={staticFile('images/usb-connector-standard.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 45%', transform: `scale(${zoom})`}}
        />
      </div>
      <div style={{position: 'absolute', left: PAD_X, top: STAGE_Y + 448, fontSize: 20, color: colors.muted, fontWeight: 600}}>
        Foto: conector USB padrão (Evan-Amos, CC0).
      </div>
      <div style={{position: 'absolute', left: PAD_X, top: STAGE_Y + 492, width: CONTENT_W}}>
        {lines.map((l, i) => (
          <Pop key={i} at={0.5 + i * 0.7} from="left" style={{fontSize: l.size, fontWeight: 800, color: colors[l.color], lineHeight: 1.12, marginBottom: 10}}>
            {l.text}
          </Pop>
        ))}
      </div>
    </VScene>
  );
};

/* ------------------------------------------------------------------- fechamento */

export const VEnd: React.FC<{kicker: string; domain: string; path: string; button: string; sub: string}> = ({
  kicker,
  domain,
  path,
  button,
  sub,
}) => {
  const {frame, fps} = useLocalTime();
  const logo = springAt(frame, fps, 0.05, {stiffness: 120, damping: 13});
  const btn = springAt(frame, fps, 0.9, {stiffness: 160, damping: 11});
  const pulse = 1 + 0.045 * Math.sin((frame / fps) * Math.PI * 3);
  return (
    <VBg navy>
      <div style={{position: 'absolute', left: PAD_X, top: 250, width: CONTENT_W, textAlign: 'center'}}>
        <div style={{opacity: logo, transform: `scale(${0.5 + 0.5 * logo})`}}>
          <Img src={staticFile('images/printeratlas-icon.png')} style={{width: 160, height: 160, borderRadius: 40, boxShadow: '0 20px 50px rgba(11,116,222,0.5)'}} />
        </div>
        <Pop at={0.2} from="up" style={{marginTop: 26, fontSize: 56, fontWeight: 800, color: colors.white, lineHeight: 1.1}}>
          {kicker}
        </Pop>
        <Pop
          at={0.4}
          from="scale"
          style={{
            marginTop: 38,
            background: colors.white,
            borderRadius: 32,
            padding: '34px 20px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
          }}
        >
          <div style={{fontSize: 80, fontWeight: 800, color: colors.navy, letterSpacing: -2}}>{domain}</div>
          <div style={{marginTop: 10, fontSize: 30, fontWeight: 700, color: colors.blueDark, wordBreak: 'break-all'}}>{path}</div>
        </Pop>
        <div
          style={{
            display: 'inline-block',
            marginTop: 46,
            background: colors.blue,
            color: colors.white,
            fontSize: 56,
            fontWeight: 800,
            padding: '22px 70px',
            borderRadius: 60,
            opacity: btn,
            transform: `scale(${btn * pulse})`,
            boxShadow: '0 18px 44px rgba(11,116,222,0.55)',
          }}
        >
          {button}
        </div>
        <Pop at={1.1} from="up" style={{marginTop: 28, fontSize: 30, fontWeight: 600, color: 'rgba(255,255,255,0.75)'}}>
          {sub}
        </Pop>
      </div>
    </VBg>
  );
};
