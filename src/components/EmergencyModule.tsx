import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  HeartPulse,
  NotebookPen,
  OctagonAlert,
  Star,
  Syringe,
  X,
} from 'lucide-react';
import {
  EMERGENCY_PROTOCOLS,
  type EmergencyCategory,
  type EmergencyProtocol,
} from '../data/emergency';
import type { PersistableItemType } from '../data/types';
import { PersonalNoteBox } from './PersonalNoteBox';
import { ReferencesBox } from './ReferencesBox';

type CategoryFilter = 'todos' | EmergencyCategory | 'favoritos';

interface EmergencyModuleProps {
  isFavorite: (type: PersistableItemType, id: string) => boolean;
  toggleFavorite: (type: PersistableItemType, id: string) => void;
  getNote: (type: PersistableItemType, id: string) => string;
  saveNote: (type: PersistableItemType, id: string, content: string) => void;
}

const CATEGORY_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'todos', label: 'Todos (8)' },
  { id: 'via-aerea-pcr', label: 'Via Aérea & PCR' },
  { id: 'choque-sepse', label: 'Choque & Sepse' },
  { id: 'cardio-metab', label: 'Cardio & Metabólico' },
];

export function EmergencyModule({
  isFavorite,
  toggleFavorite,
  getNote,
  saveNote,
}: EmergencyModuleProps) {
  const [filter, setFilter] = useState<CategoryFilter>('todos');
  const [activeId, setActiveId] = useState<string | null>(null);

  const favCount = useMemo(
    () => EMERGENCY_PROTOCOLS.filter((p) => isFavorite('protocol', p.id)).length,
    [isFavorite]
  );

  const visibleProtocols = useMemo(() => {
    if (filter === 'todos') return EMERGENCY_PROTOCOLS;
    if (filter === 'favoritos') {
      return EMERGENCY_PROTOCOLS.filter((p) => isFavorite('protocol', p.id));
    }
    return EMERGENCY_PROTOCOLS.filter((p) => p.category === filter);
  }, [filter, isFavorite]);

  const activeProtocol: EmergencyProtocol | null = useMemo(
    () => EMERGENCY_PROTOCOLS.find((p) => p.id === activeId) ?? null,
    [activeId]
  );

  return (
    <section aria-label="Emergência USP">
      {/* Banner de referência oficial USP */}
      <div className="mb-4 rounded-2xl border border-red-500/25 bg-gradient-to-r from-red-500/10 via-rose-500/5 to-transparent p-3.5">
        <div className="flex items-start gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-600 dark:text-red-400">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Emergência — Sala Vermelha
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Referência principal: <strong>Medicina de Emergência: Abordagem Prática (FMUSP / HC-FMUSP, 13ª ed., 2019)</strong> com capítulo e página em cada conduta.
            </p>
          </div>
        </div>
      </div>

      {/* Filtros rápidos */}
      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {CATEGORY_OPTIONS.map((opt) => {
          const active = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                active
                  ? 'border-red-500 bg-red-500 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
        {favCount > 0 && (
          <button
            type="button"
            onClick={() => setFilter('favoritos')}
            className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
              filter === 'favoritos'
                ? 'border-amber-500 bg-amber-500 text-slate-950'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
            }`}
          >
            <Star className="h-3 w-3 fill-current" />
            Favoritos ({favCount})
          </button>
        )}
      </div>

      {/* Grid de protocolos */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        {visibleProtocols.map((proto) => {
          const fav = isFavorite('protocol', proto.id);
          const hasNote = getNote('protocol', proto.id).trim().length > 0;

          return (
            <button
              key={proto.id}
              type="button"
              onClick={() => setActiveId(proto.id)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-xs transition hover:border-red-500/50 hover:shadow-md active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-400/50"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-red-500/12 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:text-red-300">
                    <HeartPulse className="h-3 w-3" />
                    USP {proto.uspChapter}
                  </span>
                  <div className="flex items-center gap-1">
                    {hasNote && <NotebookPen className="h-3.5 w-3.5 text-cyan-500" />}
                    {fav && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
                  {proto.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {proto.immediateAction}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
                <span className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                  {proto.summaryBadge}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-red-500" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Modal de protocolo de emergência */}
      {activeProtocol && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveId(null)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Header do modal */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                  Emergência · USP 13ª ed. ({activeProtocol.uspChapter})
                </p>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {activeProtocol.title}
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleFavorite('protocol', activeProtocol.id)}
                  aria-label="Favoritar protocolo"
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border transition active:scale-95 ${
                    isFavorite('protocol', activeProtocol.id)
                      ? 'border-amber-500/50 bg-amber-500/15 text-amber-500'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  <Star
                    className={`h-4.5 w-4.5 ${
                      isFavorite('protocol', activeProtocol.id) ? 'fill-current' : ''
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  aria-label="Fechar"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Corpo do modal */}
            <div className="space-y-4 overflow-y-auto p-4 pb-6">
              {/* Conduta imediata */}
              <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-red-700 dark:text-red-300">
                  Conduta Imediata (3 Segundos)
                </p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  {activeProtocol.immediateAction}
                </p>
              </div>

              {/* Doses & Diluições */}
              <section>
                <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  <Syringe className="h-3.5 w-3.5" />
                  Doses &amp; Diluições de Plantão
                </h3>
                <div className="space-y-2">
                  {activeProtocol.doses.map((drug) => (
                    <div
                      key={drug.name}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {drug.name}
                        </span>
                        <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 text-xs font-extrabold text-cyan-700 dark:text-cyan-300">
                          {drug.dose}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {drug.dilutionOrRoute}
                      </p>
                      {drug.note && (
                        <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                          • {drug.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Passo a passo */}
              <section>
                <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  Sequência de Atendimento
                </h3>
                <ul className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                  {activeProtocol.steps.map((step) => (
                    <li
                      key={step}
                      className="text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Alertas */}
              <section className="space-y-2">
                {activeProtocol.alerts.map((alert) => {
                  const isCritical = alert.level === 'critical';
                  return (
                    <div
                      key={alert.title}
                      className={`rounded-xl border p-3 ${
                        isCritical
                          ? 'border-red-500/40 bg-red-500/10 text-red-950 dark:bg-red-950/40 dark:text-red-100'
                          : 'border-amber-500/40 bg-amber-500/10 text-amber-950 dark:bg-amber-950/35 dark:text-amber-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isCritical ? (
                          <OctagonAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                        ) : (
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        )}
                        <div>
                          <p
                            className={`text-xs font-bold ${
                              isCritical
                                ? 'text-red-800 dark:text-red-300'
                                : 'text-amber-800 dark:text-amber-300'
                            }`}
                          >
                            {alert.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed opacity-90">
                            {alert.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* Fonte USP explícita */}
              <ReferencesBox references={activeProtocol.references} />

              {/* Nota Pessoal */}
              <PersonalNoteBox
                itemType="protocol"
                itemId={activeProtocol.id}
                isFavorite={isFavorite('protocol', activeProtocol.id)}
                note={getNote('protocol', activeProtocol.id)}
                onToggleFavorite={() => toggleFavorite('protocol', activeProtocol.id)}
                onSaveNote={(content) => saveNote('protocol', activeProtocol.id, content)}
                compact
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
