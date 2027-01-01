import { useState } from 'react';
import {
  BookOpen,
  Moon,
  RefreshCw,
  Sun,
} from 'lucide-react';
import type { ModuleTab } from '../data/types';
import { CONTENT_AUTHOR } from '../data/author';
import { HOME_APPS, type HomeAppTile } from '../data/homeApps';
import { APP_VERSION } from '../data/updates';
import type { ThemeMode } from '../hooks/useTheme';
import { AddressNotice } from './AddressNotice';
import { BrandLogo } from './BrandLogo';
import { ReportLink } from './ReportError';

interface VeteranoHomeScreenProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenTab: (tab: ModuleTab) => void;
  onOpenReferences: () => void;
  onOpenUpdates: () => void;
  favoriteCount: number;
}

export function VeteranoHomeScreen({
  theme,
  onToggleTheme,
  onOpenTab,
  onOpenReferences,
  onOpenUpdates,
  favoriteCount,
}: VeteranoHomeScreenProps) {
  const [soonToast, setSoonToast] = useState<string | null>(null);

  const handleTileClick = (app: HomeAppTile) => {
    if (app.targetTab) {
      onOpenTab(app.targetTab);
      return;
    }
    setSoonToast(`${app.label} está em desenvolvimento e chegará nas próximas atualizações do Veterano Med.`);
    window.setTimeout(() => setSoonToast(null), 3200);
  };

  return (
    <div className="relative flex min-h-dvh flex-col justify-between pt-safe overflow-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-cyan-50/40 text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      {/* Glow ambiental sutil estilo wallpaper iOS */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/15" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/10" />

      {/* Conteúdo principal */}
      <div className="relative z-10 mx-auto w-full max-w-md flex-1 px-5 pt-6 pb-10">
        {/* Top bar minimalista */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="h-10 w-10 shadow-md shadow-cyan-500/20" />
            <div className="leading-tight">
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Veterano <span className="text-cyan-600 dark:text-cyan-400">Med</span>
              </h1>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Seu veterano de plantão
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {favoriteCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                ★ {favoriteCount}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-white/80 text-slate-700 shadow-xs backdrop-blur-md transition hover:border-cyan-500/50 active:scale-95 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AddressNotice onOpen={onOpenUpdates} />

        {/* Grade de Apps estilo iPhone (3 colunas) */}
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Aplicativos do Plantão
          </p>
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            ● Offline-ready
          </span>
        </div>

        <div className="grid grid-cols-3 gap-x-3 gap-y-6">
          {HOME_APPS.map((app) => {
            const Icon = app.icon;
            const isSoon = app.status === 'soon';

            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleTileClick(app)}
                className="group flex flex-col items-center gap-1.5 text-center transition active:scale-90"
              >
                <div className="relative">
                  <div
                    className={`flex h-18 w-18 items-center justify-center rounded-[22px] bg-gradient-to-br ${app.gradient} text-white shadow-md transition group-hover:shadow-lg ${
                      isSoon ? 'opacity-55 grayscale-[25%]' : 'shadow-cyan-500/15'
                    }`}
                  >
                    <Icon className="h-8 w-8 stroke-[2]" />
                  </div>
                  {isSoon && (
                    <span className="absolute -right-1 -top-1 rounded-full border border-white bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold text-slate-200 shadow-xs dark:border-slate-950 dark:bg-slate-800">
                      Breve
                    </span>
                  )}
                </div>
                <span
                  className={`line-clamp-2 text-[13px] font-semibold leading-tight tracking-tight ${
                    isSoon
                      ? 'text-slate-400 dark:text-slate-500'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {app.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Toast discreto para apps em breve */}
        {soonToast && (
          <div className="mt-6 rounded-2xl border border-cyan-500/30 bg-white/95 px-4 py-3 text-center text-xs font-medium text-slate-700 shadow-lg backdrop-blur-md dark:bg-slate-900/95 dark:text-slate-200">
            {soonToast}
          </div>
        )}

        <button
          type="button"
          onClick={onOpenUpdates}
          className="mt-7 flex min-h-12 w-full items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
        >
          <RefreshCw className="h-4.5 w-4.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
          <span className="flex-1">Atualizações e novidades</span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">v{APP_VERSION}</span>
        </button>

        <button
          type="button"
          onClick={onOpenReferences}
          className="mt-2.5 flex min-h-12 w-full items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
        >
          <BookOpen className="h-4.5 w-4.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
          <span className="flex-1">Fontes e referências</span>
        </button>

        <div className="mt-3 text-center">
          <ReportLink place="" />
        </div>

        {/* Aviso clínico discreto */}
        <p className="mt-5 text-center text-[13px] leading-relaxed text-slate-400 dark:text-slate-500">
          Ferramenta de apoio à consulta rápida. Não substitui o julgamento clínico e os protocolos da instituição.
        </p>
        <p className="mt-2 text-center text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
          Responsável pelo conteúdo:
          <br />
          {CONTENT_AUTHOR.name} · {CONTENT_AUTHOR.registration}
        </p>
      </div>

    </div>
  );
}
