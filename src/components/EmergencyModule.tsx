import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Activity,
  AlertTriangle,
  ChevronRight,
  HeartPulse,
  ListOrdered,
  NotebookPen,
  OctagonAlert,
  Star,
  Syringe,
  X,
} from 'lucide-react';
import {
  EMERGENCY_BOOK,
  EMERGENCY_PROTOCOLS,
  type EmergencyCategory,
  type EmergencyProtocol,
} from '../data/emergency';
import type { PersistableItemType } from '../data/types';
import { ControversyBox } from './ControversyBox';
import { PersonalNoteBox } from './PersonalNoteBox';
import { ReferencesBox } from './ReferencesBox';
import { ReportLink } from './ReportError';
import { formatSource } from '../lib/source';

type CategoryFilter = 'todos' | EmergencyCategory | 'favoritos';

interface EmergencyModuleProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
  isFavorite: (type: PersistableItemType, id: string) => boolean;
  toggleFavorite: (type: PersistableItemType, id: string) => void;
  getNote: (type: PersistableItemType, id: string) => string;
  saveNote: (type: PersistableItemType, id: string, content: string) => void;
}

const CATEGORY_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'todos', label: `Todas (${EMERGENCY_PROTOCOLS.length})` },
  { id: 'via-aerea-pcr', label: 'Via Aérea & PCR' },
  { id: 'choque-sepse', label: 'Choque & Sepse' },
  { id: 'cardio-metab', label: 'Cardio & Metabólico' },
  { id: 'neuro-tox', label: 'Neuro & Intoxicações' },
];

export function EmergencyModule({
  selectedId,
  onSelect,
  onClose,
  isFavorite,
  toggleFavorite,
  getNote,
  saveNote,
}: EmergencyModuleProps) {
  const [filter, setFilter] = useState<CategoryFilter>('todos');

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
    () => EMERGENCY_PROTOCOLS.find((p) => p.id === selectedId) ?? null,
    [selectedId]
  );

  const isOpen = activeProtocol !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <section aria-label="Emergência">
      {/* Banner de referência oficial USP */}
      <div className="mb-4 rounded-2xl border border-red-500/25 bg-gradient-to-r from-red-500/10 via-rose-500/5 to-transparent p-3.5">
        <div className="flex items-start gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-600 dark:text-red-400">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Emergência
            </h2>
            <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
              Resumo de <strong>{EMERGENCY_BOOK}</strong>, atualizado com diretrizes brasileiras. Página
              sem nome é do livro. Confira o protocolo do seu serviço e a bula.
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
              className={`shrink-0 rounded-xl border px-3 py-2.5 text-xs font-semibold transition active:scale-95 ${
                active
                  ? 'border-red-500 bg-red-600 text-white shadow-xs'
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
            className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-3 py-2.5 text-xs font-semibold transition active:scale-95 ${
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
              onClick={() => onSelect(proto.id)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-xs transition hover:border-red-500/50 hover:shadow-md active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-400/50"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <HeartPulse className="h-4.5 w-4.5 text-red-600 dark:text-red-400" />
                  <div className="flex items-center gap-1">
                    {hasNote && <NotebookPen className="h-3.5 w-3.5 text-cyan-500" />}
                    {fav && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 dark:text-white dark:group-hover:text-red-400">
                  {proto.title}
                </h3>
                <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {proto.immediateAction}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
                <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  {proto.summaryBadge}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-red-500" />
              </div>
            </button>
          );
        })}
      </div>

      {activeProtocol && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergency-modal-title"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl lg:max-w-5xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
                  Emergência
                </p>
                <h2
                  id="emergency-modal-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  {activeProtocol.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-4 pb-6 lg:p-5">
              <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-300">
                  Primeira conduta
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  {activeProtocol.immediateAction}
                </p>
              </div>

              <div className="space-y-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0">
                <div className="space-y-4">
                  <section>
                    <SectionTitle icon={<ListOrdered className="h-4 w-4" />}>Passo a passo</SectionTitle>
                    <ol className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                      {activeProtocol.steps.map((step, index) => (
                        <li
                          key={step.text}
                          className="flex gap-2.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300"
                        >
                          <span className="font-bold text-slate-900 dark:text-white">{index + 1}.</span>
                          <span>
                            {step.text} <Page>{step.page}</Page>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="space-y-2" aria-label="Alertas">
                    {activeProtocol.alerts.map((alert) => {
                      const isCritical = alert.level === 'critical';
                      const Icon = isCritical ? OctagonAlert : AlertTriangle;
                      return (
                        <div
                          key={alert.title}
                          className={`flex items-start gap-2 rounded-xl border p-3 ${
                            isCritical
                              ? 'border-red-500/40 bg-red-500/10 text-red-950 dark:bg-red-950/40 dark:text-red-100'
                              : 'border-amber-500/40 bg-amber-500/10 text-amber-950 dark:bg-amber-950/35 dark:text-amber-100'
                          }`}
                        >
                          <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                          <div className="text-[13px] leading-relaxed">
                            <p className="font-bold">{alert.title}</p>
                            <p className="mt-0.5">
                              {alert.description} <Page>{alert.page}</Page>
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </section>
                </div>

                <section>
                  <SectionTitle icon={<Syringe className="h-4 w-4" />}>Doses e preparo</SectionTitle>
                  <ul className="space-y-2">
                    {activeProtocol.doses.map((drug) => (
                      <li
                        key={drug.name}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/70"
                      >
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{drug.name}</p>
                        <p className="mt-0.5 text-sm font-extrabold text-cyan-700 dark:text-cyan-300">
                          {drug.dose}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                          {drug.howTo}
                        </p>
                        {drug.note && (
                          <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
                            {drug.note}
                          </p>
                        )}
                        <p className="mt-1">
                          <Page>{drug.page}</Page>
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <ControversyBox ids={[activeProtocol.id]} />

              <ReferencesBox references={activeProtocol.references} title="Fonte" />

              <PersonalNoteBox
                itemType="protocol"
                itemId={activeProtocol.id}
                isFavorite={isFavorite('protocol', activeProtocol.id)}
                note={getNote('protocol', activeProtocol.id)}
                onToggleFavorite={() => toggleFavorite('protocol', activeProtocol.id)}
                onSaveNote={(content) => saveNote('protocol', activeProtocol.id, content)}
                compact
              />

              <ReportLink place={`Emergência: ${activeProtocol.title}`} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function SectionTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
      {icon}
      {children}
    </h3>
  );
}

/** Fonte ao lado da informação: só o número é página do livro; com nome, é a diretriz. */
function Page({ children }: { children: string }) {
  return (
    <span className="text-xs text-slate-500 dark:text-slate-400">{formatSource(children)}</span>
  );
}
