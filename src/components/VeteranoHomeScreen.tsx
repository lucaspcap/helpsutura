import { useState } from 'react';
import {
  Activity,
  BookOpen,
  Calculator,
  ClipboardPlus,
  FlaskConical,
  GitBranch,
  Layers,
  Moon,
  Pill,
  RefreshCw,
  Scissors,
  Sun,
} from 'lucide-react';
import type { ModuleTab } from '../data/types';
import { CONTENT_AUTHOR } from '../data/author';
import { APP_VERSION } from '../data/updates';
import type { ThemeMode } from '../hooks/useTheme';
import { BrandLogo } from './BrandLogo';

interface VeteranoHomeScreenProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenHelpSutura: (initialTab?: ModuleTab) => void;
  onOpenReferences: () => void;
  onOpenUpdates: () => void;
  favoriteCount: number;
}

interface HomeAppTile {
  id: string;
  label: string;
  subtitle: string;
  gradient: string;
  icon: typeof Scissors;
  status: 'active' | 'soon';
  targetTab?: ModuleTab;
}

const HOME_APPS: HomeAppTile[] = [
  {
    id: 'help-sutura',
    label: 'Help Sutura',
    subtitle: '15 regiões anatômicas',
    gradient: 'from-cyan-400 via-cyan-500 to-emerald-500',
    icon: Scissors,
    status: 'active',
    targetTab: 'suturas',
  },
  {
    id: 'fios',
    label: 'Guia de Fios',
    subtitle: 'Absorção e planos',
    gradient: 'from-emerald-400 to-teal-600',
    icon: Layers,
    status: 'active',
    targetTab: 'fios',
  },
  {
    id: 'condutas',
    label: 'Condutas PS',
    subtitle: 'Feridas · Abscesso · Raiva',
    gradient: 'from-amber-400 to-orange-500',
    icon: GitBranch,
    status: 'active',
    targetTab: 'condutas',
  },
  {
    id: 'calculadoras',
    label: 'Calculadoras',
    subtitle: 'Anestésico · Tétano',
    gradient: 'from-sky-400 to-blue-600',
    icon: Calculator,
    status: 'active',
    targetTab: 'calculadoras',
  },
  {
    id: 'prescricoes',
    label: 'Prescrições',
    subtitle: 'Modelos de PS',
    gradient: 'from-violet-500 to-indigo-600',
    icon: ClipboardPlus,
    status: 'soon',
  },
  {
    id: 'posologias',
    label: 'Posologias',
    subtitle: 'Doses e diluições',
    gradient: 'from-pink-500 to-rose-600',
    icon: Pill,
    status: 'soon',
  },
  {
    id: 'emergencia',
    label: 'Emergência',
    subtitle: 'IOT · ACLS · DVA',
    gradient: 'from-red-500 to-rose-700',
    icon: Activity,
    status: 'soon',
  },
  {
    id: 'exames',
    label: 'Exames & Lab',
    subtitle: 'Gasometria · Lab',
    gradient: 'from-slate-500 to-slate-700',
    icon: FlaskConical,
    status: 'soon',
  },
];

export function VeteranoHomeScreen({
  theme,
  onToggleTheme,
  onOpenHelpSutura,
  onOpenReferences,
  onOpenUpdates,
  favoriteCount,
}: VeteranoHomeScreenProps) {
  const [soonToast, setSoonToast] = useState<string | null>(null);

  const handleTileClick = (app: HomeAppTile) => {
    if (app.status === 'active') {
      onOpenHelpSutura(app.targetTab ?? 'suturas');
      return;
    }
    setSoonToast(`${app.label} está em desenvolvimento e chegará nas próximas atualizações do Veterano Med.`);
    window.setTimeout(() => setSoonToast(null), 3200);
  };

  return (
    <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-cyan-50/40 text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      {/* Glow ambiental sutil estilo wallpaper iOS */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/15" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/10" />

      {/* Conteúdo principal */}
      <div className="relative z-10 mx-auto w-full max-w-md flex-1 px-5 pt-6 pb-32 pt-safe">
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

        {/* Widget destaque estilo iOS — Acesso rápido ao Help Sutura */}
        <button
          type="button"
          onClick={() => onOpenHelpSutura('suturas')}
          className="group mb-7 flex w-full items-center justify-between gap-3 rounded-3xl border border-cyan-500/30 bg-white/85 p-4 text-left shadow-lg shadow-slate-900/5 backdrop-blur-xl transition hover:border-cyan-400/60 active:scale-[0.98] dark:border-cyan-500/25 dark:bg-slate-900/80 dark:shadow-black/30"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-cyan-500 to-emerald-500 text-slate-950 shadow-md shadow-cyan-500/30">
              <Scissors className="h-6.5 w-6.5 stroke-[2.4]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Help Sutura
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  Disponível
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                15 regiões · Fios · Condutas · Mordeduras · Doses
              </p>
            </div>
          </div>
          <span className="hidden shrink-0 rounded-xl bg-cyan-500/15 px-3 py-1.5 text-xs font-bold text-cyan-700 transition min-[360px]:inline group-hover:bg-cyan-500 group-hover:text-slate-950 dark:text-cyan-300">
            Abrir
          </span>
        </button>

        {/* Grade de Apps estilo iPhone (4 colunas) */}
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Aplicativos do Plantão
          </p>
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            ● Offline-ready
          </span>
        </div>

        <div className="grid grid-cols-4 gap-x-1.5 gap-y-5">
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
                    className={`flex h-15 w-15 items-center justify-center rounded-[18px] bg-gradient-to-br ${app.gradient} text-white shadow-md transition group-hover:shadow-lg ${
                      isSoon ? 'opacity-55 grayscale-[25%]' : 'shadow-cyan-500/15'
                    }`}
                  >
                    <Icon className="h-7 w-7 stroke-[2.1]" />
                  </div>
                  {isSoon && (
                    <span className="absolute -right-1 -top-1 rounded-full border border-white bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold text-slate-200 shadow-xs dark:border-slate-950 dark:bg-slate-800">
                      Breve
                    </span>
                  )}
                </div>
                <span
                  className={`line-clamp-2 text-xs font-semibold leading-tight tracking-tight ${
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

        {/* Aviso clínico discreto */}
        <p className="mt-8 text-center text-[13px] leading-relaxed text-slate-400 dark:text-slate-500">
          Ferramenta de apoio à consulta rápida. Não substitui o julgamento clínico e os protocolos da instituição.
        </p>
        <p className="mt-2 text-center text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
          Responsável pelo conteúdo:
          <br />
          {CONTENT_AUTHOR.name} · {CONTENT_AUTHOR.registration}
        </p>
      </div>

      {/* Dock flutuante estilo iPhone */}
      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 pb-safe">
        <div className="grid grid-cols-4 gap-2 rounded-[26px] border border-slate-200/80 bg-white/80 p-2.5 shadow-2xl shadow-slate-900/15 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/50">
          <button
            type="button"
            onClick={() => onOpenHelpSutura('suturas')}
            aria-label="Abrir Help Sutura"
            className="flex flex-col items-center justify-center gap-1 transition active:scale-90"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-slate-950 shadow-sm">
              <Scissors className="h-5.5 w-5.5 stroke-[2.3]" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenHelpSutura('condutas')}
            aria-label="Abrir Condutas"
            className="flex flex-col items-center justify-center gap-1 transition active:scale-90"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
              <GitBranch className="h-5.5 w-5.5 stroke-[2.2]" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenHelpSutura('calculadoras')}
            aria-label="Abrir Calculadoras"
            className="flex flex-col items-center justify-center gap-1 transition active:scale-90"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-sm">
              <Calculator className="h-5.5 w-5.5 stroke-[2.2]" />
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenReferences}
            aria-label="Ver Fontes Médicas"
            className="flex flex-col items-center justify-center gap-1 transition active:scale-90"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-cyan-400 shadow-sm dark:bg-slate-800">
              <BookOpen className="h-5.5 w-5.5 stroke-[2.2]" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
