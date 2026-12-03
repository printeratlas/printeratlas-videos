import React from 'react';
import {colors} from '../theme';
import type {T} from '../shorts/types';
import {CheckIcon, Pop} from '../shorts/vui';
import {Ico, IcoKind, useT} from './base';

/** Cartão com ícone, título e texto (usado nos diagramas). */
export const InfoCard: React.FC<{
  at: T;
  x: number;
  y: number;
  w: number;
  h?: number;
  icon?: React.ReactNode;
  kicker?: string;
  title: string;
  text?: string;
  tone?: 'blue' | 'green' | 'red' | 'amber' | 'navy';
  size?: number;
  from?: 'up' | 'left' | 'right' | 'scale';
}> = ({at, x, y, w, h, icon, kicker, title, text, tone = 'blue', size = 40, from = 'up'}) => {
  const c = {blue: colors.blue, green: colors.green, red: '#C2410C', amber: '#B45309', navy: colors.navy}[tone];
  return (
    <Pop at={at} from={from} style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <div
        style={{
          background: colors.white,
          border: `5px solid ${c}`,
          borderRadius: 26,
          padding: '20px 24px',
          boxShadow: '0 16px 36px rgba(15,23,42,0.14)',
          display: 'flex',
          gap: 20,
          alignItems: 'center',
          height: h ? '100%' : undefined,
          boxSizing: 'border-box',
        }}
      >
        {icon && <div style={{flexShrink: 0}}>{icon}</div>}
        <div style={{minWidth: 0}}>
          {kicker && <div style={{fontSize: size * 0.58, fontWeight: 800, color: c, letterSpacing: 1, marginBottom: 4}}>{kicker}</div>}
          <div style={{fontSize: size, fontWeight: 800, color: colors.navy, lineHeight: 1.12}}>{title}</div>
          {text && <div style={{fontSize: size * 0.68, fontWeight: 600, color: colors.muted, lineHeight: 1.25, marginTop: 6}}>{text}</div>}
        </div>
      </div>
    </Pop>
  );
};

export const Badge: React.FC<{n: string | number; tone?: string; size?: number}> = ({n, tone = colors.blue, size = 64}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: tone,
      color: colors.white,
      fontSize: size * 0.56,
      fontWeight: 800,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {n}
  </div>
);

export const BigIco: React.FC<{k: IcoKind; s?: number; bg?: string}> = ({k, s = 70, bg = '#EAF2FC'}) => (
  <div style={{width: s, height: s, borderRadius: 18, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Ico k={k} s={s * 0.66} />
  </div>
);

/* ------------------------------------------------- desenho: cabo USB A–B */
export const CableAB: React.FC<{w?: number}> = ({w = 420}) => (
  <svg width={w} height={w * 0.36} viewBox="0 0 420 150">
    {/* A */}
    <rect x="8" y="52" width="70" height="46" rx="6" fill="#4A5A70" />
    <rect x="78" y="58" width="56" height="34" fill="#C7CED6" stroke="#4A5A70" strokeWidth="3" />
    <rect x="88" y="66" width="36" height="8" fill="#4A5A70" />
    <path d="M8 75 C -30 75, 40 140, 210 130 C 330 122, 330 30, 300 75" fill="none" stroke="#4A5A70" strokeWidth="9" transform="translate(-4,0)" />
    {/* B */}
    <rect x="296" y="48" width="64" height="54" rx="6" fill="#4A5A70" />
    <path d="M360 52 H404 V98 H360 Z" fill="#C7CED6" stroke="#4A5A70" strokeWidth="3" />
    <path d="M370 64 H394 V86 H370 Z" fill="#4A5A70" />
    <text x="105" y="40" fontSize="26" fontWeight="800" textAnchor="middle" fill="#0F172A">A</text>
    <text x="382" y="36" fontSize="26" fontWeight="800" textAnchor="middle" fill="#0F172A">B</text>
    <text x="382" y="128" fontSize="17" fontWeight="700" textAnchor="middle" fill="#526174">quadrado</text>
  </svg>
);

/* ------------------------------------- desenho: PC com duas portas USB e fila */
export const PortSwap: React.FC<{w: number; moveAt: T; brokenAt: T; fixAt?: T}> = ({w, moveAt, brokenAt, fixAt}) => {
  const {since, on} = useT();
  const m = Math.max(0, Math.min(1, since(moveAt) / 0.9));
  const broken = on(brokenAt) && !(fixAt !== undefined && on(fixAt));
  const fixed = fixAt !== undefined && on(fixAt);
  const plugY = 150 + m * 120;
  return (
    <svg width={w} height={w * 0.62} viewBox="0 0 800 500">
      {/* gabinete */}
      <rect x="40" y="40" width="250" height="420" rx="18" fill="#E2E8F0" stroke="#475569" strokeWidth="5" />
      <text x="165" y="92" fontSize="30" fontWeight="800" textAnchor="middle" fill="#0F172A">Computador</text>
      <rect x="200" y="135" width="60" height="30" rx="4" fill="#1E293B" />
      <rect x="200" y="255" width="60" height="30" rx="4" fill="#1E293B" />
      <text x="110" y="158" fontSize="26" fontWeight="800" fill="#0F172A">Porta 1</text>
      <text x="110" y="278" fontSize="26" fontWeight="800" fill="#0F172A">Porta 2</text>
      <text x="110" y="190" fontSize="24" fontWeight="700" fill={broken ? '#C2410C' : '#0B74DE'}>USB001</text>
      <text x="110" y="310" fontSize="24" fontWeight="700" fill={m > 0.5 ? '#0F7B4C' : '#94A3B8'}>{m > 0.5 ? 'USB002 (nova)' : ''}</text>
      {/* cabo */}
      <path d={`M262 ${plugY} C 420 ${plugY}, 420 380, 560 380`} fill="none" stroke="#334155" strokeWidth="12" />
      <rect x="246" y={plugY - 14} width="34" height="28" rx="4" fill="#475569" />
      {/* impressora */}
      <rect x="560" y="330" width="200" height="110" rx="16" fill="#334155" />
      <rect x="600" y="300" width="120" height="40" fill="#fff" stroke="#334155" strokeWidth="4" />
      <text x="660" y="475" fontSize="26" fontWeight="800" textAnchor="middle" fill="#0F172A">Impressora</text>
      {/* fila */}
      <rect x="470" y="60" width="300" height="120" rx="18" fill="#fff" stroke={broken ? '#C2410C' : fixed ? '#0F7B4C' : '#0B74DE'} strokeWidth="5" />
      <text x="620" y="105" fontSize="26" fontWeight="800" textAnchor="middle" fill="#0F172A">Fila da impressora</text>
      <text x="620" y="150" fontSize="28" fontWeight="800" textAnchor="middle" fill={broken ? '#C2410C' : fixed ? '#0F7B4C' : '#0B74DE'}>
        {fixed ? 'porta: USB002 ✓' : 'porta: USB001'}
      </text>
      {/* seta da fila para a porta */}
      <path d={fixed ? 'M470 140 C 380 200, 330 280, 285 280' : 'M470 120 C 380 120, 330 160, 285 162'} fill="none" stroke={broken ? '#C2410C' : fixed ? '#0F7B4C' : '#0B74DE'} strokeWidth="6" strokeDasharray={broken ? '14 10' : undefined} />
      {broken && (
        <g>
          <circle cx="380" cy="128" r="26" fill="#C2410C" />
          <path d="M368 116 L392 140 M392 116 L368 140" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

/* -------------------------------------------- lista de verificação animada */
export const Checklist: React.FC<{
  x: number;
  y: number;
  w: number;
  items: {text: string; at: T}[];
  size?: number;
  gap?: number;
}> = ({x, y, w, items, size = 40, gap = 16}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>
    {items.map((it, i) => (
      <Pop key={i} at={it.at} from="left">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            background: colors.white,
            borderRadius: 20,
            padding: '14px 20px',
            boxShadow: '0 10px 26px rgba(15,23,42,0.12)',
            border: `3px solid ${colors.line}`,
          }}
        >
          <Badge n={i + 1} size={size * 1.25} />
          <div style={{fontSize: size, fontWeight: 800, color: colors.navy, lineHeight: 1.15}}>{it.text}</div>
          <div style={{marginLeft: 'auto'}}>
            <CheckIcon ok size={size * 1.1} />
          </div>
        </div>
      </Pop>
    ))}
  </div>
);

/** Selo "Ilustração" para deixar claro que as telas são desenhos didáticos. */
export const IlluTag: React.FC<{x: number; y: number; text?: string; size?: number}> = ({x, y, text = 'Tela ilustrativa do Windows', size = 20}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      fontSize: size,
      fontWeight: 700,
      color: colors.muted,
      background: 'rgba(255,255,255,0.85)',
      borderRadius: 10,
      padding: '4px 12px',
      zIndex: 40,
    }}
  >
    {text}
  </div>
);
