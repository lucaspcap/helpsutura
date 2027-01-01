import { useEffect, useState } from 'react';
import { Check, NotebookPen, Star, Trash2 } from 'lucide-react';
import type { PersistableItemType } from '../data/types';

interface PersonalNoteBoxProps {
  itemType: PersistableItemType;
  itemId: string;
  isFavorite: boolean;
  note: string;
  onToggleFavorite: () => void;
  onSaveNote: (content: string) => void;
  compact?: boolean;
}

export function PersonalNoteBox({
  isFavorite,
  note,
  onToggleFavorite,
  onSaveNote,
  compact = false,
}: PersonalNoteBoxProps) {
  const [draft, setDraft] = useState(note);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    setDraft(note);
  }, [note]);

  const handleSave = () => {
    onSaveNote(draft);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

  const handleClear = () => {
    setDraft('');
    onSaveNote('');
  };

  const hasChanges = draft !== note;

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-950/70 ${
        compact ? 'p-3' : 'p-3.5'
      }`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <NotebookPen className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
          <span>Nota Pessoal (salva offline)</span>
        </div>

        <button
          type="button"
          onClick={onToggleFavorite}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition active:scale-95 ${
            isFavorite
              ? 'border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300'
              : 'border-slate-300 bg-white text-slate-600 hover:border-amber-400/60 hover:text-amber-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300'
          }`}
        >
          <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
          {isFavorite ? 'Favoritado' : 'Favoritar'}
        </button>
      </div>

      <textarea
        rows={compact ? 2 : 3}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          if (hasChanges) handleSave();
        }}
        placeholder="Ex: Protocolo do meu hospital, preferência do chefe de plantão... (LGPD: não insira nome, CPF ou prontuário de pacientes)"
        className="w-full resize-none rounded-lg border border-slate-200 bg-white p-2.5 text-base leading-relaxed sm:text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
      />

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {justSaved ? (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" /> Nota salva no dispositivo
            </span>
          ) : hasChanges ? (
            'Alterações pendentes...'
          ) : note ? (
            'Salva localmente neste aparelho'
          ) : (
            'Nenhuma nota registrada'
          )}
        </span>

        <div className="flex items-center gap-1.5">
          {draft.trim().length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Apagar nota"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-red-500/10 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400"
            >
              <Trash2 className="h-3 w-3" />
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={!hasChanges}
            className="rounded-lg bg-cyan-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
          >
            Salvar nota
          </button>
        </div>
      </div>
    </div>
  );
}
