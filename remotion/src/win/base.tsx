import React from 'react';
import {useClock, useLocalTime} from '../shorts/clock';
import type {T} from '../shorts/types';
import {VCursor, easeInOut, springAt} from '../shorts/vui';

/**
 * Base das telas ilustrativas do Windows (mockups desenhados em código, não capturas).
 * Tudo é desenhado num tamanho de projeto fixo e escalado por <Scaled>.
 */
export const W = {
  bg: '#F3F3F3',
  white: '#FFFFFF',
  title: '#FFFFFF',
  border: '#D9D9D9',
  text: '#1B1B1B',
  muted: '#5F5F5F',
  accent: '#0067C0',
  sel: '#CCE4F7',
  selBorder: '#99C9EF',
  hover: '#E5F1FB',
  flash: '#FFE58A',
  warn: '#F2C200',
  red: '#C42B1C',
  green: '#0F7B0F',
};
export const FONT = 24;

/** Resolve T (segundos locais ou Ref de voz) e diz se já passou. */
export const useT = () => {
  const clock = useClock();
  const {t, frame, fps} = useLocalTime();
  const loc = (x: T) => clock.loc(x);
  const on = (x?: T) => x !== undefined && t >= clock.loc(x);
  const since = (x?: T) => (x === undefined ? -1 : t - clock.loc(x));
  return {t, frame, fps, loc, on, since};
};

/** Intervalo [a, b) ativo. */
export const useWindow = () => {
  const {on} = useT();
  return (a?: T, b?: T) => on(a) && !(b !== undefined && on(b));
};

export type Cam = {t: T; cx: number; cy: number; z: number};
export type CursorP = {t: T; x: number; y: number; click?: boolean};

/** Contêiner que escala um desenho de w×h para `width` px, com câmera opcional (zoom em coordenadas de projeto). */
export const Scaled: React.FC<{
  w: number;
  h: number;
  x: number;
  y: number;
  width: number;
  height?: number;
  cam?: Cam[];
  enterAt?: number;
  cursor?: CursorP[];
  shadow?: boolean;
  children: React.ReactNode;
}> = ({w, h, x, y, width, height, cam, enterAt = 0.05, cursor, shadow = true, children}) => {
  const {loc, frame, fps, t} = useT();
  const s = width / w;
  const H = height ?? h * s;
  const enter = springAt(frame, fps, enterAt, {stiffness: 120, damping: 16});
  let cx = w / 2;
  let cy = h / 2;
  let z = 1;
  if (cam && cam.length) {
    const ks = cam.map((k) => ({...k, tt: loc(k.t)})).sort((a, b) => a.tt - b.tt);
    if (t <= ks[0].tt) ({cx, cy, z} = ks[0]);
    else if (t >= ks[ks.length - 1].tt) ({cx, cy, z} = ks[ks.length - 1]);
    else
      for (let i = 0; i < ks.length - 1; i++) {
        const a = ks[i];
        const b = ks[i + 1];
        if (t >= a.tt && t <= b.tt) {
          const p = easeInOut(Math.max(0, Math.min(1, (t - a.tt) / Math.max(0.001, b.tt - a.tt))));
          cx = a.cx + (b.cx - a.cx) * p;
          cy = a.cy + (b.cy - a.cy) * p;
          z = a.z + (b.z - a.z) * p;
        }
      }
  }
  const S = s * z;
  const tx = Math.min(0, Math.max(width - w * S, width / 2 - cx * S));
  const ty = Math.min(0, Math.max(H - h * S, H / 2 - cy * S));
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height: H,
        overflow: 'hidden',
        borderRadius: 14,
        boxShadow: shadow ? '0 24px 60px rgba(15,23,42,0.28)' : undefined,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 40}px) scale(${0.96 + 0.04 * enter})`,
        background: W.bg,
      }}
    >
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${S})`}}>
        {children}
        {cursor && cursor.length ? <VCursor pts={cursor} size={0.85} /> : null}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ ícones */
export type IcoKind =
  | 'pc'
  | 'printer'
  | 'usb'
  | 'port'
  | 'unknown'
  | 'warn'
  | 'chip'
  | 'monitor'
  | 'net'
  | 'disk'
  | 'keyboard'
  | 'mouse'
  | 'sound'
  | 'folder'
  | 'file'
  | 'gear'
  | 'service'
  | 'power'
  | 'devmgr'
  | 'queue';

export const Ico: React.FC<{k: IcoKind; s?: number}> = ({k, s = 26}) => {
  const c = '#3B6EA5';
  const body = (() => {
    switch (k) {
      case 'pc':
        return (<g><rect x="3" y="4" width="18" height="12" rx="1.5" fill="#5EA0E0" stroke={c} /><rect x="9" y="17" width="6" height="2" fill={c} /><rect x="6" y="19" width="12" height="1.6" fill={c} /></g>);
      case 'printer':
      case 'queue':
        return (<g><rect x="6" y="3" width="12" height="6" fill="#fff" stroke="#555" /><rect x="3" y="9" width="18" height="8" rx="1.5" fill={k === 'queue' ? '#6B7C93' : '#4A5A70'} /><rect x="7" y="14" width="10" height="7" fill="#fff" stroke="#555" /><circle cx="18" cy="12" r="1" fill="#7CFC9A" /></g>);
      case 'usb':
        return (<g><rect x="4" y="7" width="16" height="10" rx="2" fill="#8FA3B8" stroke="#4A5A70" /><rect x="7" y="10" width="3" height="4" fill="#fff" /><rect x="14" y="10" width="3" height="4" fill="#fff" /></g>);
      case 'port':
        return (<g><rect x="3" y="7" width="18" height="10" rx="2" fill="#B9C6D3" stroke="#4A5A70" />{[6, 9, 12, 15, 18].map((xx) => (<circle key={xx} cx={xx} cy="12" r="1.1" fill="#4A5A70" />))}</g>);
      case 'unknown':
        return (<g><rect x="4" y="5" width="16" height="14" rx="2" fill="#C9CED6" stroke="#6B7280" /><text x="12" y="16.5" fontSize="11" fontWeight="800" textAnchor="middle" fill="#374151">?</text><path d="M14 13 L23 13 L18.5 22 Z" fill={W.warn} stroke="#8a6d00" strokeWidth="0.8" transform="translate(-1,1)" /><text x="17.5" y="21.6" fontSize="7" fontWeight="900" textAnchor="middle" fill="#000">!</text></g>);
      case 'warn':
        return (<g><path d="M12 2 L23 21 L1 21 Z" fill={W.warn} stroke="#8a6d00" /><text x="12" y="19" fontSize="13" fontWeight="900" textAnchor="middle" fill="#000">!</text></g>);
      case 'chip':
        return (<g><rect x="6" y="6" width="12" height="12" fill="#6B7C93" />{[8, 12, 16].map((v) => (<g key={v}><rect x={v - 0.7} y="3" width="1.4" height="3" fill="#6B7C93" /><rect x={v - 0.7} y="18" width="1.4" height="3" fill="#6B7C93" /><rect x="3" y={v - 0.7} width="3" height="1.4" fill="#6B7C93" /><rect x="18" y={v - 0.7} width="3" height="1.4" fill="#6B7C93" /></g>))}</g>);
      case 'monitor':
        return (<g><rect x="3" y="4" width="18" height="12" rx="1" fill="#2F6FB5" /><rect x="8" y="17" width="8" height="2" fill="#555" /></g>);
      case 'net':
        return (<g><rect x="5" y="9" width="14" height="9" rx="1" fill="#6B8E23" /><rect x="8" y="5" width="8" height="4" fill="#8FBC8F" /></g>);
      case 'disk':
        return (<g><rect x="3" y="7" width="18" height="10" rx="2" fill="#9AA5B1" /><circle cx="17" cy="12" r="1.3" fill="#3CB371" /></g>);
      case 'keyboard':
        return (<g><rect x="2" y="7" width="20" height="10" rx="1.5" fill="#7A8796" />{[5, 8, 11, 14, 17].map((xx) => (<rect key={xx} x={xx} y="9.5" width="2" height="2" fill="#fff" />))}<rect x="7" y="13" width="10" height="2" fill="#fff" /></g>);
      case 'mouse':
        return (<g><rect x="7" y="3" width="10" height="18" rx="5" fill="#7A8796" /><rect x="11.4" y="5" width="1.2" height="5" fill="#fff" /></g>);
      case 'sound':
        return (<g><path d="M4 9 H8 L13 5 V19 L8 15 H4 Z" fill="#6B7C93" /><path d="M16 8 Q19 12 16 16" stroke="#6B7C93" strokeWidth="1.8" fill="none" /></g>);
      case 'folder':
        return (<g><path d="M2 6 H9 L11 8 H22 V19 H2 Z" fill="#F4C542" stroke="#C99A1E" /></g>);
      case 'file':
        return (<g><path d="M6 2 H14 L19 7 V22 H6 Z" fill="#fff" stroke="#777" /><path d="M14 2 V7 H19" fill="none" stroke="#777" /></g>);
      case 'gear':
      case 'service':
        return (<g><circle cx="12" cy="12" r="6.5" fill="none" stroke="#6B7C93" strokeWidth="3.4" strokeDasharray="3 2.2" /><circle cx="12" cy="12" r="3" fill="#6B7C93" /></g>);
      case 'power':
        return (<g><circle cx="12" cy="13" r="7.5" fill="none" stroke="#2E7D32" strokeWidth="2.6" /><rect x="10.8" y="2.5" width="2.4" height="9" fill="#2E7D32" /></g>);
      case 'devmgr':
        return (<g><rect x="3" y="5" width="14" height="10" rx="1" fill="#5EA0E0" stroke={c} /><circle cx="17" cy="16" r="5" fill="#9AA5B1" /><circle cx="17" cy="16" r="2" fill="#fff" /></g>);
    }
  })();
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" style={{flexShrink: 0, display: 'block'}}>
      {body}
    </svg>
  );
};

/* ---------------------------------------------------------- janela Windows */
export const WinWindow: React.FC<{
  w: number;
  h: number;
  x?: number;
  y?: number;
  title: string;
  icon?: IcoKind;
  menu?: string[];
  dialog?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({w, h, x = 0, y = 0, title, icon, menu, dialog, children, style}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      background: dialog ? W.bg : W.white,
      border: `1px solid ${W.border}`,
      borderRadius: 10,
      overflow: 'hidden',
      fontSize: FONT,
      color: W.text,
      boxShadow: '0 12px 40px rgba(0,0,0,0.22)',
      ...style,
    }}
  >
    <div style={{height: 50, display: 'flex', alignItems: 'center', padding: '0 0 0 16px', background: W.title, borderBottom: `1px solid ${W.border}`}}>
      {icon && <Ico k={icon} s={24} />}
      <div style={{marginLeft: 12, fontSize: 21, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1}}>{title}</div>
      {!dialog && <div style={{width: 56, textAlign: 'center', fontSize: 22, color: W.muted}}>–</div>}
      {!dialog && <div style={{width: 56, textAlign: 'center', fontSize: 18, color: W.muted}}>☐</div>}
      <div style={{width: 60, textAlign: 'center', fontSize: 22, color: W.muted}}>✕</div>
    </div>
    {menu && (
      <div style={{height: 40, display: 'flex', alignItems: 'center', gap: 26, padding: '0 16px', fontSize: 21, borderBottom: `1px solid ${W.border}`, background: W.white}}>
        {menu.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    )}
    <div style={{position: 'relative', height: h - 50 - (menu ? 40 : 0)}}>{children}</div>
  </div>
);

/** Destaque pulsante (amarelo) atrás de uma linha. */
export const flashBg = (since: number, dur = 1.6): string | undefined => {
  if (since < 0 || since > dur) return undefined;
  const a = 0.5 + 0.5 * Math.sin(since * Math.PI * 4);
  return `rgba(255, 214, 70, ${0.55 + 0.35 * a})`;
};

export const Btn: React.FC<{label: string; primary?: boolean; hi?: boolean; w?: number; disabled?: boolean}> = ({label, primary, hi, w, disabled}) => (
  <div
    style={{
      minWidth: w ?? 120,
      padding: '7px 18px',
      textAlign: 'center',
      fontSize: 21,
      borderRadius: 6,
      border: `1px solid ${hi ? W.accent : primary ? W.accent : '#C8C8C8'}`,
      background: primary ? W.accent : hi ? W.hover : W.white,
      color: disabled ? '#A0A0A0' : primary ? W.white : W.text,
      boxShadow: hi ? `0 0 0 4px rgba(255,200,0,0.9)` : undefined,
    }}
  >
    {label}
  </div>
);

export const Check: React.FC<{on: boolean; hi?: boolean; size?: number}> = ({on, hi, size = 26}) => (
  <div
    style={{
      width: size,
      height: size,
      flexShrink: 0,
      borderRadius: 5,
      border: `2px solid ${on ? W.accent : '#8A8A8A'}`,
      background: on ? W.accent : W.white,
      color: W.white,
      fontSize: size * 0.8,
      lineHeight: `${size - 4}px`,
      textAlign: 'center',
      fontWeight: 800,
      boxShadow: hi ? '0 0 0 5px rgba(255,200,0,0.95)' : undefined,
    }}
  >
    {on ? '✓' : ''}
  </div>
);

export const Tabs: React.FC<{tabs: string[]; active: string; hi?: string}> = ({tabs, active, hi}) => (
  <div style={{display: 'flex', gap: 2, padding: '10px 14px 0', borderBottom: `1px solid ${W.border}`, flexWrap: 'wrap', rowGap: 4}}>
    {tabs.map((tb) => (
      <div
        key={tb}
        style={{
          padding: '7px 13px',
          fontSize: 20,
          whiteSpace: 'nowrap',
          borderRadius: '6px 6px 0 0',
          border: tb === active ? `1px solid ${W.border}` : '1px solid transparent',
          borderBottom: tb === active ? `1px solid ${W.bg}` : undefined,
          marginBottom: -1,
          background: tb === active ? W.bg : 'transparent',
          fontWeight: tb === active ? 700 : 400,
          boxShadow: hi === tb ? '0 0 0 4px rgba(255,200,0,0.95)' : undefined,
        }}
      >
        {tb}
      </div>
    ))}
  </div>
);
