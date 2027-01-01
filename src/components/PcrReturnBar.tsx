import { ChevronRight, HeartPulse } from 'lucide-react';
import { useNow } from '../hooks/usePcrSession';
import { CYCLE_MS, derivePcr, formatClock, type PcrEvent } from '../lib/pcrSession';

/** Aparece nas outras telas enquanto há uma PCR em andamento. */
export function PcrReturnBar({ events, onOpen }: { events: PcrEvent[]; onOpen: () => void }) {
  const now = useNow(true);
  const state = derivePcr(events, now);
  if (state.phase !== 'cpr') return null;
  const left = CYCLE_MS - state.cycleElapsedMs;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-40 px-3 lg:bottom-4 lg:pl-68">
      <button
        type="button"
        onClick={onOpen}
        className="pointer-events-auto mx-auto flex min-h-13 w-full max-w-md items-center gap-2.5 rounded-2xl bg-red-700 px-4 text-left text-white shadow-2xl"
      >
        <HeartPulse className="h-5 w-5 shrink-0" />
        <span className="flex-1 text-sm font-extrabold">
          PCR em andamento
          <span className="block text-xs font-semibold tabular-nums">
            {state.shockPending
              ? 'Choque pendente'
              : state.awaitingRhythm
                ? 'Hora de checar o ritmo'
                : `Próxima checagem em ${formatClock(left)}`}
          </span>
        </span>
        <span className="text-sm font-bold">Voltar</span>
        <ChevronRight className="h-4 w-4 shrink-0" />
      </button>
    </div>
  );
}
