import { useCallback, useEffect, useRef, useState } from 'react';
import {
  isBlank,
  isPersonalNotesKey,
  loadPersonalNotes,
  mergePersonalNotes,
  savePersonalNotes,
  type PersonalNote,
} from '../lib/personalNotes';

export function usePersonalNotes() {
  const [notes, setNotes] = useState<PersonalNote[]>(loadPersonalNotes);
  const [saveFailed, setSaveFailed] = useState(false);
  const current = useRef(notes);

  const commit = useCallback((next: PersonalNote[]) => {
    current.current = next;
    setNotes(next);
    const saved = savePersonalNotes(next);
    setSaveFailed(!saved);
    return saved;
  }, []);

  // Outra aba do navegador alterou as anotações
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!isPersonalNotesKey(e.key)) return;
      current.current = loadPersonalNotes();
      setNotes(current.current);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  /** Salva a cada tecla. A anotação só passa a existir quando tem texto; vazia, sai da lista. */
  const write = useCallback(
    (id: string, text: Pick<PersonalNote, 'title' | 'body'>) => {
      const now = new Date().toISOString();
      const existing = current.current.find((n) => n.id === id);
      const others = current.current.filter((n) => n.id !== id);
      if (isBlank(text)) commit(others);
      else commit([...others, { id, pinned: false, createdAt: now, ...existing, ...text, updatedAt: now }]);
    },
    [commit]
  );
  const togglePin = useCallback(
    (id: string) => commit(current.current.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))),
    [commit]
  );
  const remove = useCallback((id: string) => commit(current.current.filter((n) => n.id !== id)), [commit]);
  /** Quantas entraram, ou null se não deu para salvar. */
  const importNotes = useCallback(
    (incoming: PersonalNote[]): number | null => {
      const before = current.current;
      const { notes: merged, added } = mergePersonalNotes(before, incoming);
      if (added === 0) return 0;
      if (commit(merged)) return added;
      current.current = before;
      setNotes(before);
      return null;
    },
    [commit]
  );

  return { notes, saveFailed, write, togglePin, remove, importNotes };
}

export type PersonalNotesApi = ReturnType<typeof usePersonalNotes>;
