import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, Copy, NotebookPen, Pin, Plus, Search, Trash2, TriangleAlert } from 'lucide-react';
import type { PersonalNotesApi } from '../hooks/usePersonalNotes';
import { newNoteId, noteTitle, sortNotes, type PersonalNote } from '../lib/personalNotes';
import { normalizeText } from '../lib/search';

interface NotesModuleProps extends PersonalNotesApi {
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
}

const fieldClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400';
const toolClass =
  'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-800 transition active:scale-95 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200';

function formatWhen(iso: string): string {
  const date = new Date(iso);
  const time = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return date.toDateString() === new Date().toDateString()
    ? `hoje, ${time}`
    : `${date.toLocaleDateString('pt-BR')}, ${time}`;
}

export function NotesModule({ notes, saveFailed, write, togglePin, remove, selectedId, onSelect, onClose }: NotesModuleProps) {
  const [query, setQuery] = useState('');
  const visible = useMemo(() => {
    const words = normalizeText(query).split(/\s+/).filter(Boolean);
    return sortNotes(notes).filter((note) => {
      const text = normalizeText(`${note.title} ${note.body}`);
      return words.every((word) => text.includes(word));
    });
  }, [notes, query]);

  const startNew = () => {
    setQuery('');
    onSelect(newNoteId());
  };

  return (
    <section aria-label="Notas" className="lg:grid lg:grid-cols-[20rem_1fr] lg:items-start lg:gap-5">
      <div className={selectedId ? 'hidden lg:block' : ''}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Notas</h2>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-cyan-700 px-4 text-sm font-bold text-white transition active:scale-95 dark:bg-cyan-400 dark:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            Nova nota
          </button>
        </div>

        {notes.length > 0 && (
          <label className="relative mb-3 block">
            <span className="sr-only">Buscar nas notas</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar nas notas"
              className={`${fieldClass} min-h-11 !pl-9`}
            />
          </label>
        )}

        {notes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
            <NotebookPen className="mx-auto mb-2 h-7 w-7 text-cyan-700 dark:text-cyan-400" />
            Nenhuma nota ainda. Toque em "Nova nota" para começar.
          </div>
        ) : visible.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-600 dark:text-slate-400">Nenhuma nota com esse texto.</p>
        ) : (
          <ul className="space-y-2">
            {visible.map((note) => (
              <li key={note.id}>
                <button
                  type="button"
                  onClick={() => onSelect(note.id)}
                  aria-current={note.id === selectedId ? 'true' : undefined}
                  className={`block w-full rounded-2xl border p-3.5 text-left transition active:scale-[0.99] ${
                    note.id === selectedId
                      ? 'border-cyan-600 bg-cyan-500/10 dark:border-cyan-400'
                      : 'border-slate-200 bg-white hover:border-cyan-500/60 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <span className="flex items-start gap-2">
                    <span className="min-w-0 flex-1 truncate text-base font-bold text-slate-900 dark:text-white">
                      {noteTitle(note)}
                    </span>
                    {note.pinned && (
                      <Pin aria-label="Fixada" className="mt-1 h-4 w-4 shrink-0 fill-current text-amber-600 dark:text-amber-400" />
                    )}
                  </span>
                  {note.title.trim() && note.body.trim() && (
                    <span className="mt-0.5 line-clamp-2 break-words text-sm text-slate-600 dark:text-slate-400">{note.body}</span>
                  )}
                  <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{formatWhen(note.updatedAt)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
          Ficam só neste aparelho. Para guardar uma cópia, abra Atualizações.
        </p>
      </div>

      {selectedId ? (
        <NoteEditor
          key={selectedId}
          id={selectedId}
          note={notes.find((n) => n.id === selectedId)}
          saveFailed={saveFailed}
          onWrite={write}
          onTogglePin={togglePin}
          onRemove={(id) => {
            remove(id);
            onClose();
          }}
          onClose={onClose}
        />
      ) : (
        <div className="hidden min-h-80 items-center justify-center rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-600 lg:flex dark:border-slate-700 dark:text-slate-400">
          Escolha uma nota ou crie uma nova.
        </div>
      )}
    </section>
  );
}

interface NoteEditorProps {
  id: string;
  /** undefined: ainda não tem texto, portanto não foi criada. */
  note: PersonalNote | undefined;
  saveFailed: boolean;
  onWrite: PersonalNotesApi['write'];
  onTogglePin: (id: string) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}

function NoteEditor({ id, note, saveFailed, onWrite, onTogglePin, onRemove, onClose }: NoteEditorProps) {
  const [confirming, setConfirming] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const titleRef = useRef<HTMLInputElement>(null);
  const isNew = useRef(!note);
  const title = note?.title ?? '';
  const body = note?.body ?? '';

  useEffect(() => {
    if (isNew.current) titleRef.current?.focus();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText([title.trim(), body].filter(Boolean).join('\n\n'));
      setCopyStatus('ok');
    } catch {
      setCopyStatus('error');
    }
    window.setTimeout(() => setCopyStatus('idle'), 2500);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={onClose} className={`${toolClass} mr-auto lg:hidden`}>
          <ChevronLeft className="h-4 w-4" />
          Notas
        </button>
        <button type="button" disabled={!note} aria-pressed={note?.pinned ?? false} onClick={() => onTogglePin(id)} className={toolClass}>
          <Pin className={`h-4 w-4 ${note?.pinned ? 'fill-current text-amber-600 dark:text-amber-400' : ''}`} />
          {note?.pinned ? 'Fixada' : 'Fixar'}
        </button>
        <button type="button" disabled={!note} onClick={copy} aria-label="Copiar nota" className={toolClass}>
          {copyStatus === 'ok' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
        <button type="button" disabled={!note} onClick={() => setConfirming(true)} aria-label="Apagar nota" className={`${toolClass} !text-red-700 dark:!text-red-400`}>
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <input
        ref={titleRef}
        value={title}
        onChange={(e) => onWrite(id, { title: e.target.value, body })}
        aria-label="Título"
        placeholder="Título"
        maxLength={200}
        className={`${fieldClass} mb-2 min-h-12 !text-lg font-bold`}
      />
      <textarea
        value={body}
        onChange={(e) => onWrite(id, { title, body: e.target.value })}
        aria-label="Texto da nota"
        placeholder="Escreva aqui"
        className={`${fieldClass} min-h-[45dvh] py-3 leading-relaxed [field-sizing:content]`}
      />

      {saveFailed ? (
        <p role="alert" className="mt-2 flex items-start gap-2 rounded-xl border border-red-500/50 bg-red-500/10 p-3 text-sm font-semibold text-red-900 dark:text-red-100">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Não foi salva: o aparelho está sem espaço ou em modo privado. Copie o texto antes de sair.
        </p>
      ) : (
        <p role="status" className="mt-2 text-[13px] text-slate-600 dark:text-slate-400">
          {copyStatus === 'ok'
            ? 'Nota copiada.'
            : copyStatus === 'error'
              ? 'Não foi possível copiar.'
              : note
                ? `Salva neste aparelho: ${formatWhen(note.updatedAt)}`
                : 'Salva sozinha enquanto você escreve.'}
        </p>
      )}
      <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-400">
        Não escreva nome, CPF ou outros dados que identifiquem pacientes.
      </p>

      {confirming && (
        <div role="alertdialog" aria-label="Apagar esta nota?" className="fixed inset-x-0 bottom-0 z-50 p-3 pb-6 lg:pl-68">
          <div className="mx-auto max-w-md rounded-2xl border-2 border-red-600 bg-white p-4 shadow-2xl dark:bg-slate-900">
            <p className="text-base font-bold text-slate-900 dark:text-white">Apagar esta nota? Não dá para recuperar.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" autoFocus onClick={() => setConfirming(false)} className={toolClass}>
                Cancelar
              </button>
              <button type="button" onClick={() => onRemove(id)} className="min-h-11 rounded-xl bg-red-700 px-3 text-sm font-extrabold text-white">
                Apagar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
