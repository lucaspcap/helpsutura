import { useCallback, useEffect, useState } from 'react';
import { EMPTY_SESSION, type PcrEventKind, type PcrSession } from '../lib/pcrSession';

const STORAGE_KEY = 'veteranomed.pcr.v1';

function load(): PcrSession {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null') as PcrSession | null;
    if (saved && Array.isArray(saved.events) && Array.isArray(saved.checks)) return saved;
  } catch {
    // Dado ilegível ou armazenamento bloqueado: começa vazio
  }
  return EMPTY_SESSION;
}

export function usePcrSession() {
  const [session, setSession] = useState<PcrSession>(load);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Sem armazenamento, o registro vale enquanto o app estiver aberto
    }
  }, [session]);

  const record = useCallback((kind: PcrEventKind, detail?: string) => {
    const at = Date.now();
    setSession((prev) => ({ ...prev, events: [...prev.events, { at, kind, detail }] }));
  }, []);
  /** Desfaz o último registro; o início só sai apagando tudo. */
  const undo = useCallback(
    () => setSession((prev) => (prev.events.length > 1 ? { ...prev, events: prev.events.slice(0, -1) } : prev)),
    []
  );
  const toggleCheck = useCallback(
    (id: string) =>
      setSession((prev) => ({
        ...prev,
        checks: prev.checks.includes(id) ? prev.checks.filter((c) => c !== id) : [...prev.checks, id],
      })),
    []
  );
  const clear = useCallback(() => setSession(EMPTY_SESSION), []);

  return { session, record, undo, toggleCheck, clear };
}

export type PcrSessionApi = ReturnType<typeof usePcrSession>;

/** Hora atual, atualizada enquanto `active` e assim que o app volta à tela. */
export function useNow(active: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    if (!active) return;
    const timer = window.setInterval(update, 250);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [active]);
  return now;
}
