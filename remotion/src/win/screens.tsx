import React from 'react';
import type {T} from '../shorts/types';
import {Btn, Check, FONT, Ico, IcoKind, Tabs, W, WinWindow, flashBg, useT, useWindow} from './base';

/* ===================================================== Gerenciador de Dispositivos */
export type DMItem = {cat: string; label: string; icon: IcoKind; at?: T; until?: T; hiAt?: T; dim?: boolean};

const DM_CATS: {name: string; icon: IcoKind; optional?: boolean}[] = [
  {name: 'Adaptadores de rede', icon: 'net'},
  {name: 'Adaptadores de vídeo', icon: 'monitor'},
  {name: 'Controladores de som, vídeo e jogos', icon: 'sound'},
  {name: 'Controladores USB (barramento serial universal)', icon: 'usb'},
  {name: 'Dispositivos de sistema', icon: 'chip'},
  {name: 'Filas de impressão', icon: 'queue'},
  {name: 'Monitores', icon: 'monitor'},
  {name: 'Mouse e outros dispositivos apontadores', icon: 'mouse'},
  {name: 'Outros dispositivos', icon: 'unknown', optional: true},
  {name: 'Portas (COM e LPT)', icon: 'port'},
  {name: 'Processadores', icon: 'chip'},
  {name: 'Teclados', icon: 'keyboard'},
  {name: 'Unidades de disco', icon: 'disk'},
];

export const DM_W = 960;
export const DM_H = 720;
export const DM_ROW = 40;
/** y (coordenadas de projeto) do topo da lista de árvore. */
export const DM_TREE_Y = 50 + 40 + 44 + 8;

export const DeviceManager: React.FC<{
  items?: DMItem[];
  expand?: string[];
  /** menu Exibir aberto entre [openAt, closeAt) e item "Mostrar dispositivos ocultos" destacado a partir de hiAt */
  viewMenu?: {openAt: T; hiAt?: T; closeAt?: T};
  /** categoria destacada (pisca) */
  catHi?: {cat: string; at: T}[];
  w?: number;
  h?: number;
}> = ({items = [], expand = [], viewMenu, catHi = [], w = DM_W, h = DM_H}) => {
  const {on, since} = useT();
  const inWin = useWindow();
  const visible = items.filter((it) => (it.at === undefined || on(it.at)) && !(it.until !== undefined && on(it.until)));
  const rows: React.ReactNode[] = [];
  rows.push(
    <div key="root" style={{display: 'flex', alignItems: 'center', gap: 10, height: DM_ROW, paddingLeft: 10}}>
      <span style={{width: 18, color: W.muted, fontSize: 16}}>⌄</span>
      <Ico k="pc" />
      <span>CAIXA-01</span>
    </div>,
  );
  for (const c of DM_CATS) {
    const its = visible.filter((i) => i.cat === c.name);
    if (c.optional && its.length === 0) continue;
    const open = its.length > 0 || expand.includes(c.name);
    const hi = catHi.find((x) => x.cat === c.name);
    const bg = hi ? flashBg(since(hi.at), 2.2) : undefined;
    rows.push(
      <div key={c.name} style={{display: 'flex', alignItems: 'center', gap: 10, height: DM_ROW, paddingLeft: 40, background: bg}}>
        <span style={{width: 18, color: W.muted, fontSize: 16}}>{open ? '⌄' : '›'}</span>
        <Ico k={c.icon} />
        <span>{c.name}</span>
      </div>,
    );
    if (open)
      for (const it of its) {
        const s = since(it.at ?? -999);
        const fl = it.at !== undefined ? flashBg(s, 2.0) : undefined;
        const sel = it.hiAt !== undefined && on(it.hiAt);
        rows.push(
          <div
            key={c.name + it.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: DM_ROW,
              paddingLeft: 98,
              background: fl ?? (sel ? W.sel : undefined),
              outline: sel ? `2px solid ${W.selBorder}` : undefined,
              opacity: it.dim ? 0.5 : 1,
              fontWeight: fl || sel ? 700 : 400,
            }}
          >
            <Ico k={it.icon} />
            <span style={{whiteSpace: 'nowrap'}}>{it.label}</span>
          </div>,
        );
      }
  }
  const menuOpen = viewMenu ? inWin(viewMenu.openAt, viewMenu.closeAt) : false;
  const menuHi = viewMenu?.hiAt !== undefined && on(viewMenu.hiAt);
  return (
    <WinWindow w={w} h={h} title="Gerenciador de Dispositivos" icon="devmgr" menu={['Arquivo', 'Ação', 'Exibir', 'Ajuda']}>
      <div style={{height: 44, borderBottom: `1px solid ${W.border}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 16px', color: W.muted, fontSize: 20}}>
        <span>←</span>
        <span>→</span>
        <span style={{width: 1, height: 24, background: W.border}} />
        <Ico k="devmgr" s={22} />
        <Ico k="pc" s={22} />
      </div>
      <div style={{paddingTop: 8, fontSize: FONT}}>{rows}</div>
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            left: 196,
            top: -2,
            width: 470,
            background: W.white,
            border: `1px solid ${W.border}`,
            borderRadius: 8,
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
            padding: '6px 0',
            fontSize: 22,
            zIndex: 5,
          }}
        >
          {['✓  Dispositivos por tipo', '    Dispositivos por conexão', '    Dispositivos por contêiner', '    Recursos por tipo', '    Recursos por conexão', '—', '    Mostrar dispositivos ocultos', '—', '    Personalizar...'].map((m, i) =>
            m === '—' ? (
              <div key={i} style={{height: 1, background: W.border, margin: '6px 0'}} />
            ) : (
              <div
                key={i}
                style={{
                  padding: '7px 18px',
                  whiteSpace: 'pre',
                  background: menuHi && m.includes('ocultos') ? W.sel : undefined,
                  fontWeight: menuHi && m.includes('ocultos') ? 700 : 400,
                  outline: menuHi && m.includes('ocultos') ? '4px solid rgba(255,200,0,0.95)' : undefined,
                }}
              >
                {m}
              </div>
            ),
          )}
        </div>
      )}
      {/* aba "Exibir" destacada quando o menu está aberto */}
      {menuOpen && <div style={{position: 'absolute', left: 166, top: -40, width: 82, height: 38, background: 'rgba(204,228,247,0.7)', borderRadius: 4}} />}
    </WinWindow>
  );
};

/** y central (coordenadas de projeto do DeviceManager) da linha `index` da árvore (0 = computador). */
export const dmRowY = (index: number) => DM_TREE_Y + index * DM_ROW + DM_ROW / 2;

/* ============================================ Propriedades do Hub USB raiz */
export const HubPower: React.FC<{uncheckAt?: T; hiAt?: T; okAt?: T; tabAt?: T; w?: number; h?: number}> = ({uncheckAt, hiAt, okAt, tabAt, w = 900, h = 640}) => {
  const {on} = useT();
  const tabOn = tabAt === undefined || on(tabAt);
  const checked = !(uncheckAt !== undefined && on(uncheckAt));
  return (
    <WinWindow w={w} h={h} dialog title="Propriedades de Hub USB Raiz (USB 3.0)" icon="usb">
      <Tabs tabs={['Geral', 'Driver', 'Detalhes', 'Eventos', 'Gerenciamento de Energia']} active={tabOn ? 'Gerenciamento de Energia' : 'Geral'} hi={tabOn && !on(uncheckAt ?? 99999) ? 'Gerenciamento de Energia' : undefined} />
      <div style={{padding: '26px 30px', fontSize: 23}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 30}}>
          <Ico k="usb" s={44} />
          <b>Hub USB Raiz (USB 3.0)</b>
        </div>
        {tabOn && (
          <>
            <div style={{display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 22}}>
              <Check on={checked} hi={hiAt !== undefined && on(hiAt)} />
              <div style={{lineHeight: 1.3}}>Permitir que o computador desligue este dispositivo para economizar energia</div>
            </div>
            <div style={{display: 'flex', alignItems: 'flex-start', gap: 16, opacity: 0.45}}>
              <Check on={false} />
              <div>Permitir que este dispositivo acorde o computador</div>
            </div>
          </>
        )}
      </div>
      <div style={{position: 'absolute', right: 24, bottom: 22, display: 'flex', gap: 14}}>
        <Btn label="OK" primary hi={okAt !== undefined && on(okAt)} />
        <Btn label="Cancelar" />
      </div>
    </WinWindow>
  );
};

/* ===================================== Opções de Energia > Configurações avançadas */
export const PowerAdvanced: React.FC<{expandAt?: T; setAt?: T; w?: number; h?: number}> = ({expandAt, setAt, w = 900, h = 700}) => {
  const {on, since} = useT();
  const exp = expandAt === undefined || on(expandAt);
  const set = setAt !== undefined && on(setAt);
  const Row: React.FC<{d: number; label: string; open?: boolean; leaf?: boolean; hi?: boolean; bg?: string}> = ({d, label, open, leaf, hi, bg}) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 42, paddingLeft: 14 + d * 34, background: bg ?? (hi ? W.sel : undefined), fontWeight: hi ? 700 : 400}}>
      {!leaf && <span style={{width: 22, textAlign: 'center', fontSize: 20, color: W.muted, border: '1px solid #aaa', lineHeight: '20px'}}>{open ? '−' : '+'}</span>}
      <span style={{whiteSpace: 'nowrap'}}>{label}</span>
    </div>
  );
  return (
    <WinWindow w={w} h={h} dialog title="Opções de Energia" icon="power">
      <Tabs tabs={['Configurações avançadas']} active="Configurações avançadas" />
      <div style={{padding: '16px 24px 0', fontSize: 21, color: W.muted, lineHeight: 1.3}}>
        Selecione o plano de energia que você deseja personalizar e escolha as configurações que refletem como você quer que o computador gerencie a energia.
      </div>
      <div style={{margin: '12px 24px', padding: '6px 12px', border: `1px solid ${W.border}`, background: W.white, width: 360, fontSize: 21}}>Equilibrado [Ativo] ▾</div>
      <div style={{margin: '0 24px', height: 360, border: `1px solid ${W.border}`, background: W.white, fontSize: 22, overflow: 'hidden'}}>
        <Row d={0} label="Equilibrado" open />
        <Row d={1} label="Disco rígido" />
        <Row d={1} label="Configurações de plano de fundo da área de trabalho" />
        <Row d={1} label="Suspender" />
        <Row d={1} label="Configurações USB" open={exp} hi={!exp} />
        {exp && <Row d={2} label="Configuração de suspensão seletiva USB" open hi={!set} />}
        {exp && (
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 46, paddingLeft: 14 + 3 * 34, background: flashBg(since(setAt ?? -999), 2)}}>
            <span>Configuração:</span>
            <span
              style={{
                padding: '3px 14px',
                border: `2px solid ${set ? W.green : W.accent}`,
                borderRadius: 4,
                fontWeight: 800,
                color: set ? W.green : W.text,
                background: W.white,
              }}
            >
              {set ? 'Desabilitado' : 'Habilitado'} ▾
            </span>
          </div>
        )}
        <Row d={1} label="Botões de energia e tampa" />
        <Row d={1} label="Vídeo" />
      </div>
      <div style={{position: 'absolute', right: 24, bottom: 20, display: 'flex', gap: 14}}>
        <Btn label="OK" primary />
        <Btn label="Cancelar" />
        <Btn label="Aplicar" hi={set} />
      </div>
    </WinWindow>
  );
};

/* ======================================== Propriedades da impressora (Portas / Geral) */
export const PRINTER_NAME = 'Impressora do caixa';
const PRINTER_NAME_DEFAULT = PRINTER_NAME;
export type PortRow = {port: string; desc: string; printer?: string};
export const PORTS_DEFAULT: PortRow[] = [
  {port: 'LPT1:', desc: 'Porta de impressora'},
  {port: 'COM1:', desc: 'Porta serial'},
  {port: 'FILE:', desc: 'Imprimir em arquivo'},
  {port: 'USB001', desc: 'Porta de impressora virtual para USB', printer: PRINTER_NAME},
  {port: 'USB002', desc: 'Porta de impressora virtual para USB'},
  {port: 'PORTPROMPT:', desc: 'Porta local'},
];

export const PrinterProps: React.FC<{
  /** porta marcada no início e (opcional) a nova porta marcada a partir de switchAt */
  from?: string;
  to?: string;
  switchAt?: T;
  applyAt?: T;
  /** a partir de geralAt mostra a aba Geral com o botão de teste */
  geralAt?: T;
  testAt?: T;
  hiRows?: {port: string; at: T}[];
  ports?: PortRow[];
  /** nome da impressora (padrão: PRINTER_NAME) */
  name?: string;
  w?: number;
  h?: number;
}> = ({from = 'USB001', to, switchAt, applyAt, geralAt, testAt, hiRows = [], ports = PORTS_DEFAULT, name, w = 960, h = 720}) => {
  const PRINTER_NAME = name ?? PRINTER_NAME_DEFAULT;
  const {on, since} = useT();
  const geral = geralAt !== undefined && on(geralAt);
  const cur = to && switchAt !== undefined && on(switchAt) ? to : from;
  return (
    <WinWindow w={w} h={h} dialog title={`Propriedades de ${PRINTER_NAME}`} icon="printer">
      <Tabs tabs={['Geral', 'Compartilhamento', 'Portas', 'Avançado', 'Segurança']} active={geral ? 'Geral' : 'Portas'} hi={!geral && !on(switchAt ?? 99999) ? 'Portas' : undefined} />
      {!geral ? (
        <div style={{padding: '18px 24px', fontSize: 22}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}>
            <Ico k="printer" s={40} />
            <b>{PRINTER_NAME}</b>
          </div>
          <div style={{color: W.muted, marginBottom: 12, fontSize: 21, lineHeight: 1.3}}>
            Imprimir na(s) porta(s) a seguir. Os documentos serão impressos na primeira porta livre marcada.
          </div>
          <div style={{border: `1px solid ${W.border}`, background: W.white}}>
            <div style={{display: 'flex', fontWeight: 700, background: '#F7F7F7', borderBottom: `1px solid ${W.border}`, height: 40, alignItems: 'center', fontSize: 21}}>
              <div style={{width: 210, paddingLeft: 52}}>Porta</div>
              <div style={{flex: 1}}>Descrição</div>
              <div style={{width: 250}}>Impressora</div>
            </div>
            {ports.map((p) => {
              const marked = p.port === cur;
              const hr = hiRows.find((x) => x.port === p.port);
              const bg = hr ? flashBg(since(hr.at), 2.2) : undefined;
              const printer = marked ? PRINTER_NAME : p.port === from && to && cur === to ? '' : p.printer && p.port === cur ? p.printer : '';
              return (
                <div
                  key={p.port}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    height: 46,
                    background: bg ?? (marked ? W.sel : undefined),
                    fontWeight: marked ? 700 : 400,
                    borderBottom: '1px solid #EEE',
                  }}
                >
                  <div style={{width: 52, display: 'flex', justifyContent: 'center'}}>
                    <Check on={marked} size={24} />
                  </div>
                  <div style={{width: 158, whiteSpace: 'nowrap'}}>{p.port}</div>
                  <div style={{flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{p.desc}</div>
                  <div style={{width: 250, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{printer}</div>
                </div>
              );
            })}
          </div>
          <div style={{display: 'flex', gap: 12, marginTop: 14}}>
            <Btn label="Adicionar Porta..." w={200} />
            <Btn label="Excluir Porta" w={170} />
            <Btn label="Configurar Porta..." w={210} />
          </div>
        </div>
      ) : (
        <div style={{padding: '24px 28px', fontSize: 22}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22}}>
            <Ico k="printer" s={56} />
            <div style={{border: `1px solid ${W.border}`, background: W.white, padding: '6px 12px', flex: 1}}>{PRINTER_NAME}</div>
          </div>
          {[
            ['Local:', ''],
            ['Comentário:', ''],
            ['Modelo:', 'driver oficial do fabricante'],
          ].map(([a, b]) => (
            <div key={a} style={{display: 'flex', gap: 16, marginBottom: 16}}>
              <div style={{width: 150, color: W.muted}}>{a}</div>
              <div>{b}</div>
            </div>
          ))}
          <div style={{marginTop: 30, padding: 16, border: `1px solid ${W.border}`, borderRadius: 6, color: W.muted}}>Recursos · Papel disponível · Velocidade</div>
          <div style={{position: 'absolute', right: 28, bottom: 90, display: 'flex', gap: 14}}>
            <Btn label="Preferências..." w={180} />
            <Btn label="Imprimir Página de Teste" w={300} hi={testAt !== undefined && on(testAt)} />
          </div>
        </div>
      )}
      <div style={{position: 'absolute', right: 24, bottom: 20, display: 'flex', gap: 14}}>
        <Btn label="OK" primary />
        <Btn label="Cancelar" />
        <Btn label="Aplicar" hi={applyAt !== undefined && on(applyAt) && !geral} />
      </div>
    </WinWindow>
  );
};

/* =================================================================== Serviços */
const SVC_ROWS = [
  {n: 'Serviço de Perfil de Usuário', d: 'Este serviço é responsável por...', s: 'Executando', ty: 'Automático'},
  {n: 'Serviço de Relatórios de Erros do Windows', d: 'Permite que erros sejam...', s: '', ty: 'Manual'},
  {n: 'Sistema de Eventos COM+', d: 'Oferece suporte ao Serviço...', s: 'Executando', ty: 'Automático'},
  {n: 'Spooler de Impressão', d: 'Este serviço coloca os trabalhos de impressão em spool...', s: 'Executando', ty: 'Automático', spool: true},
  {n: 'Temas', d: 'Fornece gerenciamento de temas...', s: 'Executando', ty: 'Automático'},
  {n: 'Windows Update', d: 'Permite a detecção, download...', s: '', ty: 'Manual'},
];

export const Services: React.FC<{
  selAt?: T;
  menuAt?: T;
  restartAt?: T;
  /** destaca a coluna Tipo de inicialização */
  typeHiAt?: T;
  stoppedFrom?: T;
  stoppedTo?: T;
  w?: number;
  h?: number;
}> = ({selAt, menuAt, restartAt, typeHiAt, stoppedFrom, stoppedTo, w = 1000, h = 640}) => {
  const {on, since} = useT();
  const inWin = useWindow();
  const sel = selAt !== undefined && on(selAt);
  const menu = menuAt !== undefined && on(menuAt) && !(restartAt !== undefined && since(restartAt) > 0.45);
  const rs = restartAt !== undefined ? since(restartAt) : -1;
  const restarting = rs > 0.45 && rs < 2.2;
  const stopped = stoppedFrom !== undefined && inWin(stoppedFrom, stoppedTo);
  return (
    <WinWindow w={w} h={h} title="Serviços" icon="service" menu={['Arquivo', 'Ação', 'Exibir', 'Ajuda']}>
      <div style={{display: 'flex', height: '100%'}}>
        <div style={{width: 210, borderRight: `1px solid ${W.border}`, padding: '14px 12px', fontSize: 20, display: 'flex', gap: 8, alignItems: 'flex-start'}}>
          <Ico k="service" s={22} /> Serviços (Local)
        </div>
        <div style={{flex: 1, fontSize: 21}}>
          <div style={{display: 'flex', height: 40, alignItems: 'center', background: '#F7F7F7', borderBottom: `1px solid ${W.border}`, fontWeight: 700}}>
            <div style={{width: 380, paddingLeft: 12}}>Nome</div>
            <div style={{width: 130}}>Status</div>
            <div style={{flex: 1, background: typeHiAt !== undefined && on(typeHiAt) ? 'rgba(255,214,70,0.8)' : undefined, height: '100%', display: 'flex', alignItems: 'center', paddingLeft: 6}}>Tipo de Inicialização</div>
          </div>
          {SVC_ROWS.map((r) => {
            const isSel = r.spool && sel;
            const status = r.spool ? (restarting ? 'Reiniciando…' : stopped ? '' : r.s) : r.s;
            return (
              <div key={r.n} style={{display: 'flex', alignItems: 'center', height: 48, background: isSel ? W.sel : undefined, fontWeight: isSel ? 700 : 400, borderBottom: '1px solid #F0F0F0'}}>
                <div style={{width: 380, paddingLeft: 12, display: 'flex', gap: 10, alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden'}}>
                  <Ico k="service" s={22} />
                  {r.n}
                </div>
                <div style={{width: 130, color: r.spool && restarting ? W.accent : undefined}}>{status}</div>
                <div style={{flex: 1, paddingLeft: 6, background: r.spool && typeHiAt !== undefined && on(typeHiAt) ? flashBg(since(typeHiAt), 99) : undefined}}>{r.ty}</div>
              </div>
            );
          })}
        </div>
      </div>
      {menu && (
        <div
          style={{
            position: 'absolute',
            left: 470,
            top: 40 + 3 * 48 + 36,
            width: 290,
            background: W.white,
            border: `1px solid ${W.border}`,
            borderRadius: 8,
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
            padding: '6px 0',
            fontSize: 21,
            zIndex: 5,
          }}
        >
          {['Iniciar', 'Parar', 'Pausar', 'Continuar', 'Reiniciar', '—', 'Todas as Tarefas  ›', '—', 'Atualizar', '—', 'Propriedades', '—', 'Ajuda'].map((m, i) =>
            m === '—' ? (
              <div key={i} style={{height: 1, background: W.border, margin: '4px 0'}} />
            ) : (
              <div
                key={i}
                style={{
                  padding: '6px 20px',
                  color: ['Iniciar', 'Pausar', 'Continuar'].includes(m) ? '#A0A0A0' : W.text,
                  background: m === 'Reiniciar' && restartAt !== undefined && since(restartAt) > -1.2 ? W.sel : undefined,
                  fontWeight: m === 'Reiniciar' && restartAt !== undefined && since(restartAt) > -1.2 ? 800 : 400,
                  outline: m === 'Reiniciar' && restartAt !== undefined && since(restartAt) > -1.2 ? '4px solid rgba(255,200,0,0.95)' : undefined,
                }}
              >
                {m}
              </div>
            ),
          )}
        </div>
      )}
    </WinWindow>
  );
};

/* ======================================================== pasta spool\PRINTERS */
export const SpoolFolder: React.FC<{deleteAt?: T; w?: number; h?: number}> = ({deleteAt, w = 960, h = 560}) => {
  const {since} = useT();
  const s = since(deleteAt ?? 99999);
  const files = ['00017.SHD', '00017.SPL', '00018.SHD', '00018.SPL'];
  return (
    <WinWindow w={w} h={h} title="PRINTERS" icon="folder">
      <div style={{padding: '12px 16px', borderBottom: `1px solid ${W.border}`, fontSize: 21, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap'}}>
        <span style={{color: W.muted}}>←  →  ↑</span>
        <div style={{marginLeft: 10, flex: 1, border: `1px solid ${W.border}`, borderRadius: 6, padding: '6px 12px', background: W.white}}>
          C:\Windows\System32\spool\<b>PRINTERS</b>
        </div>
      </div>
      <div style={{display: 'flex', fontWeight: 700, fontSize: 21, padding: '10px 24px', color: W.muted}}>
        <div style={{width: 360}}>Nome</div>
        <div style={{width: 260}}>Tipo</div>
        <div>Tamanho</div>
      </div>
      {s < 0.6 ? (
        files.map((f, i) => (
          <div key={f} style={{display: 'flex', alignItems: 'center', fontSize: 22, padding: '8px 24px', background: s >= 0 ? W.sel : undefined, opacity: s >= 0 ? 1 - s / 0.6 : 1}}>
            <div style={{width: 360, display: 'flex', gap: 12, alignItems: 'center'}}>
              <Ico k="file" s={24} />
              {f}
            </div>
            <div style={{width: 260}}>{f.endsWith('SPL') ? 'Arquivo SPL' : 'Arquivo SHD'}</div>
            <div>{f.endsWith('SPL') ? `${12 + i * 7} KB` : '2 KB'}</div>
          </div>
        ))
      ) : (
        <div style={{textAlign: 'center', color: W.muted, fontSize: 22, marginTop: 60}}>Esta pasta está vazia.</div>
      )}
    </WinWindow>
  );
};

/* ======================================================= menu do botão Iniciar */
export const WinXMenu: React.FC<{hiAt?: T; w?: number; h?: number}> = ({hiAt, w = 960, h = 720}) => {
  const {on} = useT();
  const items = ['Aplicativos instalados', 'Opções de Energia', 'Visualizador de Eventos', 'Sistema', 'Gerenciador de Dispositivos', 'Conexões de Rede', 'Gerenciamento de Disco', 'Gerenciamento do Computador', 'Terminal', 'Gerenciador de Tarefas', 'Configurações', 'Explorador de Arquivos', 'Pesquisar', 'Executar'];
  return (
    <div style={{position: 'absolute', inset: 0, width: w, height: h, background: 'linear-gradient(135deg,#9CC3E8,#3D7CC9 60%,#2B5FA6)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 56, background: 'rgba(243,243,243,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
        <svg width="34" height="34" viewBox="0 0 24 24" style={{outline: '4px solid rgba(255,200,0,0.95)', borderRadius: 4}}>
          <rect x="2" y="2" width="9.5" height="9.5" fill="#0078D4" />
          <rect x="12.5" y="2" width="9.5" height="9.5" fill="#0078D4" />
          <rect x="2" y="12.5" width="9.5" height="9.5" fill="#0078D4" />
          <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#0078D4" />
        </svg>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{width: 34, height: 34, borderRadius: 6, background: 'rgba(0,0,0,0.12)'}} />
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: w / 2 - 170 - 150,
          bottom: 66,
          width: 420,
          background: '#F9F9F9',
          border: `1px solid ${W.border}`,
          borderRadius: 10,
          boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
          padding: '6px 0',
          fontSize: 21,
          color: W.text,
        }}
      >
        {items.map((m) => {
          const hi = m === 'Gerenciador de Dispositivos' && hiAt !== undefined && on(hiAt);
          return (
            <div key={m} style={{padding: '6px 22px', background: hi ? W.sel : undefined, fontWeight: hi ? 800 : 400, outline: hi ? '4px solid rgba(255,200,0,0.95)' : undefined}}>
              {m}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: w / 2 + 160, bottom: 140, color: '#fff', fontSize: 30, fontWeight: 800, textShadow: '0 2px 8px rgba(0,0,0,0.4)', width: 300, lineHeight: 1.2}}>
        Botão direito
        <br />
        no Iniciar
        <div style={{fontSize: 22, fontWeight: 600, marginTop: 8}}>(ou Windows + X)</div>
      </div>
    </div>
  );
};

/* ================================================= Configurações > Impressoras */
export const SettingsPrinters: React.FC<{
  view?: 'list' | 'printer';
  printerAt?: T;
  removeHiAt?: T;
  propsHiAt?: T;
  serverHiAt?: T;
  extraOld?: boolean;
  /** nome da impressora (padrão: PRINTER_NAME) */
  name?: string;
  /** destaque em "Imprimir uma página de teste" */
  testHiAt?: T;
  w?: number;
  h?: number;
}> = ({printerAt, removeHiAt, propsHiAt, serverHiAt, extraOld, name = PRINTER_NAME, testHiAt, w = 1000, h = 700}) => {
  const {on} = useT();
  const PRINTER_NAME_ = name;
  const printer = printerAt !== undefined && on(printerAt);
  const nav = ['Início', 'Sistema', 'Bluetooth e dispositivos', 'Rede e Internet', 'Personalização', 'Aplicativos', 'Contas', 'Hora e idioma', 'Windows Update'];
  const Card: React.FC<{label: string; sub?: string; hi?: boolean; icon?: IcoKind; right?: string}> = ({label, sub, hi, icon, right}) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        background: W.white,
        border: `1px solid ${hi ? W.accent : '#E5E5E5'}`,
        borderRadius: 8,
        padding: '13px 18px',
        marginBottom: 6,
        boxShadow: hi ? '0 0 0 4px rgba(255,200,0,0.95)' : undefined,
        fontWeight: hi ? 700 : 400,
      }}
    >
      {icon && <Ico k={icon} s={30} />}
      <div style={{flex: 1}}>
        <div>{label}</div>
        {sub && <div style={{fontSize: 18, color: W.muted}}>{sub}</div>}
      </div>
      {right && <div style={{color: W.muted, fontSize: 20}}>{right}</div>}
    </div>
  );
  return (
    <WinWindow w={w} h={h} title="Configurações" icon="gear">
      <div style={{display: 'flex', height: '100%', background: W.bg}}>
        <div style={{width: 280, padding: '16px 10px', fontSize: 20}}>
          {nav.map((n) => (
            <div key={n} style={{padding: '9px 14px', borderRadius: 6, background: n === 'Bluetooth e dispositivos' ? '#E6E6E6' : undefined, fontWeight: n === 'Bluetooth e dispositivos' ? 700 : 400, borderLeft: n === 'Bluetooth e dispositivos' ? `4px solid ${W.accent}` : '4px solid transparent'}}>
              {n}
            </div>
          ))}
        </div>
        <div style={{flex: 1, padding: '18px 26px', fontSize: 22}}>
          <div style={{fontSize: 30, fontWeight: 700, marginBottom: 18, whiteSpace: 'nowrap'}}>
            <span style={{color: W.muted, fontWeight: 400}}>Bluetooth e dispositivos › </span>
            {printer ? (
              <>
                <span style={{color: W.muted, fontWeight: 400}}>Impressoras e scanners › </span>
                <span style={{fontSize: 26}}>{PRINTER_NAME_}</span>
              </>
            ) : (
              'Impressoras e scanners'
            )}
          </div>
          {!printer ? (
            <>
              <Card label={PRINTER_NAME_} icon="printer" right="›" hi={removeHiAt !== undefined && on(removeHiAt) && false} />
              {extraOld && <Card label={`${PRINTER_NAME_} (Cópia 1)`} sub="Offline" icon="printer" right="Remover" hi={removeHiAt !== undefined && on(removeHiAt)} />}
              <Card label="Microsoft Print to PDF" icon="printer" right="›" />
              <div style={{fontSize: 22, fontWeight: 700, margin: '20px 0 10px'}}>Configurações relacionadas</div>
              <Card label="Propriedades do servidor de impressão" right="↗" hi={serverHiAt !== undefined && on(serverHiAt)} />
            </>
          ) : (
            <>
              <div style={{fontSize: 22, fontWeight: 700, margin: '4px 0 10px'}}>Configurações da impressora</div>
              <Card label="Imprimir uma página de teste" hi={testHiAt !== undefined && on(testHiAt)} />
              <Card label="Executar a solução de problemas" />
              <Card label="Propriedades da impressora" right="↗" hi={propsHiAt !== undefined && on(propsHiAt)} />
              <Card label="Preferências de impressão" right="↗" />
              <Card label="Propriedades de hardware" right="↗" />
            </>
          )}
        </div>
      </div>
    </WinWindow>
  );
};

/* ===================================== Propriedades do servidor de impressão > Drivers */
export const ServerDrivers: React.FC<{removeAt?: T; w?: number; h?: number}> = ({removeAt, w = 900, h = 600}) => {
  const {on, since} = useT();
  const gone = removeAt !== undefined && since(removeAt) > 0.8;
  const rows = [
    {n: 'Driver antigo da térmica', p: 'x64', ty: 'Tipo 3 - Modo de Usuário', old: true},
    {n: 'Microsoft Print To PDF', p: 'x64', ty: 'Tipo 4 - Modo de Usuário'},
    {n: 'Microsoft enhanced Point and Print', p: 'x64', ty: 'Tipo 3 - Modo de Usuário'},
  ];
  return (
    <WinWindow w={w} h={h} dialog title="Propriedades do Servidor de Impressão" icon="printer">
      <Tabs tabs={['Formulários', 'Portas', 'Drivers', 'Segurança', 'Avançado']} active="Drivers" hi="Drivers" />
      <div style={{padding: '18px 24px', fontSize: 21}}>
        <div style={{color: W.muted, marginBottom: 10}}>Drivers de impressora instalados:</div>
        <div style={{border: `1px solid ${W.border}`, background: W.white}}>
          <div style={{display: 'flex', fontWeight: 700, background: '#F7F7F7', height: 40, alignItems: 'center', borderBottom: `1px solid ${W.border}`}}>
            <div style={{width: 400, paddingLeft: 12}}>Nome</div>
            <div style={{width: 110}}>Proc.</div>
            <div>Tipo</div>
          </div>
          {rows
            .filter((r) => !(r.old && gone))
            .map((r) => (
              <div key={r.n} style={{display: 'flex', alignItems: 'center', height: 46, background: r.old && removeAt !== undefined && on(removeAt) ? W.sel : r.old ? flashBg(since(0.3), 99) : undefined, fontWeight: r.old ? 700 : 400}}>
                <div style={{width: 400, paddingLeft: 12, whiteSpace: 'nowrap'}}>{r.n}</div>
                <div style={{width: 110}}>{r.p}</div>
                <div style={{whiteSpace: 'nowrap'}}>{r.ty}</div>
              </div>
            ))}
        </div>
        <div style={{display: 'flex', gap: 12, marginTop: 16}}>
          <Btn label="Adicionar..." />
          <Btn label="Remover..." hi={removeAt !== undefined && on(removeAt) && !gone} />
          <Btn label="Propriedades" />
        </div>
      </div>
      <div style={{position: 'absolute', right: 24, bottom: 20, display: 'flex', gap: 14}}>
        <Btn label="Fechar" primary />
      </div>
    </WinWindow>
  );
};

/* ============================================ configuração do sistema de vendas */
export const PdvConfig: React.FC<{fixAt?: T; w?: number; h?: number}> = ({fixAt, w = 820, h = 460}) => {
  const {on, since} = useT();
  const fixed = fixAt !== undefined && on(fixAt);
  return (
    <WinWindow w={w} h={h} dialog title="Sistema de vendas — Configurar impressora (exemplo)" icon="gear">
      <div style={{padding: '28px 32px', fontSize: 23}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22}}>
          <div style={{width: 230, color: W.muted}}>Modo de impressão:</div>
          <div style={{padding: '6px 14px', border: `1px solid ${W.border}`, background: W.white, width: 360}}>Porta serial (COM) ▾</div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22, background: flashBg(since(fixAt ?? -99), 2.2), padding: '6px 0'}}>
          <div style={{width: 230, color: W.muted}}>Porta:</div>
          <div style={{padding: '6px 14px', border: `2px solid ${fixed ? W.green : W.red}`, background: W.white, width: 160, fontWeight: 800, color: fixed ? W.green : W.red}}>
            {fixed ? 'COM3' : 'COM7'} ▾
          </div>
          <div style={{fontWeight: 800, color: fixed ? W.green : W.red, fontSize: 22}}>{fixed ? '✓ igual ao Gerenciador' : '✗ não existe'}</div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 230, color: W.muted}}>Velocidade:</div>
          <div style={{padding: '6px 14px', border: `1px solid ${W.border}`, background: W.white, width: 160}}>9600 ▾</div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 24, bottom: 20, display: 'flex', gap: 14}}>
        <Btn label="Salvar" primary hi={fixed} />
        <Btn label="Testar impressão" w={220} />
      </div>
    </WinWindow>
  );
};
