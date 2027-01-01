import { useEffect } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Lightbulb,
  OctagonAlert,
  Scissors,
  Star,
  X,
} from 'lucide-react';
import type { AnatomicalSutureGuide } from '../data/types';
import { ControversyBox } from './ControversyBox';
import { ReportLink } from './ReportError';
import { getControversy } from '../data/controversies';
import { PersonalNoteBox } from './PersonalNoteBox';
import { ReferencesBox } from './ReferencesBox';

interface SutureRegionModalProps {
  guide: AnatomicalSutureGuide | null;
  onClose: () => void;
  isFavorite: boolean;
  note: string;
  onToggleFavorite: () => void;
  onSaveNote: (content: string) => void;
}

export function SutureRegionModal({
  guide,
  onClose,
  isFavorite,
  note,
  onToggleFavorite,
  onSaveNote,
}: SutureRegionModalProps) {
  useEffect(() => {
    if (!guide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [guide, onClose]);

  if (!guide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="suture-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-2xl lg:max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Cabeçalho fixo do modal */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Help Sutura · Guia Anatômico
            </p>
            <h2
              id="suture-modal-title"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50"
            >
              {guide.region}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {guide.subRegions}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition active:scale-95 ${
                isFavorite
                  ? 'border-amber-500/50 bg-amber-500/15 text-amber-500 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-500 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              <Star className={`h-4.5 w-4.5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Corpo rolável */}
        <div className="space-y-4 overflow-y-auto p-4 pb-6">
          {/* Resumo de 3 segundos: Fio + Retirada */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3.5 dark:bg-cyan-500/10">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                <Scissors className="h-3.5 w-3.5" />
                Fio &amp; Calibre Recomendado
              </div>
              <p className="text-base font-extrabold text-slate-900 dark:text-white">
                {guide.recommendedThread}
              </p>
              <p className="mt-0.5 text-sm font-bold text-cyan-700 dark:text-cyan-300">
                Calibre: {guide.gauge}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 dark:bg-emerald-500/10">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <Clock className="h-3.5 w-3.5" />
                Retirada dos Pontos
              </div>
              <p className="text-base font-extrabold text-slate-900 dark:text-white">
                {guide.removalDays}
                {getControversy(guide.id) && ' *'}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-slate-700 dark:text-slate-300">
                {guide.removalDetails}
              </p>
            </div>
          </div>

          {/* Plano profundo se aplicável */}
          {guide.deepLayer && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[13px] leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <span className="font-bold text-slate-900 dark:text-slate-100">Plano profundo / Subcutâneo: </span>
              {guide.deepLayer}
            </div>
          )}

          {/* Box de Alertas Clínicos (Âmbar / Vermelho) */}
          <section aria-label="Alertas clínicos">
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-3.5 w-3.5" />
              Alertas Clínicos de Plantão
            </h3>
            <div className="space-y-2">
              {guide.alerts.map((alert) => {
                const isCritical = alert.level === 'critical';
                return (
                  <div
                    key={alert.title}
                    className={`rounded-xl border p-3 ${
                      isCritical
                        ? 'border-red-500/40 bg-red-500/10 text-red-950 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-100'
                        : 'border-amber-500/40 bg-amber-500/10 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/35 dark:text-amber-100'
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
                        <p className="mt-0.5 text-[13px] leading-relaxed opacity-90">
                          {alert.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Pontos indicados */}
          <section aria-label="Tipos de pontos indicados">
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              Pontos Mais Indicados
            </h3>
            <div className="space-y-2">
              {guide.stitches.map((stitch) => (
                <div
                  key={stitch.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {stitch.name}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${
                        stitch.tag === 'Principal'
                          ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                          : stitch.tag === 'Estético'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {stitch.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {stitch.whenToUse}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Dica de plantão */}
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-3 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">Dica de plantão: </span>
              {guide.quickPearl}
            </div>
          </div>

          {/* Referências Médicas da Região */}
          <ControversyBox ids={[guide.id]} />
          <ReferencesBox references={guide.references} />

          {/* Favoritar + Nota Pessoal */}
          <PersonalNoteBox
            itemType="suture"
            itemId={guide.id}
            isFavorite={isFavorite}
            note={note}
            onToggleFavorite={onToggleFavorite}
            onSaveNote={onSaveNote}
          />

          <ReportLink place={`Suturas: ${guide.region}`} />
        </div>
      </div>
    </div>
  );
}
