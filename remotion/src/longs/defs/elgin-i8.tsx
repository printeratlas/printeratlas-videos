import React from 'react';
import {Img, staticFile} from 'remotion';
import {colors} from '../../theme';
import type {ShortDef} from '../../shorts/def';
import {RW} from '../../shorts/types';
import type {T} from '../../shorts/types';
import {CheckIcon, Pop, VScreen} from '../../shorts/vui';
import {Ico, Scaled, useT, W, WinWindow} from '../../win/base';
import {PdvConfig, PrinterProps, SettingsPrinters} from '../../win/screens';
import {Badge, BigIco, CableAB, IlluTag, InfoCard} from '../../win/diagrams';
import {RealShot, shotH} from '../../win/shots';
import {HBg, HScene, HTop, LEFT_W, LEFT_X, RIGHT_W, RIGHT_X} from '../hui';

/**
 * Vídeo longo "Elgin i8: instalar o driver no Windows" (16:9), padrão USB v2.
 * Telas do instalador = capturas REAIS do driver oficial (Elgin_i8_Windows_Driver_v7.1.7.zip → i8_Windows Driver_V7.17.exe).
 * Telas do Windows = ilustrações (selo "Tela ilustrativa do Windows").
 * Tempos: RW(trecho, palavra, n, ajuste) = início da n-ésima palavra na legenda daquele trecho.
 */
const TOTAL = 9;
const SY = 236;
const SH = 630;
const WIZ_W = 1000;
const WIZ_H = 641;
const CFG_W = 669;
const CFG_H = 539;
type Box = [number, number, number, number];
const CFG: Record<string, Box> = {
  win10: [350, 182, 495, 209],
  usb: [262, 252, 340, 279],
  i8: [100, 352, 222, 379],
  def: [60, 418, 270, 444],
  check: [42, 456, 221, 495],
  install: [276, 456, 425, 495],
};
const WIZ: Record<string, Box> = {
  accept: [83, 477, 336, 503],
  next: [656, 578, 806, 620],
  dest: [84, 237, 746, 268],
  shortcut: [81, 240, 355, 264],
  launch: [350, 226, 694, 249],
};

const Steps: React.FC<{items: {at: T; text: string; sub?: string; ok?: boolean; bad?: boolean}[]; top?: number; size?: number; gap?: number; width?: number}> = ({items, top = SY + 6, size = 34, gap = 16, width = LEFT_W}) => (
  <div style={{position: 'absolute', left: LEFT_X, top, width, display: 'flex', flexDirection: 'column', gap}}>
    {items.map((it, i) => {
      const c = it.ok ? colors.green : it.bad ? '#C2410C' : colors.blue;
      return (
        <Pop key={i} at={it.at} from="left">
          <div style={{display: 'flex', gap: 18, alignItems: 'center', background: colors.white, borderRadius: 20, padding: '14px 18px', border: `3px solid ${it.ok || it.bad ? c : colors.line}`, boxShadow: '0 10px 24px rgba(15,23,42,0.10)'}}>
            <Badge n={i + 1} size={size * 1.4} tone={c} />
            <div style={{minWidth: 0}}>
              <div style={{fontSize: size, fontWeight: 800, color: colors.navy, lineHeight: 1.15}}>{it.text}</div>
              {it.sub && <div style={{fontSize: size * 0.7, fontWeight: 600, color: colors.muted, marginTop: 4, lineHeight: 1.2}}>{it.sub}</div>}
            </div>
          </div>
        </Pop>
      );
    })}
  </div>
);

const Note: React.FC<{at: T; text: string; top: number; tone?: 'amber' | 'green' | 'red' | 'blue'; left?: number; width?: number; size?: number}> = ({at, text, top, tone = 'amber', left = LEFT_X, width = LEFT_W, size = 30}) => {
  const c = {amber: ['#FFF4E6', '#B45309'], green: ['#E7F6EE', colors.green], red: ['#FDECEA', '#C2410C'], blue: ['#EAF2FC', colors.blueDark]}[tone];
  return (
    <Pop at={at} from="up" style={{position: 'absolute', left, top, width}}>
      <div style={{background: c[0], border: `4px solid ${c[1]}`, borderRadius: 20, padding: '16px 22px', fontSize: size, fontWeight: 800, color: c[1], lineHeight: 1.2}}>{text}</div>
    </Pop>
  );
};

const RealTag: React.FC<{text?: string}> = ({text = 'Tela real do instalador oficial da Elgin (V7.17)'}) => (
  <div style={{position: 'absolute', left: RIGHT_X, top: SY + SH + 10, width: RIGHT_W, textAlign: 'right', fontSize: 20, fontWeight: 700, color: colors.muted}}>{text}</div>
);

/** Palco da direita para uma captura real (janela do instalador). */
const RightShot: React.FC<{w: number; h: number; cam?: React.ComponentProps<typeof Scaled>['cam']; cursor?: React.ComponentProps<typeof Scaled>['cursor']; children: React.ReactNode}> = ({w, h, cam, cursor, children}) => (
  <>
    <Scaled w={w + 2} h={shotH(h)} x={RIGHT_X} y={SY} width={RIGHT_W} height={SH} cam={cam} cursor={cursor}>
      {children}
    </Scaled>
    <RealTag />
  </>
);

const RightIllu: React.FC<{w: number; h: number; cam?: React.ComponentProps<typeof Scaled>['cam']; children: React.ReactNode}> = ({w, h, cam, children}) => (
  <>
    <Scaled w={w} h={h} x={RIGHT_X} y={SY} width={RIGHT_W} height={SH} cam={cam}>
      {children}
    </Scaled>
    <IlluTag x={RIGHT_X + RIGHT_W - 290} y={SY + SH + 8} />
  </>
);

/* ------------------------------------------------- Explorador (ilustração) */
const ZIP_NAME = 'Elgin_i8_Windows_Driver_v7.1.7.zip';
const EXE_NAME = 'i8_Windows Driver_V7.17.exe';
const Explorer: React.FC<{mode: 'zip' | 'exe'; menuAt?: T; hiAt?: T; doneAt?: T; extractedAt?: T}> = ({mode, menuAt, hiAt, doneAt, extractedAt}) => {
  const {on} = useT();
  const extracted = mode === 'exe' || (extractedAt !== undefined && on(extractedAt));
  const showMenu = menuAt !== undefined && on(menuAt) && !(doneAt !== undefined && on(doneAt));
  const hi = hiAt !== undefined && on(hiAt);
  const rows = extracted
    ? [{name: EXE_NAME, ico: 'file' as const, sub: 'Aplicativo · 3,7 MB', sel: true}]
    : [
        {name: ZIP_NAME, ico: 'folder' as const, sub: 'Pasta compactada · 3,2 MB', sel: true},
        {name: 'Outros downloads…', ico: 'file' as const, sub: '', sel: false},
      ];
  const menu = mode === 'zip' ? ['Abrir', 'Abrir em nova janela', 'Extrair tudo...', 'Compartilhar', 'Copiar como caminho', 'Propriedades'] : ['Abrir', 'Executar como administrador', 'Solucionar problemas de compatibilidade', 'Compartilhar', 'Copiar como caminho', 'Propriedades'];
  const hiItem = mode === 'zip' ? 'Extrair tudo...' : 'Executar como administrador';
  return (
    <WinWindow w={1000} h={640} title={extracted ? 'Downloads › Elgin_i8_Windows_Driver_v7.1.7' : 'Downloads'} icon="folder">
      <div style={{padding: '16px 22px', fontSize: 22}}>
        <div style={{display: 'flex', color: W.muted, fontSize: 19, borderBottom: `1px solid ${W.border}`, paddingBottom: 8}}>
          <div style={{flex: 1}}>Nome</div>
          <div style={{width: 300}}>Tipo</div>
        </div>
        {rows.map((r) => (
          <div key={r.name} style={{display: 'flex', alignItems: 'center', gap: 14, height: 56, background: r.sel ? W.sel : undefined, padding: '0 10px', fontWeight: r.sel ? 700 : 400}}>
            <Ico k={r.ico} s={30} />
            <div style={{flex: 1, whiteSpace: 'nowrap'}}>{r.name}</div>
            <div style={{width: 300, color: W.muted, fontSize: 19}}>{r.sub}</div>
          </div>
        ))}
      </div>
      {showMenu && (
        <div style={{position: 'absolute', left: 300, top: 70, width: 470, background: W.white, border: `1px solid ${W.border}`, borderRadius: 10, boxShadow: '0 12px 32px rgba(0,0,0,0.25)', padding: '8px 0', fontSize: 22}}>
          {menu.map((m) => (
            <div key={m} style={{padding: '12px 22px', background: hi && m === hiItem ? '#FFF1B8' : undefined, fontWeight: hi && m === hiItem ? 800 : 400, outline: hi && m === hiItem ? '4px solid #FFC800' : undefined}}>
              {m}
            </div>
          ))}
        </div>
      )}
    </WinWindow>
  );
};

/* -------------------------------------------------------------- abertura */
const Hook: React.FC = () => (
  <HBg navy>
    <HTop dark />
    <div style={{position: 'absolute', left: 120, top: 240, width: 1100}}>
      <Pop at={RW('abertura', 'Sua')} from="left" style={{fontSize: 120, fontWeight: 900, color: colors.white, lineHeight: 1.0, letterSpacing: -2}}>
        Elgin <span style={{color: colors.yellow}}>i8</span>
      </Pop>
      <Pop at={RW('abertura', 'não')} from="left" style={{fontSize: 108, fontWeight: 900, color: colors.yellow, lineHeight: 1.05, letterSpacing: -2}}>
        não imprime
      </Pop>
      <Pop at={RW('abertura', 'Windows?')} from="left" style={{fontSize: 108, fontWeight: 900, color: colors.white, lineHeight: 1.05, letterSpacing: -2}}>
        no Windows?
      </Pop>
      <Pop at={RW('abertura', 'instalar')} from="up" style={{marginTop: 40, fontSize: 42, fontWeight: 700, color: 'rgba(255,255,255,0.88)'}}>
        Driver oficial, porta USB e página de teste.
      </Pop>
      <div style={{display: 'flex', gap: 16, marginTop: 34}}>
        {['Driver v7.1.7', 'Windows 11 e 10', 'Telas reais do instalador'].map((c, i) => (
          <Pop key={c} at={RW('abertura', 'teste.', 1, 0.1 + i * 0.25)} from="scale">
            <div style={{background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.35)', color: colors.white, fontSize: 30, fontWeight: 700, padding: '10px 24px', borderRadius: 40}}>{c}</div>
          </Pop>
        ))}
      </div>
    </div>
    <Pop at={0.4} from="right" style={{position: 'absolute', right: 120, top: 270}}>
      <div style={{width: 520, height: 520, borderRadius: 40, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        <Img src={staticFile('images/printer-termica-ilustracao-crop.png')} style={{width: 420}} />
        <div style={{position: 'absolute', right: 30, top: 30, width: 110, height: 110, borderRadius: 55, background: '#C2410C', color: '#fff', fontSize: 70, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
        <div style={{position: 'absolute', bottom: -44, left: 0, right: 0, textAlign: 'center', fontSize: 20, color: 'rgba(255,255,255,0.6)'}}>Ilustração de impressora térmica (não é a Elgin i8)</div>
      </div>
    </Pop>
  </HBg>
);

const AGENDA = ['Modelo certo', 'Baixar o driver', 'Extrair o ZIP', 'Assistente', 'Configuração', 'Porta USB e instalar', 'Página de teste', 'Autoteste e papel', 'Problemas comuns'];
const Agenda: React.FC = () => (
  <HBg>
    <HTop />
    <div style={{position: 'absolute', left: LEFT_X, top: 130, fontSize: 56, fontWeight: 800, color: colors.navy}}>O que você vai ver</div>
    <div style={{position: 'absolute', left: LEFT_X, top: 240, width: 1740, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22}}>
      {AGENDA.map((t, i) => (
        <Pop key={t} at={i * 0.32 + 0.1} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 18, background: colors.white, borderRadius: 22, padding: '20px 22px', border: `3px solid ${colors.line}`, boxShadow: '0 10px 24px rgba(15,23,42,0.10)'}}>
            <Badge n={i + 1} size={58} tone={i >= 7 ? '#B45309' : colors.blue} />
            <div style={{fontSize: 34, fontWeight: 800, color: colors.navy}}>{t}</div>
          </div>
        </Pop>
      ))}
    </div>
  </HBg>
);

/* --------------------------------------------------------------- 1 modelo */
const Modelo1: React.FC = () => (
  <HScene n={1} total={TOTAL} title="Confira o modelo: é mesmo a i8?">
    <Steps
      items={[
        {at: RW('modelo', 'etiqueta'), text: 'Veja o modelo na etiqueta'},
        {at: RW('modelo', 'i9'), text: 'i9 e i7 Plus usam outros pacotes', bad: true},
        {at: RW('modelo', 'misturar'), text: 'Driver de outro modelo = não imprime', bad: true},
      ]}
    />
    <InfoCard at={RW('modelo', 'i8', 1)} x={RIGHT_X + 40} y={SY + 10} w={950} tone="green" icon={<CheckIcon ok size={80} />} kicker="ELGIN i8" title="Elgin_i8_Windows_Driver_v7.1.7" text="Pacote próprio da i8 (Windows 10 e 11)" size={38} />
    <InfoCard at={RW('modelo', 'i9', 1, 0.2)} x={RIGHT_X + 40} y={SY + 230} w={950} tone="red" icon={<CheckIcon ok={false} size={80} />} kicker="ELGIN i9" title="Driver da i9 (v1.8.0)" text="Outro modelo: não use na i8" size={38} />
    <InfoCard at={RW('modelo', 'Plus')} x={RIGHT_X + 40} y={SY + 450} w={950} tone="red" icon={<CheckIcon ok={false} size={80} />} kicker="ELGIN i7 PLUS" title="Driver da i7 Plus" text="Outro modelo: não use na i8" size={38} />
  </HScene>
);

const Modelo2: React.FC = () => (
  <HScene n={1} total={TOTAL} title="A i8 tem três conexões">
    {[
      {k: 'usb' as const, t: 'USB', s: 'Este vídeo', w: 'USB,', ok: true},
      {k: 'net' as const, t: 'Rede (Ethernet)', s: 'IP fixo · porta 9100', w: 'rede,'},
      {k: 'port' as const, t: 'Serial (RS-232)', s: 'Porta COM', w: 'serial.'},
    ].map((c, i) => (
      <InfoCard key={c.t} at={RW('modelo', c.w)} x={LEFT_X + i * 590} y={SY + 40} w={560} h={330} tone={c.ok ? 'green' : 'blue'} icon={<BigIco k={c.k} s={100} bg={c.ok ? '#E7F6EE' : '#EAF2FC'} />} kicker={c.ok ? 'NESTE VÍDEO' : 'NA PÁGINA DA i8'} title={c.t} text={c.s} size={44} />
    ))}
    <Note at={RW('modelo', 'Aqui')} top={SY + 430} left={LEFT_X} width={1740} tone="green" size={36} text="Aqui: instalação pelo USB, o jeito mais comum no caixa." />
  </HScene>
);

/* --------------------------------------------------------------- 2 baixar */
const Baixar: React.FC = () => (
  <HScene n={2} total={TOTAL} title="Baixe o driver oficial da i8">
    <Steps
      items={[
        {at: RW('baixar', 'Entre'), text: 'Página da Elgin i8 no PrinterAtlas', sub: 'link na descrição'},
        {at: RW('baixar', 'Baixar'), text: 'Baixar driver Windows'},
        {at: RW('baixar', 'pacote'), text: 'Pacote oficial Elgin', sub: 'v7.1.7 · ZIP · ~3,3 MB', ok: true},
      ]}
    />
    <VScreen
      src="screens/i8-pa-hero-download.png"
      iw={1440}
      ih={700}
      x={RIGHT_X}
      y={SY}
      w={RIGHT_W}
      h={SH}
      title="printeratlas.com/impressoras-termicas/elgin/i8/"
      cam={[
        {t: 0, cx: 720, cy: 350, z: 1},
        {t: RW('baixar', 'clique', 1, -0.2), cx: 720, cy: 350, z: 1},
        {t: RW('baixar', 'Baixar', 1, 0.2), cx: 300, cy: 420, z: 1.7},
      ]}
      highlights={[{box: [120, 394, 449, 488], t: RW('baixar', 'Baixar')}]}
      clicks={[{t: RW('baixar', 'Windows.', 1, 0.1), x: 284, y: 441}]}
      cursorStart={[1100, 640]}
      cursorFromT={RW('baixar', 'clique')}
      callouts={[{text: 'Driver Windows v7.1.7', from: RW('baixar', 'versão')}]}
    />
  </HScene>
);

/* -------------------------------------------------------------- 3 extrair */
const Extrair1: React.FC = () => (
  <HScene n={3} total={TOTAL} title="Extraia o ZIP primeiro">
    <Steps
      items={[
        {at: RW('extrair', 'Downloads,'), text: 'Pasta Downloads'},
        {at: RW('extrair', 'direito'), text: 'Botão direito no ZIP'},
        {at: RW('extrair', 'Extrair'), text: 'Extrair tudo'},
        {at: RW('extrair', 'Dentro'), text: 'Dentro: um único instalador', sub: EXE_NAME},
        {at: RW('extrair', 'mesma'), text: '7.17 no nome = versão 7.1.7', ok: true},
      ]}
      size={31}
      gap={12}
    />
    <RightIllu w={1000} h={640} cam={[{t: 0, cx: 500, cy: 320, z: 1}]}>
      <Explorer mode="zip" menuAt={RW('extrair', 'direito', 1, 0.2)} hiAt={RW('extrair', 'Extrair')} doneAt={RW('extrair', 'Dentro', 1, -0.2)} extractedAt={RW('extrair', 'Dentro', 1, -0.2)} />
    </RightIllu>
  </HScene>
);

const Extrair2: React.FC = () => (
  <HScene n={3} total={TOTAL} title="Não rode de dentro do ZIP">
    <InfoCard at={RW('extrair', 'Não', 1, 0.1)} x={LEFT_X} y={SY + 20} w={830} h={330} tone="red" icon={<CheckIcon ok={false} size={90} />} kicker="ERRADO" title="Abrir o instalador dentro do ZIP" text="O Windows roda de uma pasta temporária e a instalação pode falhar." size={40} />
    <InfoCard at={RW('extrair', 'extraia')} x={LEFT_X + 910} y={SY + 20} w={830} h={330} tone="green" icon={<CheckIcon ok size={90} />} kicker="CERTO" title="Extrair tudo e abrir da pasta" text="O instalador fica junto, numa pasta normal do computador." size={40} />
  </HScene>
);

/* ----------------------------------------------------------- 4 assistente */
const Assist1: React.FC = () => (
  <HScene n={4} total={TOTAL} title="Execute como administrador">
    <Steps
      items={[
        {at: RW('assistente', 'Agora'), text: 'Botão direito no instalador'},
        {at: RW('assistente', 'Executar'), text: 'Executar como administrador'},
        {at: RW('assistente', 'permissão,'), text: 'Pediu permissão? Sim', ok: true},
        {at: RW('assistente', 'inglês,'), text: 'Assistente em inglês: é simples'},
      ]}
    />
    <RightIllu w={1000} h={640} cam={[{t: 0, cx: 500, cy: 320, z: 1}]}>
      <Explorer mode="exe" menuAt={RW('assistente', 'direito', 1, 0.2)} hiAt={RW('assistente', 'Executar')} />
    </RightIllu>
  </HScene>
);

const Assist2: React.FC = () => (
  <HScene n={4} total={TOTAL} title="O assistente, tela por tela">
    <Steps
      size={29}
      gap={11}
      items={[
        {at: RW('assistente', 'licença,'), text: 'Licença: aceitar › Next'},
        {at: RW('assistente', 'Deixe'), text: 'Pasta: como está › Next'},
        {at: RW('assistente', 'atalho'), text: 'Atalho: opcional › Next'},
        {at: RW('assistente', 'Install.'), text: 'Install'},
        {at: RW('assistente', 'final,'), text: 'Configurador marcado › Finish', ok: true},
      ]}
    />
    <RightShot
      w={WIZ_W}
      h={WIZ_H}
      cam={[
        {t: 0, cx: 500, cy: 360, z: 1},
        {t: RW('assistente', 'caixinha', 1, -0.3), cx: 500, cy: 360, z: 1},
        {t: RW('assistente', 'caixinha', 1, 0.3), cx: 560, cy: 330, z: 1.3},
      ]}
      cursor={[
        {t: RW('assistente', 'licença,'), x: 900, y: 420},
        {t: RW('assistente', 'aceitar'), x: 100, y: 537, click: true},
        {t: RW('assistente', 'Next', 1), x: 731, y: 646, click: true},
        {t: RW('assistente', 'Next', 2), x: 731, y: 646, click: true},
        {t: RW('assistente', 'Next', 3), x: 731, y: 646, click: true},
        {t: RW('assistente', 'Install.'), x: 731, y: 646, click: true},
        {t: RW('assistente', 'Finish.'), x: 731, y: 645, click: true},
      ]}
    >
      <RealShot
        w={WIZ_W}
        h={WIZ_H}
        title="Setup - POS Printer Driver V7.17"
        layers={[
          {src: 'screens/i8-wiz-w01.png'},
          {src: 'screens/i8-wiz-w02.png', at: RW('assistente', 'aceitar', 1, 0.1)},
          {src: 'screens/i8-wiz-w03.png', at: RW('assistente', 'Next', 1, 0.3)},
          {src: 'screens/i8-wiz-w04.png', at: RW('assistente', 'Next', 2, 0.3)},
          {src: 'screens/i8-wiz-w05.png', at: RW('assistente', 'Next', 3, 0.3)},
          {src: 'screens/i8-wiz-w06.png', at: RW('assistente', 'Install.', 1, 0.4)},
        ]}
        boxes={[
          {box: WIZ.accept, at: RW('assistente', 'aceitar', 1, -0.3), until: RW('assistente', 'Next', 1, -0.3)},
          {box: WIZ.next, at: RW('assistente', 'Next', 1, -0.3), until: RW('assistente', 'Next', 1, 0.3)},
          {box: WIZ.dest, at: RW('assistente', 'pasta'), until: RW('assistente', 'Next', 2, -0.3)},
          {box: WIZ.next, at: RW('assistente', 'Next', 2, -0.3), until: RW('assistente', 'Next', 2, 0.3)},
          {box: WIZ.shortcut, at: RW('assistente', 'atalho'), until: RW('assistente', 'Next', 3, -0.3)},
          {box: WIZ.next, at: RW('assistente', 'Next', 3, -0.3), until: RW('assistente', 'Next', 3, 0.3)},
          {box: WIZ.next, at: RW('assistente', 'Install.', 1, -0.3), until: RW('assistente', 'Install.', 1, 0.4)},
          {box: WIZ.launch, at: RW('assistente', 'caixinha'), until: RW('assistente', 'Finish.', 1, -0.2)},
          {box: WIZ.next, at: RW('assistente', 'Finish.', 1, -0.2)},
        ]}
      />
    </RightShot>
  </HScene>
);

/* ---------------------------------------------------------- 5 configuração */
const Config1: React.FC = () => (
  <HScene n={5} total={TOTAL} title="A janela que instala o driver">
    <Steps
      items={[
        {at: RW('config', 'janela'), text: 'Install Configuration', sub: 'abre sozinha depois do Finish'},
        {at: RW('config', 'Windows', 1), text: 'Sistema: Windows 10'},
        {at: RW('config', '11,'), text: 'No Windows 11: deixe o 10', sub: 'a lista vai só até o 10', ok: true},
      ]}
    />
    <RightShot w={CFG_W} h={CFG_H} cam={[{t: 0, cx: 335, cy: 290, z: 1}, {t: RW('config', 'Windows', 1, -0.2), cx: 335, cy: 290, z: 1}, {t: RW('config', 'Windows', 1, 0.4), cx: 420, cy: 240, z: 1.35}]}>
      <RealShot w={CFG_W} h={CFG_H} title="Install Configuration" layers={[{src: 'screens/i8-cfg01.png'}]} boxes={[{box: CFG.win10, at: RW('config', 'Windows', 1)}]} />
    </RightShot>
  </HScene>
);

const Config2: React.FC = () => (
  <HScene n={5} total={TOTAL} title="USB, ELGIN i8 e impressora padrão">
    <Steps
      items={[
        {at: RW('config', 'interface,'), text: 'Interface: USB'},
        {at: RW('config', 'série'), text: 'Série: marque ELGIN i8', sub: 'vem desmarcada!', ok: true},
        {at: RW('config', 'única'), text: 'Única impressora do caixa?', sub: 'marque Set Default Printer'},
      ]}
    />
    <RightShot
      w={CFG_W}
      h={CFG_H}
      cam={[{t: 0, cx: 335, cy: 330, z: 1.1}, {t: RW('config', 'série', 1, -0.2), cx: 335, cy: 330, z: 1.1}, {t: RW('config', 'marque', 1, 0.2), cx: 260, cy: 430, z: 1.35}]}
      cursor={[
        {t: RW('config', 'interface,', 1, -0.3), x: 600, y: 300},
        {t: RW('config', 'marque', 1, 0.2), x: 116, y: 412, click: true},
        {t: RW('config', 'marque', 2, 0.2), x: 74, y: 478, click: true},
      ]}
    >
      <RealShot
        w={CFG_W}
        h={CFG_H}
        title="Install Configuration"
        layers={[{src: 'screens/i8-cfg01.png'}, {src: 'screens/i8-cfg02.png', at: RW('config', 'marque', 1, 0.3)}, {src: 'screens/i8-cfg03.png', at: RW('config', 'marque', 2, 0.3)}]}
        boxes={[
          {box: CFG.usb, at: RW('config', 'interface,'), until: RW('config', 'série')},
          {box: CFG.i8, at: RW('config', 'série'), until: RW('config', 'única')},
          {box: CFG.def, at: RW('config', 'única')},
        ]}
      />
    </RightShot>
  </HScene>
);

/* ------------------------------------------------------------ 6 porta USB */
const Porta1: React.FC = () => (
  <HScene n={6} total={TOTAL} title="Ligue e conecte antes de instalar">
    <Steps
      items={[
        {at: RW('porta', 'ligue'), text: 'i8 ligada na tomada'},
        {at: RW('porta', 'cabo'), text: 'Cabo USB conectado'},
        {at: RW('porta', 'trás'), text: 'Porta de trás do computador'},
        {at: RW('porta', 'notebook,'), text: 'Ou direto no notebook'},
        {at: RW('porta', 'hub'), text: 'Sem hub e sem extensão', bad: true},
      ]}
      size={31}
      gap={12}
    />
    <Pop at={RW('porta', 'cabo', 1, 0.2)} from="up" style={{position: 'absolute', left: RIGHT_X + 60, top: SY + 30, width: 460}}>
      <div style={{background: colors.white, borderRadius: 24, padding: '18px 10px', boxShadow: '0 12px 30px rgba(15,23,42,0.12)', textAlign: 'center'}}>
        <CableAB w={420} />
        <div style={{fontSize: 28, fontWeight: 800, color: colors.navy}}>Cabo USB A para B</div>
      </div>
    </Pop>
    <Pop at={RW('porta', 'hub')} from="up" style={{position: 'absolute', left: RIGHT_X + 560, top: SY + 30, width: 420}}>
      <div style={{background: '#FDECEA', border: '4px solid #C2410C', borderRadius: 24, padding: '30px 24px', textAlign: 'center'}}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <CheckIcon ok={false} size={80} />
        </div>
        <div style={{fontSize: 36, fontWeight: 800, color: '#C2410C', marginTop: 10}}>Hub e extensão</div>
        <div style={{fontSize: 26, fontWeight: 700, color: colors.muted, marginTop: 4}}>na hora de instalar, não</div>
      </div>
    </Pop>
  </HScene>
);

const Porta2: React.FC = () => (
  <HScene n={6} total={TOTAL} title="Confira a porta USB">
    <Steps
      items={[
        {at: RW('porta', 'botão'), text: 'Botão da esquerda', sub: 'Check USB Port'},
        {at: RW('porta', 'aviso'), text: 'Aviso de impressora não encontrada?', sub: 'Have not found a USB printer device!', bad: true},
        {at: RW('porta', 'Confira'), text: 'Ligada? Troque cabo ou porta', sub: 'e confira de novo antes de seguir', ok: true},
      ]}
    />
    <RightShot
      w={CFG_W}
      h={CFG_H}
      cam={[{t: 0, cx: 335, cy: 330, z: 1.1}, {t: RW('porta', 'botão', 1, 0.2), cx: 260, cy: 430, z: 1.25}]}
      cursor={[
        {t: RW('porta', 'Aí', 1, -0.2), x: 560, y: 360},
        {t: RW('porta', 'esquerda,'), x: 132, y: 522, click: true},
        {t: RW('porta', 'aviso', 1, 0.6), x: 334, y: 395, click: true},
      ]}
    >
      <RealShot
        w={CFG_W}
        h={CFG_H}
        title="Install Configuration"
        layers={[{src: 'screens/i8-cfg03.png'}]}
        boxes={[{box: CFG.check, at: RW('porta', 'botão'), until: RW('porta', 'aviso')}]}
        dialogs={[{src: 'screens/i8-msg-usb-nao-encontrada.png', w: 513, h: 142, title: 'POS Printer Driver V7.17', at: RW('porta', 'aviso', 1, -0.1), until: RW('porta', 'Confira', 1, 0.2), x: 78, y: 170, boxes: [{box: [16, 20, 500, 70], at: RW('porta', 'nenhuma'), color: '#C2410C'}]}]}
      />
    </RightShot>
  </HScene>
);

/* ---------------------------------------------------------- 7 instalar */
const Instalar: React.FC = () => (
  <HScene n={6} total={TOTAL} title="Instale e confirme">
    <Steps
      items={[
        {at: RW('instalar', 'botão'), text: 'Botão do meio', sub: 'Install Now'},
        {at: RW('instalar', 'sucesso,'), text: 'Succeed! = driver instalado', ok: true},
        {at: RW('instalar', 'pergunta'), text: 'Configurar agora?', sub: 'pode clicar em No'},
        {at: RW('instalar', 'teste'), text: 'O teste é pelo Windows'},
      ]}
    />
    <RightShot
      w={CFG_W}
      h={CFG_H}
      cam={[{t: 0, cx: 335, cy: 330, z: 1.1}, {t: RW('instalar', 'botão', 1, 0.2), cx: 335, cy: 400, z: 1.2}]}
      cursor={[
        {t: RW('instalar', 'Com', 1, 0), x: 560, y: 360},
        {t: RW('instalar', 'meio,'), x: 350, y: 522, click: true},
        {t: RW('instalar', 'responder', 1, 0.3), x: 402, y: 323, click: true},
      ]}
    >
      <RealShot
        w={CFG_W}
        h={CFG_H}
        title="Install Configuration"
        layers={[{src: 'screens/i8-cfg03.png'}]}
        boxes={[{box: CFG.install, at: RW('instalar', 'botão'), until: RW('instalar', 'sucesso,', 1, -0.6)}]}
        dialogs={[
          {
            src: 'screens/i8-msg-succeed.png',
            w: 513,
            h: 142,
            title: 'POS Printer Driver V7.17',
            at: RW('instalar', 'sucesso,', 1, -0.5),
            x: 78,
            y: 170,
            boxes: [
              {box: [110, 10, 500, 70], at: RW('instalar', 'sucesso,'), until: RW('instalar', 'responder', 1, -0.2), color: colors.green},
              {box: [276, 85, 372, 127], at: RW('instalar', 'responder', 1, -0.2)},
            ],
          },
        ]}
      />
    </RightShot>
  </HScene>
);

/* -------------------------------------------------------- 8 página de teste */
const Teste1: React.FC = () => (
  <HScene n={7} total={TOTAL} title="Imprima a página de teste">
    <Steps
      size={30}
      gap={12}
      items={[
        {at: RW('teste', 'Configurações', 1), text: 'Configurações'},
        {at: RW('teste', 'Bluetooth'), text: 'Bluetooth e dispositivos'},
        {at: RW('teste', 'Impressoras', 1), text: 'Impressoras e scanners'},
        {at: RW('teste', 'nome'), text: 'ELGIN i8'},
        {at: RW('teste', 'Imprimir'), text: 'Imprimir uma página de teste', ok: true},
      ]}
    />
    <RightIllu w={1000} h={700} cam={[{t: 0, cx: 500, cy: 350, z: 1}, {t: RW('teste', 'Imprimir', 1, -0.2), cx: 640, cy: 300, z: 1.2}]}>
      <SettingsPrinters name="ELGIN i8" printerAt={RW('teste', 'Clique', 1, 0.2)} testHiAt={RW('teste', 'Imprimir')} />
    </RightIllu>
  </HScene>
);

const Teste2: React.FC = () => (
  <HScene n={7} total={TOTAL} title="Saiu a página? Está pronto">
    <InfoCard at={RW('teste', 'No')} x={LEFT_X} y={SY + 20} w={1740} tone="blue" icon={<BigIco k="gear" s={90} />} kicker="NO WINDOWS 10" title="Configurações › Dispositivos › Impressoras e scanners" size={40} />
    <InfoCard at={RW('teste', 'saiu,')} x={LEFT_X} y={SY + 230} w={1740} tone="green" icon={<CheckIcon ok size={90} />} kicker="SAIU A PÁGINA DE TESTE" title="Driver pronto" text="Agora escolha a impressora ELGIN i8 no sistema do caixa." size={44} />
  </HScene>
);

/* ------------------------------------------------- 9 autoteste e papel */
const AUTO = [
  {t: 'Desligue a i8', w: 'Desligue'},
  {t: 'Segure o botão AVANÇO', s: 'o botão amarelo', w: 'segure'},
  {t: 'Ligue a impressora', w: 'ligue.'},
  {t: 'Solte em ~2 s', w: 'Solte'},
];
const Auto1: React.FC = () => (
  <HScene n={8} total={TOTAL} title="Não imprimiu? Faça o autoteste">
    <InfoCard at={RW('autoteste', 'descubra')} x={LEFT_X} y={SY + 6} w={1740} tone="amber" icon={<BigIco k="printer" s={80} bg="#FFF4E6" />} kicker="PRIMEIRO" title="O problema está na impressora ou no computador?" size={40} />
    <div style={{position: 'absolute', left: LEFT_X, top: SY + 230, width: 1740, display: 'flex', gap: 18}}>
      {AUTO.map((o, i) => (
        <Pop key={o.t} at={RW('autoteste', o.w)} from="up" style={{flex: 1}}>
          <div style={{background: colors.white, borderRadius: 24, padding: '24px 18px', textAlign: 'center', border: `4px solid ${i === 3 ? colors.green : colors.blue}`, boxShadow: '0 12px 28px rgba(15,23,42,0.12)', height: 270, boxSizing: 'border-box'}}>
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: 14}}>
              <Badge n={i + 1} size={64} tone={i === 3 ? colors.green : colors.blue} />
            </div>
            <div style={{fontSize: 36, fontWeight: 800, color: colors.navy, lineHeight: 1.15}}>{o.t}</div>
            {o.s && <div style={{fontSize: 26, fontWeight: 700, color: '#B45309', marginTop: 8}}>{o.s}</div>}
          </div>
        </Pop>
      ))}
    </div>
  </HScene>
);

const Auto2: React.FC = () => (
  <HScene n={8} total={TOTAL} title="O que o autoteste diz">
    <InfoCard at={RW('autoteste', 'sair,')} x={LEFT_X} y={SY + 20} w={1740} tone="green" icon={<CheckIcon ok size={90} />} kicker="SAIU O AUTOTESTE" title="A impressora está boa" text="O problema está no driver, no cabo, na porta ou no sistema." size={44} />
    <InfoCard at={RW('autoteste', 'IP,')} x={LEFT_X} y={SY + 260} w={1740} tone="blue" icon={<BigIco k="net" s={90} />} kicker="BÔNUS" title="O autoteste mostra o endereço IP" text="É o IP que você usa para ligar a i8 na rede." size={44} />
  </HScene>
);

const Papel: React.FC = () => (
  <HScene n={8} total={TOTAL} title="Saiu em branco? Bobina invertida">
    <Steps
      items={[
        {at: RW('papel', 'branco,'), text: 'Saiu em branco', sub: 'o mais comum: bobina invertida', bad: true},
        {at: RW('papel', 'térmico', 1), text: 'Lado térmico virado para você'},
        {at: RW('papel', '80'), text: 'Bobina de 80 mm'},
        {at: RW('papel', 'risque'), text: 'Risque com a unha', sub: 'o lado que escurece é o que imprime', ok: true},
      ]}
    />
    <Pop at={RW('papel', 'risque', 1, 0.2)} from="right" style={{position: 'absolute', left: RIGHT_X + 60, top: SY + 30, width: 920}}>
      <div style={{display: 'flex', gap: 30}}>
        {[
          {ok: true, t: 'Escureceu', s: 'lado térmico (imprime)', bg: '#F7F7F2', mark: '#3B3B3B'},
          {ok: false, t: 'Não marcou', s: 'lado de trás', bg: '#FFFFFF', mark: 'transparent'},
        ].map((p) => (
          <div key={p.t} style={{flex: 1, background: colors.white, borderRadius: 26, padding: 24, boxShadow: '0 14px 32px rgba(15,23,42,0.14)', border: `4px solid ${p.ok ? colors.green : '#C2410C'}`, textAlign: 'center'}}>
            <div style={{height: 220, background: p.bg, border: '2px dashed #CBD5E1', borderRadius: 12, position: 'relative'}}>
              <div style={{position: 'absolute', left: 60, top: 100, width: 300, height: 10, borderRadius: 5, background: p.mark, transform: 'rotate(-12deg)'}} />
            </div>
            <div style={{display: 'flex', justifyContent: 'center', marginTop: 16}}>
              <CheckIcon ok={p.ok} size={60} />
            </div>
            <div style={{fontSize: 36, fontWeight: 800, color: colors.navy, marginTop: 6}}>{p.t}</div>
            <div style={{fontSize: 26, fontWeight: 700, color: colors.muted}}>{p.s}</div>
          </div>
        ))}
      </div>
      <div style={{fontSize: 20, color: colors.muted, marginTop: 10, textAlign: 'center'}}>Ilustração do teste da unha</div>
    </Pop>
  </HScene>
);

/* -------------------------------------------------------- 10 problemas */
const Prob1: React.FC = () => (
  <HScene n={9} total={TOTAL} title="Problemas comuns">
    <InfoCard at={RW('problemas', 'achar')} x={LEFT_X} y={SY + 10} w={LEFT_W + 60} tone="amber" icon={<BigIco k="usb" s={80} bg="#FFF4E6" />} kicker="WINDOWS NÃO ACHA A i8" title="Troque o cabo e a porta" text="Sempre sem hub." size={38} />
    <Steps
      top={SY + 290}
      size={30}
      gap={12}
      items={[
        {at: RW('problemas', 'imprimia'), text: 'Parou ao trocar o cabo de porta?'},
        {at: RW('problemas', 'Propriedades'), text: 'Propriedades › aba Portas'},
        {at: RW('problemas', 'marque'), text: 'Marque a porta USB nova', sub: 'geralmente a de número maior', ok: true},
      ]}
    />
    <RightIllu w={960} h={720} cam={[{t: 0, cx: 480, cy: 360, z: 1}, {t: RW('problemas', 'Portas,', 1, -0.2), cx: 0, cy: 420, z: 1.3}]}>
      <PrinterProps name="ELGIN i8" from="USB001" to="USB002" hiRows={[{port: 'USB002', at: RW('problemas', 'marque')}]} switchAt={RW('problemas', 'USB002.', 1, -0.2)} applyAt={RW('problemas', 'USB002.', 1, 0.5)} />
    </RightIllu>
    <Note at={RW('problemas', 'vídeo')} top={SY + SH + 4} left={LEFT_X} width={LEFT_W + 60} tone="blue" size={26} text="Vídeo completo sobre isso no canal (link na descrição)." />
  </HScene>
);

const Prob2: React.FC = () => (
  <HScene n={9} total={TOTAL} title="Não misture drivers">
    <InfoCard at={RW('problemas', 'instale')} x={LEFT_X} y={SY + 20} w={1740} tone="red" icon={<CheckIcon ok={false} size={90} />} kicker="NÃO FAÇA" title="Instalar o driver da i9 ou da i7 Plus para tentar resolver" size={42} />
    <InfoCard at={RW('problemas', 'remova')} x={LEFT_X} y={SY + 250} w={1740} tone="green" icon={<CheckIcon ok size={90} />} kicker="SE JÁ INSTALOU" title="Remova a impressora errada" text="Deixe só a ELGIN i8 em Impressoras e scanners." size={42} />
  </HScene>
);

const Sist1: React.FC = () => (
  <HScene n={9} total={TOTAL} title="Teste sai, mas o sistema não imprime?">
    <Steps
      items={[
        {at: RW('sistema', 'sai,'), text: 'Página de teste sai', ok: true},
        {at: RW('sistema', 'caixa'), text: 'Sistema do caixa não imprime', bad: true},
        {at: RW('sistema', 'mandando'), text: 'Ele deve mandar para ELGIN i8', sub: 'não para outra impressora ou porta antiga', ok: true},
      ]}
    />
    <Pop at={RW('sistema', 'mandando', 1, 0.2)} from="right" style={{position: 'absolute', left: RIGHT_X + 40, top: SY + 30, width: 940}}>
      <div style={{background: colors.white, borderRadius: 26, padding: '26px 30px', boxShadow: '0 16px 36px rgba(15,23,42,0.14)'}}>
        <div style={{fontSize: 26, fontWeight: 800, color: colors.muted, marginBottom: 14}}>SISTEMA DE VENDAS (EXEMPLO) › IMPRESSORA</div>
        {[
          {n: 'ELGIN i8', ok: true},
          {n: 'Impressora antiga (USB001)', ok: false},
          {n: 'Microsoft Print to PDF', ok: false},
        ].map((r) => (
          <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 16px', borderRadius: 14, marginBottom: 10, background: r.ok ? '#E7F6EE' : '#F8FAFC', border: `3px solid ${r.ok ? colors.green : colors.line}`}}>
            <Ico k="printer" s={40} />
            <div style={{flex: 1, fontSize: 34, fontWeight: r.ok ? 800 : 600, color: colors.navy}}>{r.n}</div>
            <CheckIcon ok={r.ok} size={48} />
          </div>
        ))}
        <div style={{fontSize: 20, color: colors.muted, marginTop: 6}}>Ilustração: cada sistema tem a sua tela de configuração.</div>
      </div>
    </Pop>
  </HScene>
);

const Sist2: React.FC = () => (
  <HScene n={9} total={TOTAL} title="Rede ou serial? Veja a página da i8">
    <InfoCard at={RW('sistema', 'rede', 1)} x={LEFT_X} y={SY + 20} w={850} h={330} tone="blue" icon={<BigIco k="net" s={100} />} kicker="REDE (ETHERNET)" title="IP fixo e teste de ping" text="Passo a passo na página da i8." size={42} />
    <InfoCard at={RW('sistema', 'serial.')} x={LEFT_X + 890} y={SY + 20} w={850} h={330} tone="navy" icon={<BigIco k="port" s={100} />} kicker="SERIAL (COM)" title="Porta COM e parâmetros" text="Também na página da i8." size={42} />
    <Pop at={RW('sistema', 'PrinterAtlas', 1)} from="up" style={{position: 'absolute', left: LEFT_X, top: SY + 400, width: 1740, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: colors.white, borderRadius: 50, padding: '18px 40px', boxShadow: '0 10px 24px rgba(15,23,42,0.10)', fontSize: 38, fontWeight: 800, color: colors.blueDark}}>printeratlas.com/impressoras-termicas/elgin/i8/</div>
    </Pop>
  </HScene>
);

/* --------------------------------------------------------- resumo e fim */
const Resumo: React.FC = () => (
  <HBg>
    <HTop />
    <div style={{position: 'absolute', left: LEFT_X, top: 125, fontSize: 56, fontWeight: 800, color: colors.navy}}>Resumindo</div>
    <div style={{position: 'absolute', left: LEFT_X, top: 230, width: 1740, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
      {[
        ['Baixe o driver 7.1.7 da i8', 'baixe'],
        ['Extraia o ZIP', 'extraia'],
        ['Execute como administrador', 'execute'],
        ['Marque ELGIN i8 na configuração', 'marque'],
        ['Confira a porta USB', 'confira'],
        ['Instale e imprima a página de teste', 'instale'],
      ].map(([t, w], i) => (
        <Pop key={t} at={RW('resumo', w)} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18, background: colors.white, borderRadius: 22, padding: '18px 22px', border: `3px solid ${colors.line}`, boxShadow: '0 10px 24px rgba(15,23,42,0.10)'}}>
            <Badge n={i + 1} size={58} />
            <div style={{fontSize: 36, fontWeight: 800, color: colors.navy}}>{t}</div>
            <div style={{marginLeft: 'auto'}}>
              <CheckIcon ok size={50} />
            </div>
          </div>
        </Pop>
      ))}
    </div>
  </HBg>
);

const Fim: React.FC = () => (
  <HBg navy>
    <HTop dark />
    <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center'}}>
      <Pop at={0.1} from="up" style={{fontSize: 52, fontWeight: 800, color: colors.white}}>
        Link do driver e guia completo
      </Pop>
      <Pop at={0.4} from="scale" style={{display: 'inline-block', marginTop: 40, background: colors.white, borderRadius: 32, padding: '30px 70px', boxShadow: '0 24px 60px rgba(0,0,0,0.35)'}}>
        <div style={{fontSize: 96, fontWeight: 800, color: colors.navy, letterSpacing: -2}}>printeratlas.com</div>
        <div style={{fontSize: 34, fontWeight: 700, color: colors.blueDark, marginTop: 6}}>/impressoras-termicas/elgin/i8/</div>
      </Pop>
      <Pop at={RW('fechamento', 'like', 1, -0.3)} from="up" style={{marginTop: 50, display: 'flex', justifyContent: 'center', gap: 22}}>
        <div style={{background: colors.blue, color: colors.white, fontSize: 40, fontWeight: 800, padding: '16px 46px', borderRadius: 50}}>👍 Deixe seu like</div>
        <div style={{background: '#C2410C', color: colors.white, fontSize: 40, fontWeight: 800, padding: '16px 46px', borderRadius: 50}}>Inscreva-se</div>
      </Pop>
    </div>
  </HBg>
);

export const elginI8Longo: ShortDef & {wipes: string[]; topLabel: string} = {
  id: 'elgin-i8',
  topLabel: 'Elgin i8 · Driver no Windows 10 e 11',
  wipes: ['agenda', 'modelo1', 'baixar', 'extrair1', 'assist1', 'config1', 'porta1', 'teste1', 'auto1', 'prob1', 'resumo', 'fim'],
  scenes: [
    {id: 'hook', from: RW('abertura', 'Sua', 1, -0.05), el: <Hook />},
    {id: 'agenda', from: RW('abertura', 'E,', 1, -0.15), el: <Agenda />},
    {id: 'modelo1', from: RW('modelo', 'Antes', 1, -0.15), el: <Modelo1 />},
    {id: 'modelo2', from: RW('modelo', 'tem', 1, -0.6), el: <Modelo2 />},
    {id: 'baixar', from: RW('baixar', 'Entre', 1, -0.15), el: <Baixar />},
    {id: 'extrair1', from: RW('extrair', 'Na', 1, -0.15), el: <Extrair1 />},
    {id: 'extrair2', from: RW('extrair', 'Não', 1, -0.15), el: <Extrair2 />},
    {id: 'assist1', from: RW('assistente', 'Agora', 1, -0.15), el: <Assist1 />},
    {id: 'assist2', from: RW('assistente', 'licença,', 1, -0.5), el: <Assist2 />},
    {id: 'config1', from: RW('config', 'Aí', 1, -0.15), el: <Config1 />},
    {id: 'config2', from: RW('config', 'interface,', 1, -0.5), el: <Config2 />},
    {id: 'porta1', from: RW('porta', 'Antes', 1, -0.15), el: <Porta1 />},
    {id: 'porta2', from: RW('porta', 'Aí', 1, -0.15), el: <Porta2 />},
    {id: 'instalar', from: RW('instalar', 'Com', 1, -0.15), el: <Instalar />},
    {id: 'teste1', from: RW('teste', 'Abra', 1, -0.15), el: <Teste1 />},
    {id: 'teste2', from: RW('teste', 'No', 1, -0.15), el: <Teste2 />},
    {id: 'auto1', from: RW('autoteste', 'E', 1, -0.15), el: <Auto1 />},
    {id: 'auto2', from: RW('autoteste', 'sair,', 1, -0.6), el: <Auto2 />},
    {id: 'papel', from: RW('papel', 'Se', 1, -0.15), el: <Papel />},
    {id: 'prob1', from: RW('problemas', 'Se', 1, -0.15), el: <Prob1 />},
    {id: 'prob2', from: RW('problemas', 'instale', 1, -0.6), el: <Prob2 />},
    {id: 'sist1', from: RW('sistema', 'Se', 1, -0.15), el: <Sist1 />},
    {id: 'sist2', from: RW('sistema', 'usa', 1, -1.0), el: <Sist2 />},
    {id: 'resumo', from: RW('resumo', 'Resumindo:', 1, -0.15), el: <Resumo />},
    {id: 'fim', from: RW('fechamento', 'O', 1, -0.15), el: <Fim />},
  ],
};
