import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  Clock,
  Layers,
  Lightbulb,
  NotebookPen,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { SURGICAL_THREADS } from '../data/threads';
import type { PersistableItemType } from '../data/types';
import { PersonalNoteBox } from './PersonalNoteBox';
import { ReferencesBox } from './ReferencesBox';

type ThreadFilter =
  | 'todos'
  | 'absorvivel'
  | 'inabsorvivel'
  | 'monofilamentar'
  | 'multifilamentar'
  | 'favoritos';

interface ThreadsModuleProps {
  highlightedThreadId: string | null;
  onClearHighlight: () => void;
  isFavorite: (type: PersistableItemType, id: string) => boolean;
  toggleFavorite: (type: PersistableItemType, id: string) => void;
  getNote: (type: PersistableItemType, id: string) => string;
  saveNote: (type: PersistableItemType, id: string, content: string) => void;
}

const FILTER_OPTIONS: { id: ThreadFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'absorvivel', label: 'Absorvíveis' },
  { id: 'inabsorvivel', label: 'Inabsorvíveis' },
  { id: 'monofilamentar', label: 'Monofilamentar' },
  { id: 'multifilamentar', label: 'Multifilamentar' },
  { id: 'favoritos', label: '★ Favoritos' },
];

export function ThreadsModule({
  highlightedThreadId,
  onClearHighlight,
  isFavorite,
  toggleFavorite,
  getNote,
  saveNote,
}: ThreadsModuleProps) {
  const [filter, setFilter] = useState<ThreadFilter>('todos');
  const [expandedId, setExpandedId] = useState<string | null>(highlightedThreadId ?? 'nylon');

  useEffect(() => {
    if (highlightedThreadId) {
      setFilter('todos');
      setExpandedId(highlightedThreadId);
      const el = document.getElementById(`thread-card-${highlightedThreadId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      onClearHighlight();
    }
  }, [highlightedThreadId, onClearHighlight]);

  const filteredThreads = useMemo(() => {
    return SURGICAL_THREADS.filter((t) => {
      if (filter === 'todos') return true;
      if (filter === 'absorvivel') return t.absorption === 'absorvivel';
      if (filter === 'inabsorvivel') return t.absorption === 'inabsorvivel';
      if (filter === 'monofilamentar') return t.structure === 'monofilamentar';
      if (filter === 'multifilamentar') return t.structure === 'multifilamentar';
      if (filter === 'favoritos') return isFavorite('thread', t.id);
      return true;
    });
  }, [filter, isFavorite]);

  return (
    <section aria-label="Guia Rápido de Fios Cirúrgicos">
      <div className="mb-3">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Guia Rápido de Fios Cirúrgicos
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Compare força tênsil, absorção e planos cirúrgicos em segundos.
        </p>
      </div>

      {/* Filtros rápidos no topo */}
      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1 lg:flex-wrap">
        {FILTER_OPTIONS.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                active
                  ? 'border-cyan-500 bg-cyan-500 text-slate-950 shadow-xs dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Lista de cards expansíveis */}
      {filteredThreads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Nenhum fio encontrado neste filtro.
        </div>
      ) : (
        <div className="space-y-2.5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-4 lg:space-y-0">
          {filteredThreads.map((thread) => {
            const isExpanded = expandedId === thread.id;
            const fav = isFavorite('thread', thread.id);
            const note = getNote('thread', thread.id);
            const hasNote = note.trim().length > 0;
            const isAbsorbable = thread.absorption === 'absorvivel';

            return (
              <article
                key={thread.id}
                id={`thread-card-${thread.id}`}
                className={`overflow-hidden rounded-2xl border transition ${
                  isExpanded
                    ? 'border-cyan-500/50 bg-white shadow-md dark:border-cyan-400/40 dark:bg-slate-900'
                    : 'border-slate-200/90 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                {/* Cabeçalho clicável */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : thread.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-3 p-3.5 text-left"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                        {thread.name}
                      </h3>
                      {fav && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                      {hasNote && (
                        <NotebookPen className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                      )}
                    </div>

                    {/* Badges de classificação */}
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${
                          isAbsorbable
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        }`}
                      >
                        {isAbsorbable ? 'Absorvível' : 'Inabsorvível'}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {thread.structure === 'monofilamentar'
                          ? 'Monofilamentar'
                          : 'Multifilamentar'}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-400">
                        {thread.origin === 'sintetico' ? 'Sintético' : 'Natural'}
                      </span>
                    </div>

                    {/* Planos indicados visíveis mesmo colapsado */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
                      <Layers className="mr-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      <span className="font-medium">{thread.indicatedPlanes.join(' · ')}</span>
                    </div>
                  </div>

                  <div
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition dark:bg-slate-800 dark:text-slate-400 ${
                      isExpanded ? 'rotate-180 bg-cyan-500/15 text-cyan-600 dark:text-cyan-400' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Conteúdo expandido */}
                {isExpanded && (
                  <div className="space-y-3 border-t border-slate-100 px-3.5 pt-3 pb-4 dark:border-slate-800">
                    {/* Métricas chave */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/70">
                        <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Força Tênsil
                        </div>
                        <p className="mt-1 text-[13px] font-medium leading-snug text-slate-800 dark:text-slate-100">
                          {thread.tensileStrengthRetention}
                        </p>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/70">
                        <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          <Clock className="h-3.5 w-3.5" />
                          Absorção Total
                        </div>
                        <p className="mt-1 text-[13px] font-medium leading-snug text-slate-800 dark:text-slate-100">
                          {thread.totalAbsorptionTime}
                        </p>
                      </div>
                    </div>

                    {/* Características secundárias */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-slate-100/80 px-2.5 py-2 dark:bg-slate-800/60">
                        <span className="block text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Reatividade tecidual
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {thread.tissueReactivity}
                        </span>
                      </div>
                      <div className="rounded-lg bg-slate-100/80 px-2.5 py-2 dark:bg-slate-800/60">
                        <span className="block text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Segurança do nó
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {thread.knotSecurity}
                        </span>
                      </div>
                    </div>

                    <div className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                      <p>{thread.clinicalSummary}</p>
                      <p className="mt-1.5">
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          Calibres usuais:{' '}
                        </span>
                        {thread.typicalGauges}
                      </p>
                    </div>

                    {/* Dica */}
                    <div className="flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-2.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <span className="font-bold text-emerald-700 dark:text-emerald-300">
                          Dica prática:{' '}
                        </span>
                        {thread.pearl}
                      </div>
                    </div>

                    {/* Alerta se existir */}
                    {thread.caution && (
                      <div className="flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-2.5 text-[13px] leading-relaxed text-amber-950 dark:bg-amber-950/35 dark:text-amber-100">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                          <span className="font-bold text-amber-800 dark:text-amber-300">
                            Atenção:{' '}
                          </span>
                          {thread.caution}
                        </div>
                      </div>
                    )}

                    {/* Referências médicas do fio */}
                    <ReferencesBox references={thread.references} />

                    {/* Nota pessoal & Favoritar */}
                    <PersonalNoteBox
                      itemType="thread"
                      itemId={thread.id}
                      isFavorite={fav}
                      note={note}
                      onToggleFavorite={() => toggleFavorite('thread', thread.id)}
                      onSaveNote={(content) => saveNote('thread', thread.id, content)}
                      compact
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
