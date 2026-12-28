import { useMemo, useState } from 'react';
import {
  Activity,
  ChevronRight,
  Footprints,
  Hand,
  HeartPulse,
  NotebookPen,
  Shield,
  Smile,
  Sparkles,
  Star,
  User,
  UserRound,
} from 'lucide-react';
import { ANATOMICAL_SUTURES } from '../data/sutures';
import type { AnatomicalSutureGuide, PersistableItemType } from '../data/types';
import { SutureRegionModal } from './SutureRegionModal';

interface SuturesModuleProps {
  selectedRegionId: string | null;
  onSelectRegion: (id: string | null) => void;
  isFavorite: (type: PersistableItemType, id: string) => boolean;
  toggleFavorite: (type: PersistableItemType, id: string) => void;
  getNote: (type: PersistableItemType, id: string) => string;
  saveNote: (type: PersistableItemType, id: string, content: string) => void;
}

function getRegionIcon(iconKey: AnatomicalSutureGuide['iconKey']) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'face':
      return <Smile className={cls} />;
    case 'scalp':
      return <UserRound className={cls} />;
    case 'neck':
      return <Shield className={cls} />;
    case 'trunk':
      return <User className={cls} />;
    case 'arm':
      return <Activity className={cls} />;
    case 'hand':
      return <Hand className={cls} />;
    case 'leg':
      return <HeartPulse className={cls} />;
    case 'foot':
      return <Footprints className={cls} />;
    case 'mucosa':
      return <Sparkles className={cls} />;
  }
}

export function SuturesModule({
  selectedRegionId,
  onSelectRegion,
  isFavorite,
  toggleFavorite,
  getNote,
  saveNote,
}: SuturesModuleProps) {
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const sutureFavCount = useMemo(
    () => ANATOMICAL_SUTURES.filter((s) => isFavorite('suture', s.id)).length,
    [isFavorite]
  );

  const visibleRegions = useMemo(() => {
    if (!onlyFavorites) return ANATOMICAL_SUTURES;
    return ANATOMICAL_SUTURES.filter((s) => isFavorite('suture', s.id));
  }, [onlyFavorites, isFavorite]);

  const activeGuide = useMemo(
    () => ANATOMICAL_SUTURES.find((s) => s.id === selectedRegionId) ?? null,
    [selectedRegionId]
  );

  return (
    <section aria-label="Seletor Anatômico de Suturas">
      {/* Cabeçalho da seção */}
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Seletor Anatômico de Suturas
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Toque na região para ver fio, calibre, ponto, dias de retirada e alertas.
          </p>
        </div>

        {sutureFavCount > 0 && (
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setOnlyFavorites(false)}
              className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                !onlyFavorites
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Todas ({ANATOMICAL_SUTURES.length})
            </button>
            <button
              type="button"
              onClick={() => setOnlyFavorites(true)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition ${
                onlyFavorites
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Star className="h-3 w-3 fill-current" />
              Favoritas ({sutureFavCount})
            </button>
          </div>
        )}
      </div>

      {/* Grid responsivo de cards anatômicos */}
      {visibleRegions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Nenhuma região anatômica favoritada ainda.
          <button
            type="button"
            onClick={() => setOnlyFavorites(false)}
            className="mt-2 block mx-auto text-xs font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
          >
            Mostrar todas as regiões
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {visibleRegions.map((item) => {
            const fav = isFavorite('suture', item.id);
            const hasNote = getNote('suture', item.id).trim().length > 0;
            const hasCriticalAlert = item.alerts.some((a) => a.level === 'critical');

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectRegion(item.id)}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-3.5 text-left shadow-xs transition hover:border-cyan-500/60 hover:shadow-md active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/50"
              >
                <div>
                  <div className="mb-2.5 flex items-start justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 transition group-hover:bg-cyan-500/20 dark:bg-cyan-500/15 dark:text-cyan-400">
                      {getRegionIcon(item.iconKey)}
                    </div>

                    <div className="flex items-center gap-1">
                      {hasNote && (
                        <span
                          title="Possui nota pessoal"
                          className="flex h-5 w-5 items-center justify-center rounded-md bg-cyan-500/15 text-cyan-600 dark:text-cyan-400"
                        >
                          <NotebookPen className="h-3 w-3" />
                        </span>
                      )}
                      {fav && (
                        <span
                          title="Favoritado"
                          className="flex h-5 w-5 items-center justify-center rounded-md bg-amber-500/15 text-amber-500 dark:text-amber-300"
                        >
                          <Star className="h-3 w-3 fill-current" />
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-sm font-bold leading-snug text-slate-900 group-hover:text-cyan-700 dark:text-slate-50 dark:group-hover:text-cyan-300">
                    {item.region}
                  </h3>

                  <p className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {item.badgeSummary}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 dark:border-slate-800/80">
                  <span className="truncate text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    {item.stitches[0]?.name.replace('Ponto ', '')}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    {hasCriticalAlert && (
                      <span
                        title="Contém alerta clínico crítico"
                        className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400"
                      />
                    )}
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-500" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Modal de detalhes da região */}
      <SutureRegionModal
        guide={activeGuide}
        onClose={() => onSelectRegion(null)}
        isFavorite={activeGuide ? isFavorite('suture', activeGuide.id) : false}
        note={activeGuide ? getNote('suture', activeGuide.id) : ''}
        onToggleFavorite={() => activeGuide && toggleFavorite('suture', activeGuide.id)}
        onSaveNote={(content) => activeGuide && saveNote('suture', activeGuide.id, content)}
      />
    </section>
  );
}
