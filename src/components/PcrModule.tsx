import { formatSource } from '../lib/source';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Check,
  Copy,
  HeartPulse,
  Play,
  RotateCcw,
  Square,
  Syringe,
  Undo2,
  Volume2,
  VolumeX,
  Wind,
  Zap,
} from 'lucide-react';
import { ControversyBox } from './ControversyBox';
import { PCR_REFERENCES, POST_ROSC_CARE, REVERSIBLE_CAUSES, type PcrItem } from '../data/pcr';
import { useNow, type PcrSessionApi } from '../hooks/usePcrSession';
import {
  ADRENALINE_MAX_MS,
  ADRENALINE_MIN_MS,
  CYCLE_MS,
  RHYTHM_NAMES,
  derivePcr,
  describeEvents,
  formatClock,
  type PcrDrugDue,
  type PcrEventKind,
  type PcrRhythm,
  type PcrState,
} from '../lib/pcrSession';
import { ReferencesBox } from './ReferencesBox';

const cardClass = 'rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900';
const titleClass = 'text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400';
const pageClass = 'text-xs text-slate-500 dark:text-slate-400';

const ENERGIES = ['200 J bifásico', '150 J bifásico', '120 J bifásico', '360 J monofásico'];

function beep(ctx: AudioContext | null, freq: number, durationMs: number, volume: number) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  gain.gain.value = volume;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + durationMs / 1000);
}

/** Mantém a tela acesa durante a RCP, quando o aparelho permite. */
function useScreenAwake(active: boolean) {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    const request = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const next = await navigator.wakeLock.request('screen');
        if (cancelled) void next.release();
        else lock = next;
      } catch {
        // Economia de bateria pode negar; os relógios não dependem disso
      }
    };
    void request();
    document.addEventListener('visibilitychange', request);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', request);
      void lock?.release();
    };
  }, [active]);
}

/** Traçado ilustrativo, só para ajudar a escolher o ritmo. */
function EcgTrace({ rhythm }: { rhythm: PcrRhythm }) {
  const strokeColor =
    rhythm === 'fv' || rhythm === 'tvsp' ? '#fb7185' : rhythm === 'aesp' ? '#34d399' : '#f59e0b';

  return (
    <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-slate-950 px-2 py-1.5">
      {/* Grade sutil de monitor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />
      <svg viewBox="0 0 180 42" className="relative h-10 w-full" fill="none" aria-hidden="true">
        {rhythm === 'fv' && (
          <path
            d="M0 22 C4 12, 8 34, 13 18 C17 6, 22 36, 27 20 C31 10, 36 30, 41 15 C46 28, 51 8, 56 26 C61 14, 65 38, 71 19 C76 9, 81 31, 86 21 C91 11, 96 35, 102 17 C107 29, 112 7, 117 24 C122 14, 128 36, 133 20 C138 8, 143 32, 149 18 C154 28, 159 10, 165 25 C170 15, 175 30, 180 20"
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {rhythm === 'tvsp' && (
          <path
            d="M0 24 L8 8 L16 36 L24 8 L32 36 L40 8 L48 36 L56 8 L64 36 L72 8 L80 36 L88 8 L96 36 L104 8 L112 36 L120 8 L128 36 L136 8 L144 36 L152 8 L160 36 L168 8 L176 36 L180 22"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {rhythm === 'aesp' && (
          <path
            d="M0 26 L14 26 Q17 21 20 26 L26 26 L29 29 L33 7 L37 33 L40 26 L48 26 Q53 18 58 26 L78 26 Q81 21 84 26 L90 26 L93 29 L97 7 L101 33 L104 26 L112 26 Q117 18 122 26 L142 26 Q145 21 148 26 L154 26 L157 29 L161 7 L165 33 L168 26 L180 26"
            stroke={strokeColor}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {rhythm === 'assistolia' && (
          <path
            d="M0 22 L42 22 L46 21 L50 22 L118 22 L122 23 L126 22 L180 22"
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}

const RHYTHMS: { id: PcrRhythm; title: string; shockable: boolean; cue: string }[] = [
  { id: 'fv', title: 'FV', shockable: true, cue: 'Caótico, sem QRS definido' },
  { id: 'tvsp', title: 'TV sem pulso', shockable: true, cue: 'QRS largo e rápido, sem pulso' },
  { id: 'aesp', title: 'AESP', shockable: false, cue: 'Ritmo organizado, sem pulso' },
  { id: 'assistolia', title: 'Assistolia', shockable: false, cue: 'Linha reta. Confirmar antes' },
];

interface GuideAction {
  label: string;
  kind: PcrEventKind;
}
interface Guide {
  tag: string;
  tone: 'red' | 'amber' | 'cyan' | 'emerald';
  title: string;
  text: string;
  action?: GuideAction;
}

const DRUG_GUIDE: Record<PcrDrugDue, Guide> = {
  adrenaline: {
    tag: 'Medicação',
    tone: 'amber',
    title: 'Adrenalina 1 mg EV ou IO agora',
    text: 'Depois, 20 mL de SF 0,9% e elevar o membro. Repetir a cada 3–5 minutos. Não parar as compressões.',
    action: { label: 'Registrar adrenalina 1 mg', kind: 'adrenaline' },
  },
  'amiodarone-1': {
    tag: 'Medicação · após o 3º choque',
    tone: 'amber',
    title: 'Amiodarona 300 mg EV ou IO em bolus',
    text: 'Ou lidocaína 1–1,5 mg/kg EV no lugar dela. Não parar as compressões.',
    action: { label: 'Registrar amiodarona 300 mg', kind: 'amiodarone' },
  },
  'amiodarone-2': {
    tag: 'Medicação · após o 5º choque',
    tone: 'amber',
    title: 'Amiodarona 150 mg EV ou IO, segunda dose',
    text: 'É a última dose em bolus. Não parar as compressões.',
    action: { label: 'Registrar amiodarona 150 mg', kind: 'amiodarone' },
  },
};

function buildGuide(state: PcrState): Guide {
  if (state.phase === 'idle')
    return {
      tag: 'Início',
      tone: 'red',
      title: 'Comece as compressões e toque em iniciar',
      text: '100–120 por minuto, 5–6 cm, com retorno total do tórax. Oxigênio, monitor e acesso EV ou IO.',
      action: { label: 'Iniciar RCP', kind: 'start' },
    };
  if (state.phase === 'rosc')
    return {
      tag: 'RCE',
      tone: 'emerald',
      title: 'Paciente com pulso: cuidados pós-parada',
      text: 'Siga a lista abaixo e mantenha o monitor. Se o pulso sumir, reinicie a RCP.',
      action: { label: 'Parou de novo: reiniciar RCP *', kind: 'rearrest' },
    };
  if (state.phase === 'ended')
    return {
      tag: 'Encerrado',
      tone: 'cyan',
      title: 'Registro encerrado',
      text: 'Copie o resumo na aba Registro antes de reiniciar.',
    };
  if (state.shockPending)
    return {
      tag: `${RHYTHM_NAMES[state.rhythm!]} · chocável`,
      tone: 'red',
      title: `Dê o ${state.shocksThisArrest + 1}º choque agora`,
      text: 'Comprima até carregar. Afaste todos e o oxigênio, aplique o choque e volte a comprimir na hora, sem checar pulso.',
      action: { label: 'Registrar choque aplicado', kind: 'shock' },
    };
  if (state.awaitingRhythm)
    return state.rhythm === null
      ? {
          tag: 'Ritmo',
          tone: 'amber',
          title: 'Mantenha as compressões e veja o ritmo',
          text: 'Assim que o monitor estiver ligado, pare por até 10 segundos e toque no traçado igual.',
        }
      : {
          tag: 'Checar ritmo',
          tone: 'red',
          title: 'Pare até 10 segundos: ritmo e troca de compressor',
          text: 'Se o ritmo for organizado, cheque o pulso. Com pulso, toque em RCE. Sem pulso, escolha o ritmo.',
        };
  if (state.drugsDue.length > 0) return DRUG_GUIDE[state.drugsDue[0]];
  return {
    tag: `${RHYTHM_NAMES[state.rhythm!]} · ${state.shockable ? 'chocável' : 'não chocável'}`,
    tone: 'cyan',
    title: 'Mantenha a RCP até o fim do ciclo',
    text: state.advancedAirway
      ? 'Compressões sem parar e 1 ventilação a cada 6 segundos. Procure causas reversíveis.'
      : '30 compressões para 2 ventilações. Procure causas reversíveis.',
  };
}

const TONES: Record<Guide['tone'], { box: string; button: string }> = {
  red: { box: 'border-red-500/60 bg-red-500/10 dark:bg-red-950/50', button: 'bg-red-700 text-white hover:bg-red-600' },
  amber: { box: 'border-amber-500/60 bg-amber-500/10 dark:bg-amber-950/40', button: 'bg-amber-500 text-slate-950 hover:bg-amber-400' },
  cyan: { box: 'border-cyan-500/45 bg-cyan-500/10', button: 'bg-cyan-700 text-white hover:bg-cyan-600' },
  emerald: { box: 'border-emerald-500/60 bg-emerald-500/10 dark:bg-emerald-950/35', button: 'bg-emerald-700 text-white hover:bg-emerald-600' },
};

interface Confirmation {
  text: string;
  confirmLabel: string;
  run: () => void;
}

const controlClass =
  'flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-800 transition active:scale-[0.98] dark:border-slate-700 dark:text-slate-200';

type PcrView = 'conducao' | 'causas' | 'pos' | 'registro';

export function PcrModule({ session, record, undo, toggleCheck, clear }: PcrSessionApi) {
  const { events, checks } = session;
  const [view, setView] = useState<PcrView>('conducao');
  const [energy, setEnergy] = useState(ENERGIES[0]);
  const [soundOn, setSoundOn] = useState(true);
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'ok' | 'error'>('idle');

  const last = events[events.length - 1]?.kind;
  const live = events.length > 0 && last !== 'end';
  const now = useNow(live);
  const state = derivePcr(events, now);
  const running = state.phase === 'cpr';
  const guide = buildGuide(state);
  const labels = useMemo(() => describeEvents(events), [events]);
  useScreenAwake(running);

  const audio = useRef<AudioContext | null>(null);
  /** O navegador só libera som depois de um toque. */
  const unlockAudio = () => {
    try {
      audio.current ??= new AudioContext();
      if (audio.current.state !== 'running') void audio.current.resume();
    } catch {
      // Sem áudio, os avisos continuam na tela
    }
  };
  useEffect(() => () => void audio.current?.close(), []);

  const cycleLeftMs = CYCLE_MS - state.cycleElapsedMs;
  const warning = running && !state.shockPending && cycleLeftMs <= 10_000 && cycleLeftMs > 0;
  const cycleOver = running && !state.shockPending && state.rhythm !== null && cycleLeftMs <= 0;
  useEffect(() => {
    if (warning && soundOn) beep(audio.current, 740, 160, 0.16);
  }, [warning, soundOn]);
  useEffect(() => {
    if (cycleOver && soundOn) beep(audio.current, 1046, 400, 0.22);
  }, [cycleOver, soundOn]);
  useEffect(() => {
    if (!metronomeOn || !running) return;
    const timer = window.setInterval(() => beep(audio.current, 620, 45, 0.1), 60_000 / 110);
    return () => window.clearInterval(timer);
  }, [metronomeOn, running]);

  const act = (kind: PcrEventKind, detail?: string) => {
    unlockAudio();
    setConfirmation(null);
    record(kind, kind === 'shock' ? energy : detail);
    setView(kind === 'rosc' ? 'pos' : kind === 'end' ? 'registro' : 'conducao');
  };

  const sinceAdrenaline = state.lastAdrenalineAt === null ? null : now - state.lastAdrenalineAt;
  const giveAdrenaline = () => {
    const early = sinceAdrenaline !== null && sinceAdrenaline < ADRENALINE_MIN_MS;
    if (state.drugsDue.includes('adrenaline')) return act('adrenaline');
    setConfirmation({
      text: early
        ? `A última adrenalina foi há ${formatClock(sinceAdrenaline)}. O intervalo é de 3–5 minutos.`
        : state.rhythm === null
          ? 'O ritmo ainda não foi definido.'
          : 'Em ritmo chocável, a adrenalina entra após o 2º choque.',
      confirmLabel: 'Registrar mesmo assim',
      run: () => act('adrenaline'),
    });
  };
  const giveAntiarrhythmic = (kind: 'amiodarone' | 'lidocaine') => {
    if (state.shocksThisArrest >= 3) return act(kind);
    setConfirmation({
      text: 'O antiarrítmico entra após o 3º choque.',
      confirmLabel: 'Registrar mesmo assim',
      run: () => act(kind),
    });
  };

  const askStop = () =>
    setConfirmation({
      text: 'Parar os relógios e encerrar o atendimento? Se for engano, depois é só tocar em Continuar.',
      confirmLabel: 'Parar',
      run: () => act('end'),
    });
  /** Tira o encerramento: os relógios voltam pela hora real, como se não tivessem parado. */
  const resume = () => {
    unlockAudio();
    setConfirmation(null);
    undo();
    setView('conducao');
  };
  const askRestart = () =>
    setConfirmation({
      text: 'Reiniciar do zero? O registro desta parada será apagado e não dá para recuperar. Se precisar dele, copie o resumo antes.',
      confirmLabel: 'Apagar e reiniciar',
      run: () => {
        clear();
        setConfirmation(null);
        setView('conducao');
      },
    });

  const time = (at: number) =>
    new Date(at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const totalMs = state.startedAt === null ? 0 : (state.stoppedAt ?? now) - state.startedAt;

  const copySummary = async () => {
    const start = state.startedAt!;
    const text = [
      'RESUMO DO ATENDIMENTO À PCR',
      `Início: ${new Date(start).toLocaleDateString('pt-BR')} ${time(start)} · Duração: ${formatClock(totalMs)}`,
      `Choques: ${state.shocks} · Adrenalina: ${state.adrenaline} · Amiodarona: ${state.amiodarone} · Lidocaína: ${state.lidocaine}`,
      '',
      ...events.map((e, i) => `${time(e.at)} (+${formatClock(e.at - start)}) ${labels[i]}`),
      '',
      'Horários dos toques no app Veterano Med. Conferir antes de colar no prontuário.',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('ok');
    } catch {
      setCopyStatus('error');
    }
    window.setTimeout(() => setCopyStatus('idle'), 3000);
  };

  const otherDrugs = state.awaitingRhythm || state.shockPending ? state.drugsDue : state.drugsDue.slice(1);
  const chooseRhythm = state.awaitingRhythm;

  return (
    <section aria-label="Condução da PCR" className="space-y-4 pb-4">
      {/* Relógios */}
      <div className={`${cardClass} overflow-hidden`}>
        <div className="flex items-center justify-between gap-2 px-3.5 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <HeartPulse className={`h-6 w-6 shrink-0 text-red-600 dark:text-red-400 ${running ? 'animate-pulse' : ''}`} />
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Condução da PCR</h2>
              <p className={pageClass}>
                {state.startedAt === null
                  ? 'Adulto'
                  : `Adulto · início ${new Date(state.startedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} às ${time(state.startedAt).slice(0, 5)}`}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <ToggleButton
              on={metronomeOn}
              label="Metrônomo de 110 por minuto"
              onClick={() => {
                unlockAudio();
                setMetronomeOn((v) => !v);
              }}
            >
              <Activity className="h-4 w-4" />
              110
            </ToggleButton>
            <ToggleButton
              on={soundOn}
              label="Som dos avisos"
              onClick={() => {
                unlockAudio();
                setSoundOn((v) => !v);
              }}
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </ToggleButton>
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 text-center dark:divide-slate-800 dark:border-slate-800">
          <Clock label="Total" value={formatClock(totalMs)} />
          {state.phase === 'rosc' ? (
            <Clock label="Com pulso há" value={formatClock(now - state.stoppedAt!)} />
          ) : (
            <Clock
              label={cycleLeftMs < 0 && running ? 'Ciclo passou' : 'Ciclo'}
              value={running ? (cycleLeftMs < 0 ? `+${formatClock(-cycleLeftMs)}` : formatClock(Math.ceil(cycleLeftMs / 1000) * 1000)) : '02:00'}
              alert={running && cycleLeftMs <= 10_000}
            />
          )}
          <Clock
            label="Adrenalina há"
            value={sinceAdrenaline === null ? '--:--' : formatClock((state.stoppedAt ?? now) - state.lastAdrenalineAt!)}
            alert={running && sinceAdrenaline !== null && sinceAdrenaline >= ADRENALINE_MAX_MS}
          />
        </div>
        {events.length > 0 && (
          <div className="grid grid-cols-2 gap-2 border-t border-slate-200 p-2 dark:border-slate-800">
            {state.phase === 'ended' ? (
              <button type="button" onClick={resume} className={controlClass}>
                <Play className="h-4 w-4" />
                Continuar
              </button>
            ) : (
              <button type="button" onClick={askStop} className={controlClass}>
                <Square className="h-4 w-4" />
                Parar
              </button>
            )}
            <button type="button" onClick={askRestart} className={controlClass}>
              <RotateCcw className="h-4 w-4" />
              Reiniciar
            </button>
          </div>
        )}
      </div>

      {/* O que fazer agora */}
      <div className={`rounded-2xl border-2 p-4 ${TONES[guide.tone].box}`} aria-live="polite">
        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">{guide.tag}</p>
        <h3 className="mt-1 text-xl font-extrabold leading-snug text-slate-900 dark:text-white">{guide.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">{guide.text}</p>
        {otherDrugs.length > 0 && (
          <p className="mt-2 flex items-start gap-1.5 text-sm font-bold text-amber-800 dark:text-amber-300">
            <Syringe className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Também agora: {otherDrugs.map((d) => DRUG_GUIDE[d].title.replace(' agora', '')).join('; ')}</span>
          </p>
        )}
        {state.shockPending && (
          <label className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            Energia
            <select
              value={energy}
              onChange={(e) => setEnergy(e.target.value)}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-base dark:border-slate-700 dark:bg-slate-950"
            >
              {ENERGIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <span className="text-xs font-normal text-slate-700 dark:text-slate-300">
              Conforme o fabricante. Se não souber, carga máxima.
            </span>
          </label>
        )}
        {guide.action && (
          <button
            type="button"
            onClick={() => act(guide.action!.kind)}
            className={`mt-3 flex min-h-13 w-full items-center justify-center gap-2 rounded-xl px-4 text-base font-extrabold transition active:scale-[0.99] ${TONES[guide.tone].button}`}
          >
            {guide.action.kind === 'shock' ? <Zap className="h-5 w-5" /> : guide.action.kind === 'start' ? <Play className="h-5 w-5" /> : null}
            {guide.action.label}
          </button>
        )}
      </div>

      {/* Escolha do ritmo: só quando é hora de checar */}
      {chooseRhythm && (
        <div>
          <h3 className={`${titleClass} mb-2`}>Qual é o ritmo?</h3>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {RHYTHMS.map(({ id, title, shockable, cue }) => (
              <button
                key={id}
                type="button"
                onClick={() => act('rhythm', id)}
                className={`${cardClass} p-2.5 text-left transition hover:border-cyan-500 active:scale-[0.98]`}
              >
                <span className="block text-sm font-extrabold text-slate-900 dark:text-white">{title}</span>
                <span className={`mb-1.5 block text-xs font-bold ${shockable ? 'text-red-700 dark:text-red-400' : 'text-amber-800 dark:text-amber-400'}`}>
                  {shockable ? 'Chocável' : 'Não chocável'}
                </span>
                <EcgTrace rhythm={id} />
                <span className="mt-1.5 block text-xs text-slate-600 dark:text-slate-400">{cue}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {running && !chooseRhythm && state.rhythm === 'assistolia' && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-500/50 bg-amber-500/10 p-3 text-sm text-slate-800 dark:text-slate-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
          <p>
            <strong>Linha reta:</strong> confirme em menos de 10 segundos. Cheque cabos e conexões, aumente o ganho e mude a
            derivação. Pode ser FV fina. <span className={pageClass}>p. 45; SBC 2019</span>
          </p>
        </div>
      )}

      {running && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => act('rosc')}
            className="min-h-12 rounded-xl bg-emerald-700 px-3 text-sm font-extrabold text-white transition hover:bg-emerald-600"
          >
            Tem pulso (RCE)
          </button>
          <button
            type="button"
            disabled={chooseRhythm || state.shockPending}
            onClick={() => act('check')}
            className="min-h-12 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-800 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
          >
            Checar ritmo antes
          </button>
        </div>
      )}

      {/* Abas */}
      <div className="grid grid-cols-4 gap-1 rounded-2xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900" role="tablist">
        {(
          [
            ['conducao', 'Ações'],
            ['causas', 'Causas'],
            ['pos', 'Pós-RCE'],
            ['registro', 'Registro'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            onClick={() => setView(id)}
            className={`min-h-11 rounded-xl px-1 text-[13px] font-bold transition ${
              view === id ? 'bg-red-700 text-white' : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {view === 'conducao' && (
        <div className="space-y-2">
          <h3 className={titleClass}>Registrar</h3>
          <div className="grid grid-cols-2 gap-2">
            <ActionButton icon={Syringe} title="Adrenalina" dose="1 mg EV ou IO" count={state.adrenaline} disabled={!running} onClick={giveAdrenaline} />
            <ActionButton
              icon={Syringe}
              title="Amiodarona"
              dose={state.amiodarone === 0 ? '300 mg EV ou IO' : state.amiodarone === 1 ? '2ª dose: 150 mg' : 'Doses completas'}
              count={state.amiodarone}
              disabled={!running || !state.shockable || state.amiodarone >= 2 || state.lidocaine > 0}
              onClick={() => giveAntiarrhythmic('amiodarone')}
            />
            <ActionButton
              icon={Syringe}
              title="Lidocaína"
              dose={state.lidocaine === 0 ? '1–1,5 mg/kg, no lugar da amiodarona' : state.lidocaine === 1 ? '2ª dose: 0,5–0,75 mg/kg' : 'Doses completas'}
              count={state.lidocaine}
              disabled={!running || !state.shockable || state.lidocaine >= 2 || state.amiodarone > 0}
              onClick={() => giveAntiarrhythmic('lidocaine')}
            />
            <ActionButton
              icon={Wind}
              title="Via aérea avançada"
              dose={state.advancedAirway ? '1 ventilação a cada 6 s' : 'Tubo ou supraglótico'}
              count={state.advancedAirway ? 1 : 0}
              disabled={!running || state.advancedAirway}
              onClick={() => act('airway')}
            />
          </div>
          <p className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
            Amiodarona e lidocaína: só em FV ou TV sem pulso, após o 3º choque. Torsades: sulfato de magnésio 1–2 g EV em 10 mL
            de SG 5%, em 1 minuto. <span className={pageClass}>p. 36–38 · SBC 2019, p. 484</span>
          </p>
        </div>
      )}

      {view === 'causas' && (
        <div className="space-y-3">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            Toque para marcar como investigada. AESP com QRS estreito sugere causa mecânica; com QRS largo, metabólica.{' '}
            <span className={pageClass}>p. 45</span>
          </p>
          {REVERSIBLE_CAUSES.map(({ group, items }) => (
            <div key={group}>
              <h3 className={`${titleClass} mb-1.5`}>{group}</h3>
              <Checklist items={items} checks={checks} onToggle={toggleCheck} />
            </div>
          ))}
          <ControversyBox ids={['pcr-hipocalemia']} />
        </div>
      )}

      {view === 'pos' && (
        <div className="space-y-3">
          <Checklist items={POST_ROSC_CARE} checks={checks} onToggle={toggleCheck} />
          <ControversyBox ids={['pcr-nova-parada']} />
        </div>
      )}

      {view === 'registro' && (
        <div className="space-y-2.5">
          {events.length === 0 ? (
            <p className={`${cardClass} p-4 text-sm text-slate-600 dark:text-slate-400`}>
              Nada registrado. Fica salvo só neste aparelho, mesmo se você sair do app.
            </p>
          ) : (
            <>
              <button
                type="button"
                onClick={copySummary}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-700 px-4 text-sm font-extrabold text-white hover:bg-cyan-600"
              >
                {copyStatus === 'ok' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copyStatus === 'ok' ? 'Resumo copiado' : copyStatus === 'error' ? 'Não foi possível copiar' : 'Copiar resumo'}
              </button>
              <ol className={`${cardClass} divide-y divide-slate-200 dark:divide-slate-800`}>
                {events
                  .map((event, i) => (
                    <li key={`${event.at}-${i}`} className="flex items-baseline justify-between gap-3 px-3.5 py-2.5 text-sm">
                      <span className="font-semibold text-slate-900 dark:text-white">{labels[i]}</span>
                      <span className="shrink-0 text-xs tabular-nums text-slate-600 dark:text-slate-400">
                        {time(event.at)} · +{formatClock(event.at - state.startedAt!)}
                      </span>
                    </li>
                  ))
                  .reverse()}
              </ol>
              <p className="text-[13px] text-slate-600 dark:text-slate-400">
                Salvo só neste aparelho até você reiniciar. Não contém dados do paciente.
              </p>
            </>
          )}
        </div>
      )}

      {events.length > 1 && state.phase !== 'ended' && (
        <button
          type="button"
          onClick={undo}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
        >
          <Undo2 className="h-4 w-4 shrink-0" />
          <span className="truncate">Desfazer: {labels[labels.length - 1]}</span>
        </button>
      )}

      <ReferencesBox references={PCR_REFERENCES} />

      {confirmation && (
        <div role="alertdialog" aria-label={confirmation.text} className="fixed inset-x-0 bottom-0 z-50 p-3 pb-6 lg:pl-68">
          <div className="mx-auto max-w-md rounded-2xl border-2 border-amber-500 bg-white p-4 shadow-2xl dark:bg-slate-900">
            <p className="text-base font-bold text-slate-900 dark:text-white">{confirmation.text}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="min-h-12 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-800 dark:border-slate-700 dark:text-slate-200"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmation.run}
                className="min-h-12 rounded-xl bg-amber-500 px-3 text-sm font-extrabold text-slate-950"
              >
                {confirmation.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Clock({ label, value, alert = false }: { label: string; value: string; alert?: boolean }) {
  return (
    <div className={`px-1 py-2.5 ${alert ? 'bg-red-500/15' : ''}`}>
      <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</span>
      <span className={`block text-2xl font-black tabular-nums ${alert ? 'text-red-700 dark:text-red-400' : 'text-slate-900 dark:text-white'}`}>
        {value}
      </span>
    </div>
  );
}

function ToggleButton({ on, label, onClick, children }: { on: boolean; label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`flex h-11 min-w-11 items-center justify-center gap-1 rounded-xl border px-2 text-xs font-bold ${
        on
          ? 'border-cyan-600 bg-cyan-700 text-white'
          : 'border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'
      }`}
    >
      {children}
    </button>
  );
}

function ActionButton({ icon: Icon, title, dose, count, disabled, onClick }: { icon: typeof Zap; title: string; dose: string; count: number; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`${cardClass} flex min-h-16 items-center gap-2 p-3 text-left transition active:scale-[0.98] enabled:hover:border-cyan-500 disabled:opacity-50`}
    >
      <Icon className="h-5 w-5 shrink-0 text-cyan-700 dark:text-cyan-400" />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-extrabold text-slate-900 dark:text-white">{title}</span>
        <span className="block text-xs text-slate-600 dark:text-slate-400">{dose}</span>
      </span>
      {count > 0 && <span className="text-lg font-black tabular-nums text-slate-900 dark:text-white">{count}</span>}
    </button>
  );
}

function Checklist({ items, checks, onToggle }: { items: PcrItem[]; checks: string[]; onToggle: (id: string) => void }) {
  return (
    <div className="space-y-2">
      {items.map(({ id, title, clue, action, page }) => {
        const done = checks.includes(id);
        return (
          <button
            key={id}
            type="button"
            aria-pressed={done}
            onClick={() => onToggle(id)}
            className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left ${
              done ? 'border-emerald-600/50 bg-emerald-500/10' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <span
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                done ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-400 dark:border-slate-600'
              }`}
            >
              {done && <Check className="h-4 w-4" />}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-extrabold text-slate-900 dark:text-white">{title}</span>
              {clue && <span className="mt-0.5 block text-[13px] text-slate-600 dark:text-slate-400">Pista: {clue}</span>}
              <span className="mt-0.5 block text-sm leading-relaxed text-slate-800 dark:text-slate-200">{action}</span>
              <span className={pageClass}>{formatSource(page)}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
