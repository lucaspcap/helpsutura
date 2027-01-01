/** Anotações livres do app Notas. Ficam só neste aparelho, separadas das notas das fichas (lib/storage.ts). */
export interface PersonalNote {
  id: string;
  title: string;
  body: string;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'veteranomed.notes.v1';

export const isBlank = (note: Pick<PersonalNote, 'title' | 'body'>) => !note.title.trim() && !note.body.trim();

/** Valida o que vem do armazenamento ou de uma cópia colada. */
export function parsePersonalNote(value: unknown): PersonalNote | null {
  if (typeof value !== 'object' || value === null) return null;
  const { id, title, body, pinned, createdAt, updatedAt } = value as Record<string, unknown>;
  if (typeof id !== 'string' || !id || typeof title !== 'string' || typeof body !== 'string') return null;
  const date = (v: unknown) => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : new Date().toISOString());
  return { id, title, body, pinned: pinned === true, createdAt: date(createdAt), updatedAt: date(updatedAt) };
}

export function loadPersonalNotes(): PersonalNote[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.map(parsePersonalNote).filter((n): n is PersonalNote => n !== null) : [];
  } catch {
    return [];
  }
}

/** false se o aparelho não deixou salvar (modo privado, sem espaço). */
export function savePersonalNotes(notes: PersonalNote[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}

export const isPersonalNotesKey = (key: string | null) => key === null || key === STORAGE_KEY;

/** crypto.randomUUID não existe em aparelhos antigos. */
export const newNoteId = () => `n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** Fixadas primeiro; depois, a alterada por último. */
export const sortNotes = (notes: PersonalNote[]) =>
  [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt));

/** Sem título, usa a primeira linha do texto. */
export const noteTitle = (note: PersonalNote) =>
  note.title.trim() || note.body.trim().split('\n')[0].slice(0, 80) || 'Sem título';

/** Junta sem apagar: mesma anotação com texto diferente entra como outra. Repetir a cópia não duplica. */
export function mergePersonalNotes(current: PersonalNote[], incoming: PersonalNote[]) {
  const merged = [...current];
  for (const note of incoming) {
    if (isBlank(note) || merged.some((n) => n.title === note.title && n.body === note.body)) continue;
    merged.push(merged.some((n) => n.id === note.id) ? { ...note, id: newNoteId() } : note);
  }
  return { notes: merged, added: merged.length - current.length };
}
