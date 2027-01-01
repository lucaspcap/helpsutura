import { BookOpen, Heart, House, RefreshCw, User } from 'lucide-react';
import type { ModuleTab } from '../data/types';
import { CONTENT_AUTHOR } from '../data/author';
import { HELP_SUTURA_SECTIONS, HOME_APPS } from '../data/homeApps';
import { APP_VERSION } from '../data/updates';
import { BrandLogo } from './BrandLogo';

interface DesktopSidebarProps {
  /** null = tela inicial */
  activeTab: ModuleTab | null;
  onHome: () => void;
  onOpenTab: (tab: ModuleTab) => void;
  onOpenReferences: () => void;
  onOpenUpdates: () => void;
}

const itemClass = (active: boolean) =>
  `flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition ${
    active
      ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
  }`;

const groupClass = 'mb-1 mt-5 px-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400';

/** Menu fixo à esquerda, só em tela grande. No celular quem navega é a BottomNav. */
export function DesktopSidebar({
  activeTab,
  onHome,
  onOpenTab,
  onOpenReferences,
  onOpenUpdates,
}: DesktopSidebarProps) {
  const otherApps = HOME_APPS.filter((app) => app.id !== 'help-sutura');

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-y-auto border-r border-slate-200 bg-white px-3 py-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-4 flex items-center gap-2.5 px-2">
        <BrandLogo className="h-10 w-10 shrink-0" />
        <div className="leading-tight">
          <p className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
            Veterano <span className="text-cyan-600 dark:text-cyan-400">Med</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Seu veterano de plantão</p>
        </div>
      </div>

      <nav aria-label="Navegação principal">
        <button
          type="button"
          onClick={onHome}
          aria-current={activeTab === null ? 'page' : undefined}
          className={itemClass(activeTab === null)}
        >
          <House className="h-4.5 w-4.5 shrink-0" />
          Início
        </button>

        <p className={groupClass}>Help Sutura</p>
        {HELP_SUTURA_SECTIONS.map(({ tab, label, icon: Icon }) => (
          <button
            key={tab}
            type="button"
            onClick={() => onOpenTab(tab)}
            aria-current={activeTab === tab ? 'page' : undefined}
            className={itemClass(activeTab === tab)}
          >
            <Icon className="h-4.5 w-4.5 shrink-0" />
            {label}
          </button>
        ))}

        <p className={groupClass}>Outros aplicativos</p>
        {otherApps.map(({ id, label, icon: Icon, targetTab }) =>
          targetTab ? (
            <button
              key={id}
              type="button"
              onClick={() => onOpenTab(targetTab)}
              aria-current={activeTab === targetTab ? 'page' : undefined}
              className={itemClass(activeTab === targetTab)}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              {label}
            </button>
          ) : (
            <p
              key={id}
              className="flex min-h-10 items-center gap-3 px-3 text-sm font-medium text-slate-500 dark:text-slate-500"
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              <span className="flex-1">{label}</span>
              <span className="text-xs">Em breve</span>
            </p>
          )
        )}

        <p className={groupClass}>Sobre</p>
        <button
          type="button"
          onClick={() => onOpenTab('sobre')}
          aria-current={activeTab === 'sobre' ? 'page' : undefined}
          className={itemClass(activeTab === 'sobre')}
        >
          <Heart className="h-4.5 w-4.5 shrink-0 text-rose-500" />
          Sobre nós
        </button>
        <button
          type="button"
          onClick={() => onOpenTab('perfil')}
          aria-current={activeTab === 'perfil' ? 'page' : undefined}
          className={itemClass(activeTab === 'perfil')}
        >
          <User className="h-4.5 w-4.5 shrink-0" />
          Área do Médico
        </button>
        <button type="button" onClick={onOpenReferences} className={itemClass(false)}>
          <BookOpen className="h-4.5 w-4.5 shrink-0" />
          Fontes
        </button>
        <button type="button" onClick={onOpenUpdates} className={itemClass(false)}>
          <RefreshCw className="h-4.5 w-4.5 shrink-0" />
          <span className="flex-1">Atualizações</span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">v{APP_VERSION}</span>
        </button>
      </nav>

      <p className="mt-auto px-3 pt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Responsável pelo conteúdo:
        <br />
        {CONTENT_AUTHOR.name}
        <br />
        {CONTENT_AUTHOR.registration}
      </p>
    </aside>
  );
}
