import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  HeartPulse,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  Syringe,
  Volume2,
  VolumeX,
  Wind,
  Zap,
} from 'lucide-react';
import {
  PCR_REFERENCES,
  POST_ROSC_CHECKLIST,
  REVERSIBLE_CAUSES,
  type PcrRhythm,
} from '../data/pcr';
import { ReferencesBox } from './ReferencesBox';

interface PcrLogEvent {
  id: string;
  wallTime: string;
  elapsedSec: number;
  label: string;
  type: 'system' | 'rhythm' | 'shock' | 'drug' | 'airway' | 'rosc';
}

const CYCLE_DURATION_SEC = 120; // 2 minutos (AHA / USP)
const ADRENALINE_INTERVAL_SEC = 180; // 3 minutos (3–5 min AHA / USP)

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function nowWallTime(): string {
  return new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function playBeep(ctx: AudioContext | null, freq = 880, durationMs = 120, gainValue = 0.14) {
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.value = gainValue;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Silencioso se bloqueado
  }
}

/** Traçado ilustrativo de ECG estilo monitor cardíaco para reconhecimento imediato na sala vermelha */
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

const RHYTHM_CARDS: {
  id: PcrRhythm;
  title: string;
  tag: string;
  shockable: boolean;
  visualCue: string;
}[] = [
  {
    id: 'fv',
    title: 'FV (Fibrilação Ventricular)',
    tag: 'CHOCÁVEL',
    shockable: true,
    visualCue: 'Traçado caótico, irregular, sem QRS definido',
  },
  {
    id: 'tvsp',
    title: 'TV sem pulso',
    tag: 'CHOCÁVEL',
    shockable: true,
    visualCue: 'QRS largo, rápido e regular — SEM pulso',
  },
  {
    id: 'aesp',
    title: 'AESP',
    tag: 'NÃO CHOCÁVEL',
    shockable: false,
    visualCue: 'Ritmo organizado no monitor — SEM pulso',
  },
  {
    id: 'assistolia',
    title: 'Assistolia',
    tag: 'NÃO CHOCÁVEL',
    shockable: false,
    visualCue: 'Linha reta isoelétrica (checar CA-GA-DA)',
  },
];

export function PcrModule() {
  // Cronômetros
  const [isRunning, setIsRunning] = useState(false);
  const [totalSec, setTotalSec] = useState(0);
  const [cycleRemainingSec, setCycleRemainingSec] = useState(CYCLE_DURATION_SEC);
  const [cycleCount, setCycleCount] = useState(1);

  // Estado clínico da condução
  const [rhythm, setRhythm] = useState<PcrRhythm | null>(null);
  const [shockCount, setShockCount] = useState(0);
  const [shockEnergy, setShockEnergy] = useState<'200J (Bifásico)' | '360J (Monofásico)'>(
    '200J (Bifásico)'
  );
  const [adrenalineCount, setAdrenalineCount] = useState(0);
  const [lastAdrenalineSec, setLastAdrenalineSec] = useState<number | null>(null);
  const [amiodaroneCount, setAmiodaroneCount] = useState(0);
  const [lidocaineCount, setLidocaineCount] = useState(0);
  const [advancedAirway, setAdvancedAirway] = useState(false);
  const [roscAchieved, setRoscAchieved] = useState(false);

  // Áudio / Metrônomo
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [soundAlertsOn, setSoundAlertsOn] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Navegação interna e checklists
  const [activeSubTab, setActiveSubTab] = useState<'conducao' | '5h5t' | 'pos-pcr' | 'log'>('conducao');
  const [checkedCauses, setCheckedCauses] = useState<Record<string, boolean>>({});
  const [checkedRosc, setCheckedRosc] = useState<Record<string, boolean>>({});
  const [logs, setLogs] = useState<PcrLogEvent[]>([]);
  const [copiedLog, setCopiedLog] = useState(false);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const addLog = useCallback(
    (label: string, type: PcrLogEvent['type'], elapsedOverride?: number) => {
      setLogs((prev) => [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          wallTime: nowWallTime(),
          elapsedSec: elapsedOverride ?? totalSec,
          label,
          type,
        },
        ...prev,
      ]);
    },
    [totalSec]
  );

  // Tick 1s
  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setTotalSec((prev) => prev + 1);
      setCycleRemainingSec((prev) => {
        if (prev <= 1) {
          if (soundAlertsOn) playBeep(audioCtxRef.current, 1046, 280, 0.2);
          return 0;
        }
        if (prev === 11 && soundAlertsOn) {
          playBeep(audioCtxRef.current, 740, 140, 0.14);
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning, soundAlertsOn]);

  // Metrônomo 110 bpm
  useEffect(() => {
    if (!metronomeOn || !isRunning) return;
    const ctx = ensureAudioContext();
    const interval = window.setInterval(() => {
      playBeep(ctx, 620, 45, 0.09);
    }, 545);
    return () => window.clearInterval(interval);
  }, [metronomeOn, isRunning, ensureAudioContext]);

  const handleStartPause = () => {
    ensureAudioContext();
    if (!isRunning) {
      if (totalSec === 0 && logs.length === 0) {
        addLog('PCR iniciada — RCP de alta qualidade (100–120/min, 5–6 cm)', 'system', 0);
      } else {
        addLog('Cronômetro retomado', 'system');
      }
      setIsRunning(true);
    } else {
      setIsRunning(false);
      addLog('Cronômetro pausado', 'system');
    }
  };

  const handleNewCycle = () => {
    ensureAudioContext();
    setCycleRemainingSec(CYCLE_DURATION_SEC);
    setCycleCount((c) => c + 1);
    if (!isRunning) setIsRunning(true);
    addLog(`Início do Ciclo #${cycleCount + 1} (2:00 min) — troca de compressor`, 'system');
  };

  const handleSelectRhythm = (next: PcrRhythm) => {
    ensureAudioContext();
    if (!isRunning && totalSec === 0) setIsRunning(true);
    setRhythm(next);
    const names: Record<PcrRhythm, string> = {
      fv: 'Ritmo identificado: FV (Chocável)',
      tvsp: 'Ritmo identificado: TV sem pulso (Chocável)',
      aesp: 'Ritmo identificado: AESP (Não chocável)',
      assistolia: 'Ritmo identificado: Assistolia (Não chocável — checar linha reta)',
    };
    addLog(names[next], 'rhythm');
  };

  const handleShock = () => {
    ensureAudioContext();
    const nextShock = shockCount + 1;
    setShockCount(nextShock);
    setCycleRemainingSec(CYCLE_DURATION_SEC);
    if (!isRunning) setIsRunning(true);
    if (soundAlertsOn) playBeep(audioCtxRef.current, 1200, 180, 0.16);
    addLog(`Choque #${nextShock} administrado (${shockEnergy}) → RCP imediata 2 min`, 'shock');
  };

  const handleAdrenaline = () => {
    ensureAudioContext();
    const nextCount = adrenalineCount + 1;
    setAdrenalineCount(nextCount);
    setLastAdrenalineSec(totalSec);
    if (!isRunning) setIsRunning(true);
    addLog(`Adrenalina 1 mg EV/IO (#${nextCount}) + flush 20 mL SF 0,9%`, 'drug');
  };

  const handleAmiodarone = () => {
    const nextCount = amiodaroneCount + 1;
    setAmiodaroneCount(nextCount);
    const dose = nextCount === 1 ? '300 mg' : '150 mg';
    addLog(`Amiodarona ${dose} EV/IO bolus (#${nextCount})`, 'drug');
  };

  const handleLidocaine = () => {
    const nextCount = lidocaineCount + 1;
    setLidocaineCount(nextCount);
    const dose = nextCount === 1 ? '1–1,5 mg/kg' : '0,5–0,75 mg/kg';
    addLog(`Lidocaína ${dose} EV/IO (#${nextCount})`, 'drug');
  };

  const handleToggleAirway = () => {
    const next = !advancedAirway;
    setAdvancedAirway(next);
    if (next) {
      addLog('Via aérea avançada assegurada — 1 ventilação a cada 6s (10/min) + ETCO₂', 'airway');
    }
  };

  const handleRosc = () => {
    setIsRunning(false);
    setMetronomeOn(false);
    setRoscAchieved(true);
    addLog('RCE — Retorno da Circulação Espontânea! Iniciados cuidados pós-PCR.', 'rosc');
    setActiveSubTab('pos-pcr');
  };

  const handleResetAll = () => {
    setIsRunning(false);
    setMetronomeOn(false);
    setTotalSec(0);
    setCycleRemainingSec(CYCLE_DURATION_SEC);
    setCycleCount(1);
    setRhythm(null);
    setShockCount(0);
    setAdrenalineCount(0);
    setLastAdrenalineSec(null);
    setAmiodaroneCount(0);
    setLidocaineCount(0);
    setAdvancedAirway(false);
    setRoscAchieved(false);
    setCheckedCauses({});
    setCheckedRosc({});
    setLogs([]);
    setActiveSubTab('conducao');
  };

  const secSinceAdrenaline =
    lastAdrenalineSec !== null ? Math.max(0, totalSec - lastAdrenalineSec) : null;
  const adrenalineDue =
    secSinceAdrenaline !== null && secSinceAdrenaline >= ADRENALINE_INTERVAL_SEC;
  const isShockable = rhythm === 'fv' || rhythm === 'tvsp';

  // Motor de Decisão Guiada (Caminho do que fazer agora + botão de ação direta)
  const guidedStep = useMemo(() => {
    if (roscAchieved) {
      return {
        stepLabel: 'RCE ALCANÇADO',
        tone: 'emerald' as const,
        title: 'Paciente com pulso! Siga o Checklist Pós-PCR',
        instruction:
          'SatO₂ 92–98%, PAM ≥ 65 mmHg, ECG 12 derivações imediato e prevenção de febre (< 37,5 °C).',
        ctaLabel: 'Abrir Checklist Pós-PCR',
        ctaAction: () => setActiveSubTab('pos-pcr'),
      };
    }

    if (cycleRemainingSec === 0 && isRunning) {
      return {
        stepLabel: 'FIM DO CICLO DE 2:00 MIN',
        tone: 'red' as const,
        title: 'PARE < 10s · TROQUE COMPRESSOR · CHEQUE O RITMO',
        instruction:
          'Se ritmo organizado → checar pulso (se presente, toque em RCE). Se sem pulso → selecione o ritmo abaixo e reinicie ciclo 2:00.',
        ctaLabel: 'Iniciar Novo Ciclo 2:00',
        ctaAction: handleNewCycle,
      };
    }

    if (!rhythm) {
      return {
        stepLabel: 'PASSO 1 DE 3',
        tone: 'amber' as const,
        title: 'Inicie RCP imediata e toque no traçado igual ao monitor',
        instruction:
          'Compressões 100–120/min (5–6 cm, retorno total do tórax). Olhe o monitor e escolha o ritmo abaixo para o app guiar a conduta.',
        ctaLabel: isRunning ? null : 'Iniciar Cronômetro da PCR',
        ctaAction: isRunning ? null : handleStartPause,
      };
    }

    if (isShockable) {
      if (shockCount === 0) {
        return {
          stepLabel: 'CONDUTA IMEDIATA · RITMO CHOCÁVEL',
          tone: 'red' as const,
          title: `DESFIBRILAR AGORA (${shockEnergy})`,
          instruction:
            'Afaste todos da maca, aplique o 1º choque e reinicie RCP imediatamente por 2 minutos (não cheque pulso após o choque!).',
          ctaLabel: `⚡ Registrar 1º Choque (${shockEnergy})`,
          ctaAction: handleShock,
        };
      }
      if (shockCount >= 2 && adrenalineCount === 0) {
        return {
          stepLabel: 'APÓS 2º CHOQUE · DROGA',
          tone: 'amber' as const,
          title: 'Administrar Adrenalina 1 mg EV/IO agora',
          instruction:
            'Faça 1 mg EV/IO + flush 20 mL SF 0,9% (repetir a cada 3–5 min). Considere via aérea avançada.',
          ctaLabel: '💉 Registrar Adrenalina 1 mg',
          ctaAction: handleAdrenaline,
        };
      }
      if (shockCount >= 3 && amiodaroneCount === 0 && lidocaineCount === 0) {
        return {
          stepLabel: 'APÓS 3º CHOQUE · ANTIARRÍTMICO',
          tone: 'cyan' as const,
          title: 'FV/TV refratária: Amiodarona 300 mg EV bolus',
          instruction:
            'Administre Amiodarona 300 mg EV/IO (ou Lidocaína 1–1,5 mg/kg) e mantenha RCP de alta qualidade.',
          ctaLabel: '💊 Registrar Amiodarona 300 mg',
          ctaAction: handleAmiodarone,
        };
      }
      if (adrenalineDue) {
        return {
          stepLabel: 'INTERVALO DE 3 MIN ATINGIDO',
          tone: 'amber' as const,
          title: 'Nova dose de Adrenalina 1 mg EV/IO liberada',
          instruction: 'Administre 1 mg EV/IO + flush 20 mL SF 0,9% e continue investigando 5Hs/5Ts.',
          ctaLabel: `💉 Registrar Adrenalina #${adrenalineCount + 1}`,
          ctaAction: handleAdrenaline,
        };
      }
      return {
        stepLabel: `CICLO #${cycleCount} EM ANDAMENTO`,
        tone: 'cyan' as const,
        title: 'Mantenha RCP contínua até zerar os 2:00 min',
        instruction: advancedAirway
          ? 'Via aérea avançada ativa: 1 ventilação a cada 6s (10/min) sem pausar compressões. Revise 5Hs/5Ts.'
          : 'Sem via aérea avançada: 30 compressões : 2 ventilações. Revise 5Hs/5Ts enquanto aguarda o fim do ciclo.',
        ctaLabel: '🔍 Revisar 5Hs / 5Ts agora',
        ctaAction: () => setActiveSubTab('5h5t'),
      };
    }

    // NÃO CHOCÁVEL (AESP / ASSISTOLIA)
    if (adrenalineCount === 0) {
      return {
        stepLabel: 'NÃO CHOCAR · CONDUTA IMEDIATA',
        tone: 'red' as const,
        title: 'RCP imediata + Adrenalina 1 mg EV/IO O QUANTO ANTES',
        instruction:
          rhythm === 'assistolia'
            ? 'Cheque CA-GA-DA (Cabos, Ganho, Derivação). Em ritmo não chocável, a adrenalina precoce e buscar 5Hs/5Ts são prioridade!'
            : 'NÃO desfibrilar! Faça Adrenalina 1 mg EV/IO o mais rápido possível e investigue causas reversíveis (5Hs/5Ts).',
        ctaLabel: '💉 Registrar 1ª Adrenalina 1 mg',
        ctaAction: handleAdrenaline,
      };
    }
    if (adrenalineDue) {
      return {
        stepLabel: 'INTERVALO DE 3 MIN ATINGIDO',
        tone: 'amber' as const,
        title: 'Nova dose de Adrenalina 1 mg EV/IO liberada',
        instruction: 'Administre 1 mg EV/IO + flush 20 mL SF 0,9% e trate causas reversíveis (5Hs/5Ts).',
        ctaLabel: `💉 Registrar Adrenalina #${adrenalineCount + 1}`,
        ctaAction: handleAdrenaline,
      };
    }
    return {
      stepLabel: `NÃO CHOCÁVEL · CICLO #${cycleCount}`,
      tone: 'cyan' as const,
      title: 'Mantenha RCP 2:00 min e busque ativamente 5Hs / 5Ts',
      instruction:
        'AESP/Assistolia só reverte tratando a causa! Verifique hipovolemia, hipóxia, hipercalemia, pneumotórax, tamponamento e TEP.',
      ctaLabel: '🔍 Abrir Checklist 5Hs / 5Ts',
      ctaAction: () => setActiveSubTab('5h5t'),
    };
  }, [
    roscAchieved,
    cycleRemainingSec,
    isRunning,
    rhythm,
    isShockable,
    shockCount,
    shockEnergy,
    adrenalineCount,
    amiodaroneCount,
    lidocaineCount,
    adrenalineDue,
    cycleCount,
    advancedAirway,
  ]);

  const handleCopySummary = async () => {
    const ordered = [...logs].reverse();
    const lines = [
      `RESUMO DE ATENDIMENTO À PCR — VETERANO MED`,
      `Tempo total: ${formatClock(totalSec)} | Ciclos: ${cycleCount} | Choques: ${shockCount} | Adrenalinas: ${adrenalineCount} | Amiodarona: ${amiodaroneCount} | Lidocaína: ${lidocaineCount}`,
      `Desfecho: ${roscAchieved ? 'RCE (Retorno da Circulação Espontânea)' : 'Em andamento / Encerrado'}`,
      ``,
      `LINHA DO TEMPO:`,
      ...ordered.map((ev) => `[${ev.wallTime} | +${formatClock(ev.elapsedSec)}] ${ev.label}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedLog(true);
      window.setTimeout(() => setCopiedLog(false), 2200);
    } catch {
      // Silencioso
    }
  };

  const cycleProgressPct = ((CYCLE_DURATION_SEC - cycleRemainingSec) / CYCLE_DURATION_SEC) * 100;

  return (
    <section aria-label="Condução Interativa de PCR / ACLS" className="space-y-4">
      {/* 1. PAINEL DE CRONÔMETROS */}
      <div className="overflow-hidden rounded-2xl border border-red-500/35 bg-white shadow-md dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-gradient-to-r from-red-500/15 via-rose-500/8 to-transparent px-4 py-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <HeartPulse
              className={`h-5 w-5 text-red-600 dark:text-red-400 ${isRunning ? 'animate-pulse' : ''}`}
            />
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Condução Guiada de PCR (ACLS)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Ciclo #{cycleCount} · USP 13ª ed. Cap. 3 &amp; AHA 2020/2024
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                ensureAudioContext();
                setMetronomeOn((v) => !v);
              }}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition active:scale-95 ${
                metronomeOn
                  ? 'border-cyan-500 bg-cyan-500 text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {metronomeOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              110 bpm
            </button>
            <button
              type="button"
              onClick={() => setSoundAlertsOn((v) => !v)}
              className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                soundAlertsOn
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800'
              }`}
            >
              Bip {soundAlertsOn ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={handleResetAll}
              title="Reiniciar PCR"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 3 Relógios */}
        <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-800">
          <div className="p-2.5 text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total
            </span>
            <p className="mt-0.5 font-mono text-2xl font-black text-slate-900 dark:text-white">
              {formatClock(totalSec)}
            </p>
          </div>

          <div
            className={`p-2.5 text-center transition ${
              cycleRemainingSec <= 10 && isRunning ? 'bg-red-500/15' : ''
            }`}
          >
            <span className="block text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
              Ciclo 2:00
            </span>
            <p
              className={`mt-0.5 font-mono text-2xl font-black ${
                cycleRemainingSec === 0
                  ? 'animate-pulse text-red-600 dark:text-red-400'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {formatClock(cycleRemainingSec)}
            </p>
          </div>

          <div className={`p-2.5 text-center ${adrenalineDue ? 'bg-amber-500/15' : ''}`}>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Últ. Adrena
            </span>
            <p
              className={`mt-0.5 font-mono text-2xl font-black ${
                adrenalineDue
                  ? 'text-amber-600 dark:text-amber-300'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {secSinceAdrenaline !== null ? formatClock(secSinceAdrenaline) : '--:--'}
            </p>
          </div>
        </div>

        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800">
          <div
            className={`h-full transition-all duration-500 ${
              cycleRemainingSec <= 10 ? 'bg-red-500' : 'bg-cyan-500'
            }`}
            style={{ width: `${cycleProgressPct}%` }}
          />
        </div>

        {/* Controles principais */}
        <div className="grid grid-cols-3 gap-2 p-2.5">
          <button
            type="button"
            onClick={handleStartPause}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition active:scale-95 ${
              isRunning
                ? 'bg-amber-500 text-slate-950'
                : 'bg-red-600 text-white shadow-sm shadow-red-600/30 hover:bg-red-500'
            }`}
          >
            {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isRunning ? 'Pausar' : totalSec > 0 ? 'Retomar' : 'Iniciar PCR'}
          </button>

          <button
            type="button"
            onClick={handleNewCycle}
            className="flex items-center justify-center gap-1 rounded-xl border border-cyan-500/40 bg-cyan-500/12 py-2.5 text-xs font-bold text-cyan-800 transition hover:bg-cyan-500/20 active:scale-95 dark:text-cyan-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Ciclo 2:00
          </button>

          <button
            type="button"
            onClick={handleRosc}
            className="flex items-center justify-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/15 py-2.5 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-500/25 active:scale-95 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-4 w-4" />
            RCE (Pulso)
          </button>
        </div>
      </div>

      {/* 2. CARTÃO GIGANTE DE DECISÃO GUIADA ("FAÇA ISSO AGORA") */}
      <div
        className={`rounded-2xl border p-4 shadow-sm ${
          guidedStep.tone === 'red'
            ? 'border-red-500/60 bg-red-500/12 text-red-950 dark:bg-red-950/50 dark:text-red-50'
            : guidedStep.tone === 'amber'
              ? 'border-amber-500/60 bg-amber-500/12 text-amber-950 dark:bg-amber-950/40 dark:text-amber-50'
              : guidedStep.tone === 'emerald'
                ? 'border-emerald-500/60 bg-emerald-500/12 text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-50'
                : 'border-cyan-500/45 bg-cyan-500/10 text-slate-900 dark:text-slate-100'
        }`}
      >
        <span className="inline-block rounded-md bg-black/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider dark:bg-white/10">
          {guidedStep.stepLabel}
        </span>
        <h3 className="mt-1.5 text-base font-extrabold leading-snug">{guidedStep.title}</h3>
        <p className="mt-1 text-xs leading-relaxed opacity-90">{guidedStep.instruction}</p>

        {guidedStep.ctaLabel && guidedStep.ctaAction && (
          <button
            type="button"
            onClick={guidedStep.ctaAction}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold shadow-sm transition active:scale-[0.98] ${
              guidedStep.tone === 'red'
                ? 'bg-red-600 text-white hover:bg-red-500'
                : guidedStep.tone === 'amber'
                  ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                  : guidedStep.tone === 'emerald'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950'
            }`}
          >
            <span>{guidedStep.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Sub-abas */}
      <div className="grid grid-cols-4 gap-1 rounded-2xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
        {(
          [
            { id: 'conducao', label: 'Condução' },
            { id: '5h5t', label: '5Hs / 5Ts' },
            { id: 'pos-pcr', label: 'Pós-PCR' },
            { id: 'log', label: `Log (${logs.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubTab(tab.id)}
            className={`rounded-xl py-2 text-xs font-bold transition ${
              activeSubTab === tab.id
                ? 'bg-red-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ABA 1: CONDUÇÃO VISUAL */}
      {activeSubTab === 'conducao' && (
        <div className="space-y-4">
          {/* Seletor de Ritmo com ECG Visual de Exemplo */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Qual traçado está no monitor? (Toque no igual)
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {RHYTHM_CARDS.map((card) => {
                const active = rhythm === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelectRhythm(card.id)}
                    className={`rounded-2xl border p-3 text-left transition active:scale-[0.98] ${
                      active
                        ? card.shockable
                          ? 'border-red-500 bg-red-500/12 ring-2 ring-red-500/40'
                          : 'border-amber-500 bg-amber-500/12 ring-2 ring-amber-500/40'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {card.title}
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-black ${
                          card.shockable
                            ? 'bg-red-500/20 text-red-700 dark:text-red-300'
                            : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {card.tag}
                      </span>
                    </div>

                    {/* Exemplo visual do traçado ECG */}
                    <EcgTrace rhythm={card.id} />

                    <p className="mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      {card.visualCue}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Protocolo da Linha Reta automático em Assistolia */}
          {rhythm === 'assistolia' && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-500/45 bg-amber-500/10 p-3 text-xs text-amber-950 dark:bg-amber-950/35 dark:text-amber-100">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <strong className="text-amber-800 dark:text-amber-300">
                  Protocolo da Linha Reta (CA-GA-DA):{' '}
                </strong>
                1) Checar <strong>CA</strong>bos/eletrodos · 2) Aumentar <strong>GA</strong>nho do monitor · 3) Trocar <strong>D</strong>erivação (descartar FV fina).
              </div>
            </div>
          )}

          {/* Painel Rápido de Ações & Drogas */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Registrar Choque, Drogas &amp; Via Aérea
              </p>
              <button
                type="button"
                onClick={() =>
                  setShockEnergy((e) =>
                    e === '200J (Bifásico)' ? '360J (Monofásico)' : '200J (Bifásico)'
                  )
                }
                className="text-[11px] font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
              >
                Carga: {shockEnergy}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleShock}
                className="flex items-center justify-between rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2.5 text-left transition hover:bg-red-500/20 active:scale-[0.97]"
              >
                <div className="flex items-center gap-2">
                  <Zap className="h-4.5 w-4.5 text-red-600 dark:text-red-400" />
                  <div>
                    <span className="block text-xs font-extrabold text-slate-900 dark:text-white">
                      Choque
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {shockEnergy.split(' ')[0]}
                    </span>
                  </div>
                </div>
                <span className="rounded-md bg-red-600 px-2 py-0.5 text-xs font-black text-white">
                  #{shockCount}
                </span>
              </button>

              <button
                type="button"
                onClick={handleAdrenaline}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition active:scale-[0.97] ${
                  adrenalineDue
                    ? 'border-amber-500 bg-amber-500/20 ring-2 ring-amber-500/40'
                    : 'border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Syringe className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400" />
                  <div>
                    <span className="block text-xs font-extrabold text-slate-900 dark:text-white">
                      Adrenalina
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      1 mg EV/IO
                    </span>
                  </div>
                </div>
                <span className="rounded-md bg-amber-500 px-2 py-0.5 text-xs font-black text-slate-950">
                  #{adrenalineCount}
                </span>
              </button>

              <button
                type="button"
                onClick={handleAmiodarone}
                className="flex items-center justify-between rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3 py-2.5 text-left transition hover:bg-cyan-500/20 active:scale-[0.97]"
              >
                <div className="flex items-center gap-2">
                  <Syringe className="h-4.5 w-4.5 text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <span className="block text-xs font-extrabold text-slate-900 dark:text-white">
                      Amiodarona
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {amiodaroneCount === 0 ? '300 mg' : '150 mg'}
                    </span>
                  </div>
                </div>
                <span className="rounded-md bg-cyan-600 px-2 py-0.5 text-xs font-black text-white">
                  #{amiodaroneCount}
                </span>
              </button>

              <button
                type="button"
                onClick={handleLidocaine}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition hover:border-cyan-500/50 active:scale-[0.97] dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center gap-2">
                  <Syringe className="h-4.5 w-4.5 text-slate-500 dark:text-slate-400" />
                  <div>
                    <span className="block text-xs font-extrabold text-slate-900 dark:text-white">
                      Lidocaína
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lidocaineCount === 0 ? '1–1,5 mg/kg' : '0,5–0,75'}
                    </span>
                  </div>
                </div>
                <span className="rounded-md bg-slate-200 px-2 py-0.5 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  #{lidocaineCount}
                </span>
              </button>
            </div>

            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleToggleAirway}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  advancedAirway
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Wind className="h-4 w-4" />
                  Via Aérea Avançada
                </span>
                <span>{advancedAirway ? '1 vent / 6s' : '30:2'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSubTab('5h5t')}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <span className="flex items-center gap-1.5">
                  <Search className="h-4 w-4 text-cyan-500" />
                  Investigar 5Hs / 5Ts
                </span>
                <span>{Object.values(checkedCauses).filter(Boolean).length}/10</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ABA 2: 5Hs e 5Ts */}
      {activeSubTab === '5h5t' && (
        <div className="space-y-2.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Toque em cada causa reversível para marcar como investigada e ver a conduta imediata:
          </p>
          {REVERSIBLE_CAUSES.map((cause) => {
            const checked = Boolean(checkedCauses[cause.id]);
            return (
              <button
                key={cause.id}
                type="button"
                onClick={() =>
                  setCheckedCauses((prev) => ({ ...prev, [cause.id]: !prev[cause.id] }))
                }
                className={`w-full rounded-2xl border p-3.5 text-left transition ${
                  checked
                    ? 'border-emerald-500/40 bg-emerald-500/10 opacity-75'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-black ${
                        cause.group === '5H'
                          ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                          : 'bg-red-500/15 text-red-700 dark:text-red-300'
                      }`}
                    >
                      {cause.group}
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {cause.name}
                    </span>
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      checked
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <strong>Pista:</strong> {cause.clue}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                  <strong className="text-cyan-700 dark:text-cyan-400">Conduta:</strong> {cause.action}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* ABA 3: PÓS-PCR */}
      {activeSubTab === 'pos-pcr' && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
            <ClipboardCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            Checklist Pós-RCE (USP 13ª ed. Cap. 4 + AHA 2020/2024)
          </div>
          {POST_ROSC_CHECKLIST.map((item) => {
            const done = Boolean(checkedRosc[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCheckedRosc((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                  done
                    ? 'border-emerald-500/40 bg-emerald-500/10 opacity-80'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    done
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {done && <Check className="h-3.5 w-3.5" />}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ABA 4: LOG */}
      {activeSubTab === 'log' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Linha do tempo registrada automaticamente
            </p>
            <button
              type="button"
              onClick={handleCopySummary}
              disabled={logs.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-cyan-500 disabled:opacity-40 dark:bg-cyan-500 dark:text-slate-950"
            >
              {copiedLog ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedLog ? 'Copiado!' : 'Copiar p/ Prontuário'}
            </button>
          </div>

          {logs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Nenhum evento registrado ainda. Toque em <strong>Iniciar PCR</strong> ou escolha um ritmo na aba Condução.
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {logs.map((ev) => (
                <li key={ev.id} className="flex items-start gap-2.5 px-3.5 py-2.5 text-xs">
                  <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {ev.wallTime} · +{formatClock(ev.elapsedSec)}
                  </span>
                  <span className="font-medium text-slate-800 dark:text-slate-100">{ev.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Rodapé de Qualidade da RCP + Referências */}
      <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
        <p>
          <strong>Qualidade da RCP:</strong> 100–120 compressões/min, profundidade 5–6 cm, retorno total do tórax, minimizar interrupções (&lt; 10s) e evitar hiperventilação.
        </p>
      </div>

      <ReferencesBox references={PCR_REFERENCES} />
    </section>
  );
}
