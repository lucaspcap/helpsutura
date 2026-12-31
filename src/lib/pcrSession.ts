/**
 * Condução da PCR. A lista de eventos é a única fonte de verdade: relógios, contagens e
 * próximos passos são sempre calculados a partir dela e da hora do aparelho. Assim a tela
 * bloqueada, o app fechado ou a troca de aba não atrasam o tempo nem apagam o registro.
 */
export type PcrRhythm = 'fv' | 'tvsp' | 'aesp' | 'assistolia';

export type PcrEventKind =
  | 'start'
  | 'check'
  | 'rhythm'
  | 'shock'
  | 'adrenaline'
  | 'amiodarone'
  | 'lidocaine'
  | 'airway'
  | 'rosc'
  | 'rearrest'
  | 'end';

export interface PcrEvent {
  at: number;
  kind: PcrEventKind;
  /** Ritmo (kind 'rhythm') ou energia (kind 'shock'). */
  detail?: string;
}

export interface PcrSession {
  events: PcrEvent[];
  /** Itens marcados nas listas de causas e de cuidados pós-parada. */
  checks: string[];
}

export type PcrPhase = 'idle' | 'cpr' | 'rosc' | 'ended';
export type PcrDrugDue = 'adrenaline' | 'amiodarone-1' | 'amiodarone-2';

export interface PcrState {
  phase: PcrPhase;
  startedAt: number | null;
  /** Fim da contagem do tempo total: RCE ou encerramento. */
  stoppedAt: number | null;
  cycle: number;
  cycleElapsedMs: number;
  rhythm: PcrRhythm | null;
  shockable: boolean;
  shockPending: boolean;
  /** Hora de olhar o monitor: sem ritmo definido, ciclo completo ou checagem antecipada. */
  awaitingRhythm: boolean;
  shocks: number;
  /** Choques desde a última vez em que o paciente parou. */
  shocksThisArrest: number;
  adrenaline: number;
  lastAdrenalineAt: number | null;
  amiodarone: number;
  lidocaine: number;
  advancedAirway: boolean;
  drugsDue: PcrDrugDue[];
}

export const CYCLE_MS = 2 * 60_000;
export const ADRENALINE_MIN_MS = 3 * 60_000;
export const ADRENALINE_MAX_MS = 5 * 60_000;
export const EMPTY_SESSION: PcrSession = { events: [], checks: [] };

export const isShockable = (rhythm: PcrRhythm | null) => rhythm === 'fv' || rhythm === 'tvsp';

export function derivePcr(events: PcrEvent[], now: number): PcrState {
  let phase: PcrPhase = 'idle';
  let startedAt: number | null = null;
  let stoppedAt: number | null = null;
  let cycle = 0;
  let cycleStart = now;
  let rhythm: PcrRhythm | null = null;
  let shockPending = false;
  let checking = false;
  let shocks = 0;
  let shocksThisArrest = 0;
  let adrenaline = 0;
  let adrenalineThisArrest = 0;
  let lastAdrenalineAt: number | null = null;
  let amiodarone = 0;
  let lidocaine = 0;
  let advancedAirway = false;

  for (const event of events) {
    switch (event.kind) {
      case 'start':
        phase = 'cpr';
        startedAt = event.at;
        cycleStart = event.at;
        cycle = 1;
        break;
      case 'check':
        checking = true;
        break;
      case 'rhythm':
        rhythm = event.detail as PcrRhythm;
        checking = false;
        shockPending = isShockable(rhythm);
        // No ritmo chocável, o novo ciclo só começa depois do choque
        if (!shockPending) {
          cycleStart = event.at;
          cycle++;
        }
        break;
      case 'shock':
        shocks++;
        shocksThisArrest++;
        shockPending = false;
        cycleStart = event.at;
        cycle++;
        break;
      case 'adrenaline':
        adrenaline++;
        adrenalineThisArrest++;
        lastAdrenalineAt = event.at;
        break;
      case 'amiodarone':
        amiodarone++;
        break;
      case 'lidocaine':
        lidocaine++;
        break;
      case 'airway':
        advancedAirway = true;
        break;
      case 'rosc':
        phase = 'rosc';
        stoppedAt = event.at;
        break;
      case 'rearrest':
        phase = 'cpr';
        stoppedAt = null;
        rhythm = null;
        checking = false;
        shockPending = false;
        shocksThisArrest = 0;
        adrenalineThisArrest = 0;
        cycleStart = event.at;
        cycle++;
        break;
      case 'end':
        phase = 'ended';
        stoppedAt = stoppedAt ?? event.at;
        break;
    }
  }

  const cycleElapsedMs = Math.max(0, now - cycleStart);
  const shockable = isShockable(rhythm);
  const running = phase === 'cpr';
  const awaitingRhythm =
    running && !shockPending && (rhythm === null || checking || cycleElapsedMs >= CYCLE_MS);

  const drugsDue: PcrDrugDue[] = [];
  if (running && rhythm !== null) {
    // Livro da FMUSP, p. 38: não chocável, o mais cedo possível; chocável, após o 2º choque
    const adrenalineIndicated = !shockable || shocksThisArrest >= 2 || adrenalineThisArrest > 0;
    const intervalDone = lastAdrenalineAt === null || now - lastAdrenalineAt >= ADRENALINE_MIN_MS;
    if (adrenalineIndicated && intervalDone) drugsDue.push('adrenaline');
    if (shockable && lidocaine === 0) {
      if (amiodarone === 0 && shocksThisArrest >= 3) drugsDue.push('amiodarone-1');
      if (amiodarone === 1 && shocksThisArrest >= 5) drugsDue.push('amiodarone-2');
    }
  }

  return {
    phase,
    startedAt,
    stoppedAt,
    cycle,
    cycleElapsedMs,
    rhythm,
    shockable,
    shockPending,
    awaitingRhythm,
    shocks,
    shocksThisArrest,
    adrenaline,
    lastAdrenalineAt,
    amiodarone,
    lidocaine,
    advancedAirway,
    drugsDue,
  };
}

export function formatClock(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');
  const hours = Math.floor(total / 3600);
  const rest = `${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
  return hours > 0 ? `${hours}:${rest}` : rest;
}

export const RHYTHM_NAMES: Record<PcrRhythm, string> = {
  fv: 'FV',
  tvsp: 'TV sem pulso',
  aesp: 'AESP',
  assistolia: 'Assistolia',
};

/** Texto de cada evento, com a ordem da dose ou do choque. */
export function describeEvents(events: PcrEvent[]): string[] {
  const count: Partial<Record<PcrEventKind, number>> = {};
  return events.map(({ kind, detail }) => {
    const n = (count[kind] = (count[kind] ?? 0) + 1);
    switch (kind) {
      case 'start':
        return 'Início da RCP';
      case 'check':
        return 'Checagem de ritmo antecipada';
      case 'rhythm':
        return `Ritmo: ${RHYTHM_NAMES[detail as PcrRhythm]}`;
      case 'shock':
        return `${n}º choque (${detail})`;
      case 'adrenaline':
        return `Adrenalina 1 mg EV/IO (${n}ª dose)`;
      case 'amiodarone':
        return `Amiodarona ${n === 1 ? '300' : '150'} mg EV/IO (${n}ª dose)`;
      case 'lidocaine':
        return `Lidocaína ${n === 1 ? '1–1,5' : '0,5–0,75'} mg/kg EV (${n}ª dose)`;
      case 'airway':
        return 'Via aérea avançada';
      case 'rosc':
        return 'Retorno da circulação espontânea (RCE)';
      case 'rearrest':
        return 'Nova parada: RCP reiniciada';
      case 'end':
        return 'Registro encerrado';
    }
  });
}
