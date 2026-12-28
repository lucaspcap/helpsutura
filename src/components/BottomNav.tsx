import { Calculator, GitBranch, Layers, Scissors } from 'lucide-react';
import type { ModuleTab } from '../data/types';

interface BottomNavProps {
  activeTab: ModuleTab;
  onChangeTab: (tab: ModuleTab) => void;
}

const NAV_ITEMS: {
  id: ModuleTab;
  label: string;
  icon: typeof Scissors;
}[] = [
  { id: 'suturas', label: 'Suturas', icon: Scissors },
  { id: 'fios', label: 'Fios', icon: Layers },
  { id: 'condutas', label: 'Condutas', icon: GitBranch },
  { id: 'calculadoras', label: 'Calculadoras', icon: Calculator },
];

export function BottomNav({ activeTab, onChangeTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/95 pb-safe"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-4 px-1.5 pt-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`group relative flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition active:scale-95 ${
                isActive
                  ? 'text-cyan-600 dark:text-cyan-400'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-cyan-500 dark:bg-cyan-400" />
              )}
              <div
                className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
                  isActive
                    ? 'bg-cyan-500/15 dark:bg-cyan-400/15'
                    : 'group-hover:bg-slate-100 dark:group-hover:bg-slate-900'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? 'stroke-[2.4]' : 'stroke-[2]'}`} />
              </div>
              <span className={`text-[11px] leading-none ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
