import React from 'react';
import {Img, staticFile} from 'remotion';
import {colors} from '../../theme';
import type {ShortDef} from '../../shorts/def';
import {RW} from '../../shorts/types';
import type {T} from '../../shorts/types';
import {CheckIcon, Pop} from '../../shorts/vui';
import {Scaled} from '../../win/base';
import {DeviceManager, HubPower, PdvConfig, PowerAdvanced, PrinterProps, ServerDrivers, Services, SettingsPrinters, SpoolFolder, WinXMenu, PRINTER_NAME} from '../../win/screens';
import {Badge, BigIco, CableAB, Checklist, IlluTag, InfoCard, PortSwap} from '../../win/diagrams';
import {HBg, HScene, HTop, LEFT_W, LEFT_X, RIGHT_W, RIGHT_X} from '../hui';

/**
 * Vídeo longo "Impressora USB não reconhecida no Windows" (16:9).
 * Telas do Windows são ilustrações desenhadas em código (selo "Tela ilustrativa"), sem marca de impressora.
 * Tempos: RW(trecho, palavra, n, ajuste) = início da palavra na legenda daquele trecho de voz.
 */
const TOTAL = 9;
const SY = 236; // topo do palco
const SH = 630; // altura do palco

const Right: React.FC<{w: number; h: number; cam?: React.ComponentProps<typeof Scaled>['cam']; cursor?: React.ComponentProps<typeof Scaled>['cursor']; children: React.ReactNode; tag?: boolean}> = ({w, h, cam, cursor, children, tag = true}) => (
  <>
    <Scaled w={w} h={h} x={RIGHT_X} y={SY} width={RIGHT_W} height={SH} cam={cam} cursor={cursor}>
      {children}
    </Scaled>
    {tag && <IlluTag x={RIGHT_X + RIGHT_W - 290} y={SY + SH + 8} />}
  </>
);

/** Lista de passos curtos na coluna esquerda. */
const Steps: React.FC<{items: {at: T; text: string; sub?: string; ok?: boolean}[]; top?: number; size?: number; gap?: number}> = ({items, top = SY + 6, size = 34, gap = 16}) => (
  <div style={{position: 'absolute', left: LEFT_X, top, width: LEFT_W, display: 'flex', flexDirection: 'column', gap}}>
    {items.map((it, i) => (
      <Pop key={i} at={it.at} from="left">
        <div style={{display: 'flex', gap: 18, alignItems: 'center', background: colors.white, borderRadius: 20, padding: '14px 18px', border: `3px solid ${it.ok ? colors.green : colors.line}`, boxShadow: '0 10px 24px rgba(15,23,42,0.10)'}}>
          <Badge n={i + 1} size={size * 1.4} tone={it.ok ? colors.green : colors.blue} />
          <div style={{minWidth: 0}}>
            <div style={{fontSize: size, fontWeight: 800, color: colors.navy, lineHeight: 1.15}}>{it.text}</div>
            {it.sub && <div style={{fontSize: size * 0.7, fontWeight: 600, color: colors.muted, marginTop: 4, lineHeight: 1.2}}>{it.sub}</div>}
          </div>
        </div>
      </Pop>
    ))}
  </div>
);

const Note: React.FC<{at: T; text: string; top: number; tone?: 'amber' | 'green' | 'red'; left?: number; width?: number; size?: number}> = ({at, text, top, tone = 'amber', left = LEFT_X, width = LEFT_W, size = 30}) => {
  const c = {amber: ['#FFF4E6', '#B45309'], green: ['#E7F6EE', colors.green], red: ['#FDECEA', '#C2410C']}[tone];
  return (
    <Pop at={at} from="up" style={{position: 'absolute', left, top, width}}>
      <div style={{background: c[0], border: `4px solid ${c[1]}`, borderRadius: 20, padding: '16px 22px', fontSize: size, fontWeight: 800, color: c[1], lineHeight: 1.2}}>{text}</div>
    </Pop>
  );
};

/* -------------------------------------------------------------- abertura */
const Hook: React.FC = () => (
  <HBg navy>
    <HTop dark />
    <div style={{position: 'absolute', left: 120, top: 250, width: 1100}}>
      <Pop at={RW('abertura', 'Sua')} from="left" style={{fontSize: 112, fontWeight: 900, color: colors.white, lineHeight: 1.0, letterSpacing: -2}}>
        Impressora USB
      </Pop>
      <Pop at={RW('abertura', 'não')} from="left" style={{fontSize: 112, fontWeight: 900, color: colors.yellow, lineHeight: 1.05, letterSpacing: -2}}>
        não reconhecida
      </Pop>
      <Pop at={RW('abertura', 'Windows')} from="left" style={{fontSize: 112, fontWeight: 900, color: colors.white, lineHeight: 1.05, letterSpacing: -2}}>
        no Windows?
      </Pop>
      <Pop at={RW('abertura', 'descobrir')} from="up" style={{marginTop: 40, fontSize: 44, fontWeight: 700, color: 'rgba(255,255,255,0.85)'}}>
        Descubra a causa antes de reinstalar o driver.
      </Pop>
      <div style={{display: 'flex', gap: 16, marginTop: 34}}>
        {['Windows 11 e 10', 'Passo a passo', 'Térmicas de PDV'].map((c, i) => (
          <Pop key={c} at={RW('abertura', 'escuro', 1, 0.2 + i * 0.25)} from="scale">
            <div style={{background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.35)', color: colors.white, fontSize: 30, fontWeight: 700, padding: '10px 24px', borderRadius: 40}}>{c}</div>
          </Pop>
        ))}
      </div>
    </div>
    <Pop at={0.4} from="right" style={{position: 'absolute', right: 120, top: 280}}>
      <div style={{width: 520, height: 520, borderRadius: 40, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        <Img src={staticFile('images/printer-termica-ilustracao-crop.png')} style={{width: 420}} />
        <div style={{position: 'absolute', right: 30, top: 30, width: 110, height: 110, borderRadius: 55, background: '#C2410C', color: '#fff', fontSize: 70, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
        <div style={{position: 'absolute', bottom: -44, left: 0, right: 0, textAlign: 'center', fontSize: 20, color: 'rgba(255,255,255,0.6)'}}>Ilustração de impressora térmica</div>
      </div>
    </Pop>
  </HBg>
);

const AGENDA: [string, string, number?][] = [
  ['Teste decisivo', 'teste'],
  ['Parte física', 'parte'],
  ['Dispositivo desconhecido', 'parte'],
  ['Energia do USB', 'energia'],
  ['Driver do modelo', 'driver', 2],
  ['Limpar instalações', 'driver', 2],
  ['Porta USB001/USB002', 'porta'],
  ['Spooler de impressão', 'spooler'],
  ['Térmicas de PDV', 'térmicas'],
];
const Agenda: React.FC = () => (
  <HBg>
    <HTop />
    <div style={{position: 'absolute', left: LEFT_X, top: 130, fontSize: 56, fontWeight: 800, color: colors.navy}}>A ordem que vamos seguir</div>
    <div style={{position: 'absolute', left: LEFT_X, top: 240, width: 1740, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 22}}>
      {AGENDA.map(([t, w, n], i) => (
        <Pop key={t} at={RW('abertura', w, n ?? 1, i === 2 || i === 5 ? 0.5 : 0)} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 18, background: colors.white, borderRadius: 22, padding: '20px 22px', border: `3px solid ${colors.line}`, boxShadow: '0 10px 24px rgba(15,23,42,0.10)'}}>
            <Badge n={i + 1} size={58} />
            <div style={{fontSize: 34, fontWeight: 800, color: colors.navy}}>{t}</div>
          </div>
        </Pop>
      ))}
    </div>
  </HBg>
);

/* ---------------------------------------------------------------- 1 teste */
const DM_FILA = 'Filas de impressão';
const Teste1: React.FC = () => (
  <HScene n={1} total={TOTAL} title="O teste decisivo">
    <Steps
      items={[
        {at: RW('teste', 'Clique'), text: 'Botão direito no Iniciar', sub: 'ou Windows + X'},
        {at: RW('teste', 'Gerenciador'), text: 'Gerenciador de Dispositivos'},
      ]}
    />
    <Right w={960} h={720}>
      <WinXMenu hiAt={RW('teste', 'Gerenciador')} />
    </Right>
  </HScene>
);

const Teste2: React.FC = () => (
  <HScene n={1} total={TOTAL} title="O teste decisivo">
    <Steps
      items={[
        {at: RW('teste', 'Deixe'), text: 'Deixe a janela aberta'},
        {at: RW('teste', 'desconecte'), text: 'Desconecte o cabo USB'},
        {at: RW('teste', 'espere'), text: 'Espere uns 5 segundos'},
        {at: RW('teste', 'conecte'), text: 'Conecte de novo'},
        {at: RW('teste', 'Observe'), text: 'Veja o que muda na lista', ok: true},
      ]}
      size={32}
      gap={12}
    />
    <Right w={960} h={720} cam={[{t: 0, cx: 480, cy: 360, z: 1}, {t: RW('teste', 'desconecte'), cx: 480, cy: 360, z: 1}, {t: RW('teste', 'desconecte', 1, 0.8), cx: 0, cy: 420, z: 1.25}]}>
      <DeviceManager
        items={[
          {cat: DM_FILA, label: 'Microsoft Print to PDF', icon: 'printer'},
          {cat: DM_FILA, label: PRINTER_NAME, icon: 'printer', until: RW('teste', 'desconecte', 1, 0.6)},
          {cat: DM_FILA, label: PRINTER_NAME, icon: 'printer', at: RW('teste', 'conecte', 1, 0.5)},
        ]}
        expand={[DM_FILA]}
      />
    </Right>
  </HScene>
);

const Teste3: React.FC = () => (
  <HScene n={1} total={TOTAL} title="O que o resultado quer dizer">
    <InfoCard at={RW('teste', 'nada')} x={LEFT_X} y={SY + 10} w={560} h={430} tone="red" icon={<BigIco k="usb" s={90} bg="#FDECEA" />} kicker="NADA MUDA" title="Problema físico" text="O Windows nem percebeu a impressora. Vá para a parte 2." size={42} />
    <InfoCard at={RW('teste', 'desconhecido')} x={LEFT_X + 590} y={SY + 10} w={560} h={430} tone="amber" icon={<BigIco k="unknown" s={90} bg="#FFF4E6" />} kicker="DISPOSITIVO USB DESCONHECIDO" title="Não consegue conversar" text="Percebeu, mas a comunicação falha. Parte 3." size={42} />
    <InfoCard at={RW('teste', 'Filas')} x={LEFT_X + 1180} y={SY + 10} w={560} h={430} tone="green" icon={<BigIco k="printer" s={90} bg="#E7F6EE" />} kicker="APARECE NA LISTA" title="USB funcionando" text="Em Filas de impressão ou Portas (COM e LPT): veja driver, porta e fila (partes 5 a 9)." size={42} />
  </HScene>
);

/* --------------------------------------------------------------- 2 físico */
const Fisico: React.FC = () => (
  <HScene n={2} total={TOTAL} title="Parte física: fonte, cabo e porta">
    <Checklist
      x={LEFT_X}
      y={SY + 4}
      w={LEFT_W + 60}
      size={31}
      gap={14}
      items={[
        {at: RW('fisico', 'confira'), text: 'Fonte da impressora na tomada'},
        {at: RW('fisico', 'troque'), text: 'Cabo curto e bom, A para B'},
        {at: RW('fisico', 'Ligue'), text: 'Porta de trás ou direto no notebook'},
        {at: RW('fisico', 'hub'), text: 'Sem hub e sem extensão'},
        {at: RW('fisico', 'seletor'), text: 'Seletor de interface em USB'},
      ]}
    />
    <Pop at={RW('fisico', 'confira')} from="right" style={{position: 'absolute', left: RIGHT_X + 120, top: SY + 10, width: 860}}>
      <div style={{background: colors.white, borderRadius: 28, padding: 26, boxShadow: '0 16px 36px rgba(15,23,42,0.14)', display: 'flex', alignItems: 'center', gap: 24}}>
        <Img src={staticFile('images/printer-termica-ilustracao-crop.png')} style={{width: 230}} />
        <div>
          <div style={{fontSize: 36, fontWeight: 800, color: colors.navy}}>A maioria das térmicas de PDV</div>
          <div style={{fontSize: 30, fontWeight: 700, color: colors.muted, marginTop: 6}}>não liga só pelo cabo USB: precisa da fonte dela.</div>
          <div style={{fontSize: 18, color: colors.muted, marginTop: 10}}>Ilustração. Não é um modelo específico.</div>
        </div>
      </div>
    </Pop>
    <Pop at={RW('fisico', 'tipo')} from="up" style={{position: 'absolute', left: RIGHT_X + 120, top: SY + 330, width: 420}}>
      <div style={{background: colors.white, borderRadius: 24, padding: '18px 10px', boxShadow: '0 12px 30px rgba(15,23,42,0.12)', textAlign: 'center'}}>
        <CableAB w={380} />
        <div style={{fontSize: 26, fontWeight: 800, color: colors.navy}}>Cabo USB A para B</div>
      </div>
    </Pop>
    <Pop at={RW('fisico', 'hub')} from="up" style={{position: 'absolute', left: RIGHT_X + 570, top: SY + 330, width: 410}}>
      <div style={{background: '#FDECEA', border: '4px solid #C2410C', borderRadius: 24, padding: '26px 24px', textAlign: 'center'}}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <CheckIcon ok={false} size={70} />
        </div>
        <div style={{fontSize: 34, fontWeight: 800, color: '#C2410C', marginTop: 10}}>Hub e extensão</div>
        <div style={{fontSize: 24, fontWeight: 700, color: colors.muted, marginTop: 4}}>só no diagnóstico, nunca</div>
      </div>
    </Pop>
  </HScene>
);

/* -------------------------------------------------------- 3 desconhecido */
const DM_USB = 'Controladores USB (barramento serial universal)';
const Desc1: React.FC = () => (
  <HScene n={3} total={TOTAL} title="Dispositivo USB desconhecido">
    <InfoCard at={RW('desconhecido', 'Agora')} x={LEFT_X} y={SY + 6} w={LEFT_W} tone="amber" kicker="O QUE SIGNIFICA" title="O Windows percebeu algo no USB, mas não consegue conversar" size={34} />
    <Note at={RW('desconhecido', 'reinstalar')} top={SY + 260} tone="red" text="Reinstalar o driver não resolve: ele ainda nem entrou em jogo." />
    <Right w={960} h={820} cam={[{t: 0, cx: 480, cy: 330, z: 1.0}, {t: RW('desconhecido', 'falha'), cx: 0, cy: 400, z: 1.2}]}>
      <DeviceManager
        items={[
          {cat: DM_USB, label: 'Controlador de Host Extensível USB 3.0', icon: 'usb'},
          {cat: DM_USB, label: 'Dispositivo USB Desconhecido (Falha na Solicitação de Descritor de Dispositivo)', icon: 'unknown', at: RW('desconhecido', 'Agora', 1, 0.6)},
          {cat: DM_USB, label: 'Hub USB Raiz (USB 3.0)', icon: 'usb'},
        ]}
        w={960}
        h={820}
      />
    </Right>
  </HScene>
);

const ORDER = [
  {k: 'power' as const, t: 'Desligue a impressora', w: 'desligue'},
  {k: 'usb' as const, t: 'Tire o cabo', w: 'tire'},
  {k: 'gear' as const, t: 'Espere 10 segundos', w: 'espere'},
  {k: 'printer' as const, t: 'Ligue a impressora', w: 'ligue'},
  {k: 'usb' as const, t: 'Só então o cabo', w: 'reconecte'},
];
const Desc2: React.FC = () => (
  <HScene n={3} total={TOTAL} title="Religue na ordem certa">
    <div style={{position: 'absolute', left: LEFT_X, top: SY + 10, width: 1740, display: 'flex', gap: 18}}>
      {ORDER.map((o, i) => (
        <Pop key={o.t} at={RW('desconhecido', o.w)} from="up" style={{flex: 1}}>
          <div style={{background: colors.white, borderRadius: 24, padding: '24px 18px', textAlign: 'center', border: `4px solid ${i === 4 ? colors.green : colors.blue}`, boxShadow: '0 12px 28px rgba(15,23,42,0.12)', height: 250, boxSizing: 'border-box'}}>
            <div style={{display: 'flex', justifyContent: 'center', marginBottom: 14}}>
              <Badge n={i + 1} size={64} tone={i === 4 ? colors.green : colors.blue} />
            </div>
            <div style={{fontSize: 34, fontWeight: 800, color: colors.navy, lineHeight: 1.15}}>{o.t}</div>
          </div>
        </Pop>
      ))}
    </div>
    <InfoCard at={RW('desconhecido', 'continuar')} x={LEFT_X} y={SY + 320} w={850} tone="blue" kicker="CONTINUA?" title="Troque o cabo e a porta ao mesmo tempo" size={36} />
    <InfoCard at={RW('desconhecido', 'outro')} x={LEFT_X + 890} y={SY + 320} w={850} tone="red" kicker="MESMO ERRO EM OUTRO PC E OUTRO CABO" title="Provável falha na placa: assistência técnica" size={36} />
  </HScene>
);

/* ------------------------------------------------------------ 4 energia */
const Energia1: React.FC = () => (
  <HScene n={4} total={TOTAL} title="Economia de energia do USB">
    <InfoCard at={RW('energia', 'Tem')} x={LEFT_X} y={SY + 6} w={LEFT_W} tone="amber" kicker="SINTOMA" title="Funciona, mas some depois de um tempo parada" size={36} />
    <Steps
      top={SY + 250}
      items={[
        {at: RW('energia', 'Controladores'), text: 'Controladores USB'},
        {at: RW('energia', 'Hub'), text: 'Dois cliques em cada Hub USB raiz'},
      ]}
    />
    <Right w={960} h={820} cam={[{t: 0, cx: 480, cy: 330, z: 1}, {t: RW('energia', 'Hub', 1, -0.4), cx: 0, cy: 380, z: 1.22}]} cursor={[{t: RW('energia', 'Controladores'), x: 900, y: 600}, {t: RW('energia', 'Hub', 1, 0.3), x: 260, y: 362, click: true}]}>
      <DeviceManager
        items={[
          {cat: DM_USB, label: 'Controlador de Host Extensível USB 3.0', icon: 'usb'},
          {cat: DM_USB, label: 'Dispositivo Composto USB', icon: 'usb'},
          {cat: DM_USB, label: 'Hub USB Raiz (USB 3.0)', icon: 'usb', hiAt: RW('energia', 'Hub')},
          {cat: DM_USB, label: 'Suporte para impressão USB', icon: 'usb'},
        ]}
        catHi={[{cat: DM_USB, at: RW('energia', 'Controladores')}]}
        w={960}
        h={820}
      />
    </Right>
  </HScene>
);

const Energia2: React.FC = () => (
  <HScene n={4} total={TOTAL} title="Economia de energia do USB">
    <Steps
      items={[
        {at: RW('energia', 'aba'), text: 'Aba Gerenciamento de Energia'},
        {at: RW('energia', 'desmarque'), text: 'Desmarque “Permitir que o computador desligue…”', ok: true},
      ]}
    />
    <Note at={RW('energia', 'desmarque', 1, 1)} top={SY + 300} tone="green" text="Faça em cada Hub USB raiz da lista e clique em OK." />
    <Right w={900} h={640} cam={[{t: 0, cx: 450, cy: 320, z: 1}, {t: RW('energia', 'desmarque', 1, -0.3), cx: 0, cy: 240, z: 1.1}]}>
      <HubPower tabAt={RW('energia', 'aba')} hiAt={RW('energia', 'desmarque')} uncheckAt={RW('energia', 'desmarque', 1, 1.2)} okAt={RW('energia', 'Permitir', 1, 3.5)} />
    </Right>
  </HScene>
);

const Energia3: React.FC = () => (
  <HScene n={4} total={TOTAL} title="Suspensão seletiva USB">
    <Steps
      size={28}
      gap={10}
      items={[
        {at: RW('energia', 'Painel'), text: 'Painel de Controle › Opções de energia'},
        {at: RW('energia', 'Alterar'), text: 'Alterar configurações do plano'},
        {at: RW('energia', 'Alterar', 2), text: 'Alterar configurações de energia avançadas'},
        {at: RW('energia', 'Configurações', 3), text: 'Configurações USB › suspensão seletiva'},
        {at: RW('energia', 'Desabilitado'), text: 'Desabilitado', ok: true},
      ]}
    />
    <Note at={RW('energia', 'notebooks')} top={SY + 520} size={26} text="Em alguns notebooks a opção não aparece. Tudo bem: o ajuste do Hub USB raiz já ajuda." />
    <Right w={900} h={700} cam={[{t: 0, cx: 450, cy: 350, z: 1}, {t: RW('energia', 'Configurações', 3, -0.2), cx: 0, cy: 420, z: 1.22}]}>
      <PowerAdvanced expandAt={RW('energia', 'Configurações', 3)} setAt={RW('energia', 'Desabilitado')} />
    </Right>
  </HScene>
);

/* ------------------------------------------------------------- 5 driver */
const DM_OUT = 'Outros dispositivos';
const Driver1: React.FC = () => (
  <HScene n={5} total={TOTAL} title="Driver do modelo exato">
    <InfoCard at={RW('driver', 'Se')} x={LEFT_X} y={SY + 6} w={LEFT_W} tone="amber" kicker="TRIÂNGULO AMARELO" title="O Windows vê o equipamento, mas falta o driver certo" size={34} />
    <Steps
      top={SY + 270}
      items={[
        {at: RW('driver', 'Instale'), text: 'Pacote oficial do modelo exato'},
        {at: RW('driver', 'etiqueta'), text: 'Modelo na etiqueta', sub: 'embaixo ou atrás da impressora'},
      ]}
    />
    <Right w={960} h={820} cam={[{t: 0, cx: 0, cy: 400, z: 1.1}]}>
      <DeviceManager items={[{cat: DM_OUT, label: 'Impressora USB', icon: 'unknown', at: RW('driver', 'Se', 1, 0.4)}]} w={960} h={820} />
    </Right>
  </HScene>
);

const Pair: React.FC<{a: string; b: string; at: T; top: number}> = ({a, b, at, top}) => (
  <Pop at={at} from="up" style={{position: 'absolute', left: RIGHT_X - 20, top, width: 1060}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{flex: 1, background: colors.white, border: `4px solid ${colors.blue}`, borderRadius: 22, padding: '20px 10px', textAlign: 'center', fontSize: 44, fontWeight: 800, color: colors.navy}}>{a}</div>
      <div style={{fontSize: 70, fontWeight: 900, color: '#C2410C'}}>≠</div>
      <div style={{flex: 1, background: colors.white, border: `4px solid ${colors.blue}`, borderRadius: 22, padding: '20px 10px', textAlign: 'center', fontSize: 44, fontWeight: 800, color: colors.navy}}>{b}</div>
    </div>
  </Pop>
);
const Driver2: React.FC = () => (
  <HScene n={5} total={TOTAL} title="Cuidado com modelos parecidos">
    <InfoCard at={RW('driver', 'Cuidado')} x={LEFT_X} y={SY + 6} w={640} tone="red" kicker="NOME PARECIDO" title="Pacote diferente" text="Cada geração e cada versão pode ter o seu driver." size={40} />
    <Pair at={RW('driver', 'TM-T20', 1)} top={SY + 10} a="TM-T20" b="TM-T20II" />
    <Pair at={RW('driver', 'MP-4200', 1)} top={SY + 170} a="MP-4200 TH" b="MP-4200 HS" />
    <InfoCard at={RW('driver', 'PrinterAtlas')} x={RIGHT_X - 20} y={SY + 360} w={1060} tone="green" icon={<Img src={staticFile('images/printeratlas-icon.png')} style={{width: 80, height: 80, borderRadius: 20}} />} kicker="PRINTERATLAS.COM" title="Uma página por modelo, com o driver oficial" size={38} />
  </HScene>
);

/* ------------------------------------------------------------ 6 limpeza */
const Limpeza1: React.FC = () => (
  <HScene n={6} total={TOTAL} title="Limpe as instalações antigas">
    <Steps
      items={[
        {at: RW('limpeza', 'Configurações'), text: 'Impressoras e scanners', sub: 'Configurações › Bluetooth e dispositivos'},
        {at: RW('limpeza', 'remova'), text: 'Remova as filas antigas'},
        {at: RW('limpeza', 'Propriedades'), text: 'Propriedades do servidor de impressão'},
      ]}
    />
    <Right w={1000} h={700} cam={[{t: 0, cx: 500, cy: 350, z: 1}]}>
      <SettingsPrinters extraOld removeHiAt={RW('limpeza', 'remova')} serverHiAt={RW('limpeza', 'Propriedades')} />
    </Right>
  </HScene>
);

const Limpeza2: React.FC = () => (
  <HScene n={6} total={TOTAL} title="Limpe as instalações antigas">
    <Steps
      items={[
        {at: RW('limpeza', 'aba'), text: 'Aba Drivers'},
        {at: RW('limpeza', 'remova', 2), text: 'Remova o pacote antigo', sub: 'se nenhuma outra impressora usa'},
      ]}
    />
    <Right w={900} h={600} cam={[{t: 0, cx: 450, cy: 300, z: 1}]}>
      <ServerDrivers removeAt={RW('limpeza', 'remova', 2, 0.6)} />
    </Right>
  </HScene>
);

const Limpeza3: React.FC = () => (
  <HScene n={6} total={TOTAL} title="Limpe as instalações antigas">
    <Steps
      size={30}
      gap={12}
      items={[
        {at: RW('limpeza', 'Exibir'), text: 'Exibir › Mostrar dispositivos ocultos'},
        {at: RW('limpeza', 'desinstale'), text: 'Desinstale o que ficou apagado'},
        {at: RW('limpeza', 'Reinicie'), text: 'Reinicie o computador'},
        {at: RW('limpeza', 'instale'), text: 'Instale só o pacote do modelo'},
        {at: RW('limpeza', 'objetivo'), text: 'Uma única fila para a impressora', ok: true},
      ]}
    />
    <Right w={960} h={720} cam={[{t: 0, cx: 480, cy: 360, z: 1}]}>
      <DeviceManager
        viewMenu={{openAt: RW('limpeza', 'Exibir'), hiAt: RW('limpeza', 'Mostrar'), closeAt: RW('limpeza', 'desinstale', 1, -0.6)}}
        items={[
          {cat: DM_FILA, label: 'Microsoft Print to PDF', icon: 'printer'},
          {cat: DM_FILA, label: `${PRINTER_NAME} (Cópia 1)`, icon: 'printer', at: RW('limpeza', 'ocultos', 1, 0.3), dim: true, hiAt: RW('limpeza', 'desinstale'), until: RW('limpeza', 'Reinicie')},
          {cat: DM_FILA, label: PRINTER_NAME, icon: 'printer'},
        ]}
        expand={[DM_FILA]}
      />
    </Right>
  </HScene>
);

/* --------------------------------------------------------------- 7 porta */
const Porta1: React.FC = () => (
  <HScene n={7} total={TOTAL} title="Trocou de porta USB e parou?">
    <Steps
      items={[
        {at: RW('porta', 'troca'), text: 'Cabo mudou de porta USB'},
        {at: RW('porta', 'USB002'), text: 'Windows cria a USB002'},
        {at: RW('porta', 'USB001'), text: 'A fila continua na USB001'},
      ]}
    />
    <Pop at={0.1} from="right" style={{position: 'absolute', left: RIGHT_X + 40, top: SY - 10}}>
      <div style={{background: colors.white, borderRadius: 28, padding: '10px 20px', boxShadow: '0 16px 36px rgba(15,23,42,0.14)'}}>
        <PortSwap w={940} moveAt={RW('porta', 'troca', 1, 0.2)} brokenAt={RW('porta', 'para')} />
      </div>
    </Pop>
  </HScene>
);

const Porta2: React.FC = () => (
  <HScene n={7} total={TOTAL} title="Abra as propriedades da impressora">
    <Steps
      items={[
        {at: RW('porta', 'Impressoras'), text: 'Impressoras e scanners'},
        {at: RW('porta', 'clique'), text: 'Clique na impressora'},
        {at: RW('porta', 'Propriedades'), text: 'Propriedades da impressora'},
      ]}
    />
    <Note at={RW('porta', 'Propriedades', 1, 0.6)} top={SY + 330} size={26} tone="amber" text="No Windows 10: Configurações › Dispositivos › Impressoras e scanners › Gerenciar." />
    <Right w={1000} h={700}>
      <SettingsPrinters printerAt={RW('porta', 'clique', 1, 0.5)} propsHiAt={RW('porta', 'Propriedades')} />
    </Right>
  </HScene>
);

const Porta3: React.FC = () => (
  <HScene n={7} total={TOTAL} title="Aba Portas: marque a porta certa">
    <Steps
      size={29}
      gap={11}
      items={[
        {at: RW('porta', 'aba'), text: 'Veja a porta marcada'},
        {at: RW('porta', 'Marque'), text: 'Marque a porta virtual para USB'},
        {at: RW('porta', 'maior'), text: 'Mais de uma? Teste a de número maior', sub: 'costuma ser a mais recente'},
        {at: RW('porta', 'Aplicar'), text: 'Aplicar'},
        {at: RW('porta', 'Geral'), text: 'Geral › Imprimir Página de Teste', ok: true},
      ]}
    />
    <Note at={RW('porta', 'dúvida')} top={SY + 560} size={26} tone="green" text="Na dúvida, volte o cabo para a porta USB original." />
    <Right
      w={960}
      h={720}
      cam={[
        {t: 0, cx: 480, cy: 360, z: 1},
        {t: RW('porta', 'Geral', 1, -0.3), cx: 480, cy: 360, z: 1},
        {t: RW('porta', 'Geral', 1, 0.4), cx: 600, cy: 560, z: 1.15},
      ]}
    >
      <PrinterProps
        from="USB001"
        to="USB002"
        hiRows={[{port: 'USB001', at: RW('porta', 'marcada')}, {port: 'USB002', at: RW('porta', 'maior')}]}
        switchAt={RW('porta', 'maior', 1, 0.6)}
        applyAt={RW('porta', 'Aplicar')}
        geralAt={RW('porta', 'Geral')}
        testAt={RW('porta', 'página')}
      />
    </Right>
  </HScene>
);

/* ------------------------------------------------------------ 8 spooler */
const Spooler1: React.FC = () => (
  <HScene n={8} total={TOTAL} title="Reinicie o Spooler de impressão">
    <Steps
      size={30}
      gap={12}
      items={[
        {at: RW('spooler', 'pesquise'), text: 'Iniciar › pesquise Serviços', sub: 'ou Windows + R › services.msc'},
        {at: RW('spooler', 'Procure'), text: 'Spooler de Impressão'},
        {at: RW('spooler', 'botão'), text: 'Botão direito › Reiniciar'},
        {at: RW('spooler', 'tipo'), text: 'Tipo de inicialização: Automático', ok: true},
      ]}
    />
    <Right w={1000} h={640} cam={[{t: 0, cx: 500, cy: 320, z: 1}, {t: RW('spooler', 'Procure'), cx: 520, cy: 330, z: 1.15}]}>
      <Services selAt={RW('spooler', 'Procure', 1, 0.4)} menuAt={RW('spooler', 'botão')} restartAt={RW('spooler', 'Reiniciar', 1, 0.5)} typeHiAt={RW('spooler', 'tipo')} />
    </Right>
  </HScene>
);

const Spooler2: React.FC = () => (
  <HScene n={8} total={TOTAL} title="A fila continua travada?">
    <Steps
      items={[
        {at: RW('spooler', 'pare'), text: 'Pare o serviço Spooler'},
        {at: RW('spooler', 'apague'), text: 'Apague os arquivos de spool\\PRINTERS', sub: 'só o conteúdo, não a pasta'},
        {at: RW('spooler', 'inicie'), text: 'Inicie o serviço de novo', ok: true},
      ]}
    />
    <Right w={960} h={560}>
      <SpoolFolder deleteAt={RW('spooler', 'PRINTERS', 1, 0.6)} />
    </Right>
  </HScene>
);

/* ------------------------------------------------------------ 9 térmicas */
const Termicas1: React.FC = () => (
  <HScene n={9} total={TOTAL} title="Térmicas de PDV: fila ou COM virtual">
    <InfoCard at={RW('termicas', 'fila')} x={LEFT_X} y={SY + 20} w={840} h={300} tone="blue" icon={<BigIco k="queue" s={100} />} kicker="MODO 1" title="Fila do Windows" text="O sistema imprime pela impressora instalada (Spooler)." size={44} />
    <InfoCard at={RW('termicas', 'COM')} x={LEFT_X + 900} y={SY + 20} w={840} h={300} tone="navy" icon={<BigIco k="port" s={100} />} kicker="MODO 2" title="Porta COM virtual" text="O sistema fala direto com uma porta COM criada pelo driver." size={44} />
    <Pop at={RW('termicas', 'Epson')} from="up" style={{position: 'absolute', left: LEFT_X, top: SY + 370, width: 1740, textAlign: 'center'}}>
      <div style={{display: 'inline-flex', gap: 18, alignItems: 'center', background: colors.white, borderRadius: 50, padding: '16px 34px', boxShadow: '0 10px 24px rgba(15,23,42,0.10)', fontSize: 36, fontWeight: 800, color: colors.navy}}>
        Epson · Bematech · Elgin <span style={{color: colors.muted, fontWeight: 600, fontSize: 30}}>oferecem os dois modos em vários modelos</span>
      </div>
    </Pop>
  </HScene>
);

const DM_COM = 'Portas (COM e LPT)';
const Termicas2: React.FC = () => (
  <HScene n={9} total={TOTAL} title="Use a mesma COM no sistema">
    <Steps
      items={[
        {at: RW('termicas', 'abra'), text: 'Gerenciador › Portas (COM e LPT)'},
        {at: RW('termicas', 'COM3'), text: 'Veja o número: COM3'},
        {at: RW('termicas', 'configure'), text: 'Use exatamente esse número no sistema', ok: true},
      ]}
    />
    <Right w={960} h={820} cam={[{t: 0, cx: 480, cy: 420, z: 1}, {t: RW('termicas', 'COM3', 1, -0.5), cx: 0, cy: 560, z: 1.25}]}>
      <DeviceManager
        items={[
          {cat: DM_COM, label: 'Porta de comunicação (COM1)', icon: 'port'},
          {cat: DM_COM, label: 'Dispositivo Serial USB (COM3)', icon: 'port', at: RW('termicas', 'abra', 1, 0.8), hiAt: RW('termicas', 'COM3')},
        ]}
        catHi={[{cat: DM_COM, at: RW('termicas', 'Portas')}]}
        w={960}
        h={820}
      />
    </Right>
  </HScene>
);

const Termicas3: React.FC = () => (
  <HScene n={9} total={TOTAL} title="Porta errada parece USB com defeito">
    <InfoCard at={RW('termicas', 'criou')} x={LEFT_X} y={SY + 6} w={LEFT_W} tone="red" kicker="SINTOMA ENGANOSO" title="Driver criou a COM7, sistema está na COM3" size={36} />
    <Note at={RW('termicas', 'errada')} top={SY + 290} tone="green" text="Não é o USB: é só a porta errada no sistema de vendas." />
    <Right w={820} h={460}>
      <PdvConfig fixAt={RW('termicas', 'errada', 1, 0.3)} />
    </Right>
  </HScene>
);

/* --------------------------------------------------------- resumo e fim */
const Resumo: React.FC = () => (
  <HBg>
    <HTop />
    <div style={{position: 'absolute', left: LEFT_X, top: 125, fontSize: 56, fontWeight: 800, color: colors.navy}}>Resumindo a ordem</div>
    <div style={{position: 'absolute', left: LEFT_X, top: 230, width: 1740, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
      {[
        ['Teste no Gerenciador de Dispositivos', 'teste'],
        ['Cabo, porta e fonte', 'cabo'],
        ['Economia de energia do USB', 'economia'],
        ['Driver do modelo exato', 'driver'],
        ['Porta da impressora (USB00x)', 'porta', 2],
        ['Spooler de impressão', 'spooler'],
        ['Térmicas: a porta COM certa', 'térmicas'],
      ].map(([t, w, n], i) => (
        <Pop key={t as string} at={RW('resumo', w as string, (n as number) ?? 1)} from="left">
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
        Passo a passo completo e drivers por modelo
      </Pop>
      <Pop at={0.4} from="scale" style={{display: 'inline-block', marginTop: 40, background: colors.white, borderRadius: 32, padding: '30px 70px', boxShadow: '0 24px 60px rgba(0,0,0,0.35)'}}>
        <div style={{fontSize: 96, fontWeight: 800, color: colors.navy, letterSpacing: -2}}>printeratlas.com</div>
        <div style={{fontSize: 34, fontWeight: 700, color: colors.blueDark, marginTop: 6}}>/impressoras-termicas/usb-nao-reconhece/</div>
      </Pop>
      <Pop at={RW('fechamento', 'like', 1, -0.3)} from="up" style={{marginTop: 50, display: 'flex', justifyContent: 'center', gap: 22}}>
        <div style={{background: colors.blue, color: colors.white, fontSize: 40, fontWeight: 800, padding: '16px 46px', borderRadius: 50}}>👍 Deixe seu like</div>
        <div style={{background: '#C2410C', color: colors.white, fontSize: 40, fontWeight: 800, padding: '16px 46px', borderRadius: 50}}>Inscreva-se</div>
      </Pop>
    </div>
  </HBg>
);

export const usbNaoReconheceLongo: ShortDef & {wipes: string[]} = {
  id: 'usb-nao-reconhece',
  // varredura azul só na troca de parte (dentro da mesma parte a cena entra direto)
  wipes: ['agenda', 'teste1', 'fisico', 'desc1', 'energia1', 'driver1', 'limpeza1', 'porta1', 'spooler1', 'termicas1', 'resumo', 'fim'],
  scenes: [
    {id: 'hook', from: RW('abertura', 'Sua', 1, -0.05), el: <Hook />},
    {id: 'agenda', from: RW('abertura', 'Vamos', 1, -0.15), el: <Agenda />},
    {id: 'teste1', from: RW('teste', 'Comece', 1, -0.15), el: <Teste1 />},
    {id: 'teste2', from: RW('teste', 'Deixe', 1, -0.15), el: <Teste2 />},
    {id: 'teste3', from: RW('teste', 'Se', 1, -0.15), el: <Teste3 />},
    {id: 'fisico', from: RW('fisico', 'Se', 1, -0.15), el: <Fisico />},
    {id: 'desc1', from: RW('desconhecido', 'Agora', 1, -0.15), el: <Desc1 />},
    {id: 'desc2', from: RW('desconhecido', 'Faça', 1, -0.15), el: <Desc2 />},
    {id: 'energia1', from: RW('energia', 'Tem', 1, -0.15), el: <Energia1 />},
    {id: 'energia2', from: RW('energia', 'vá', 1, -0.15), el: <Energia2 />},
    {id: 'energia3', from: RW('energia', 'Depois', 2, -0.15), el: <Energia3 />},
    {id: 'driver1', from: RW('driver', 'Se', 1, -0.15), el: <Driver1 />},
    {id: 'driver2', from: RW('driver', 'Cuidado', 1, -0.15), el: <Driver2 />},
    {id: 'limpeza1', from: RW('limpeza', 'Se', 1, -0.15), el: <Limpeza1 />},
    {id: 'limpeza2', from: RW('limpeza', 'Propriedades', 1, 1.2), el: <Limpeza2 />},
    {id: 'limpeza3', from: RW('limpeza', 'No', 1, -0.15), el: <Limpeza3 />},
    {id: 'porta1', from: RW('porta', 'Agora', 1, -0.15), el: <Porta1 />},
    {id: 'porta2', from: RW('porta', 'Para', 3, -0.15), el: <Porta2 />},
    {id: 'porta3', from: RW('porta', 'Na', 2, -0.15), el: <Porta3 />},
    {id: 'spooler1', from: RW('spooler', 'Se', 1, -0.15), el: <Spooler1 />},
    {id: 'spooler2', from: RW('spooler', 'Se', 3, -0.15), el: <Spooler2 />},
    {id: 'termicas1', from: RW('termicas', 'Nas', 1, -0.15), el: <Termicas1 />},
    {id: 'termicas2', from: RW('termicas', 'Se', 1, -0.15), el: <Termicas2 />},
    {id: 'termicas3', from: RW('termicas', 'Se', 2, -0.15), el: <Termicas3 />},
    {id: 'resumo', from: RW('resumo', 'Resumindo', 1, -0.15), el: <Resumo />},
    {id: 'fim', from: RW('fechamento', 'O', 1, -0.15), el: <Fim />},
  ],
};
