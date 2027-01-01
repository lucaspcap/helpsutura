import { Activity, Bug, ChevronRight, Flame, HeartPulse, Scissors, Syringe } from 'lucide-react';
import type { ModuleTab } from '../data/types';
import { HOME_APPS } from '../data/homeApps';
import { AddressNotice } from './AddressNotice';
import type { ActiveCalculatorId } from './CalculatorsModule';
import type { ActiveProtocolId } from './ProtocolsModule';

interface DesktopHomeProps {
  onOpenTab: (tab: ModuleTab) => void;
  onOpenProtocol: (id: ActiveProtocolId) => void;
  onOpenCalculator: (id: ActiveCalculatorId) => void;
  onOpenEmergency: (id: string) => void;
  onOpenUpdates: () => void;
}

type Shortcut = { label: string; hint: string; icon: typeof Scissors } & (
  | { protocol: ActiveProtocolId }
  | { calculator: ActiveCalculatorId }
  | { emergency: string }
);

const SHORTCUTS: Shortcut[] = [
  { label: 'Parada', hint: 'Ritmo, choque e medicações', icon: HeartPulse, emergency: 'pcr-acls' },
  { label: 'Sepse', hint: 'Antibiótico, volume e vasopressor', icon: Bug, emergency: 'sepse-1h' },
  { label: 'Anafilaxia', hint: 'Adrenalina e observação', icon: Activity, emergency: 'anafilaxia' },
  { label: 'Ferida', hint: 'Fechar agora, depois ou deixar aberta', icon: Scissors, protocol: 'fechamento-ferimentos' },
  { label: 'Queimadura', hint: 'Gravidade, curativo e hidratação', icon: Flame, protocol: 'queimaduras' },
  { label: 'Dose de anestésico', hint: 'Dose e volume máximos por peso', icon: Syringe, calculator: 'anesthetic' },
];

const cardClass =
  'group rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-cyan-500/60 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/50';
const titleClass = 'mb-3 text-base font-bold text-slate-900 dark:text-slate-50';

export function DesktopHome({ onOpenTab, onOpenProtocol, onOpenCalculator, onOpenEmergency, onOpenUpdates }: DesktopHomeProps) {
  const openShortcut = (item: Shortcut) => {
    if ('protocol' in item) onOpenProtocol(item.protocol);
    else if ('calculator' in item) onOpenCalculator(item.calculator);
    else onOpenEmergency(item.emergency);
  };

  return (
    <div className="space-y-9 pt-4">
      <AddressNotice onOpen={onOpenUpdates} />
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          O que você vai atender?
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Abra um aplicativo ou busque por conduta, medicação ou dose no campo acima.
        </p>
      </div>

      <section aria-labelledby="aplicativos">
        <h3 id="aplicativos" className={titleClass}>
          Aplicativos
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {HOME_APPS.map(({ id, label, subtitle, gradient, icon: Icon, targetTab }) => (
            <button
              key={id}
              type="button"
              disabled={!targetTab}
              onClick={() => targetTab && onOpenTab(targetTab)}
              className={
                targetTab
                  ? `${cardClass} flex items-center gap-4`
                  : 'flex items-center gap-4 rounded-2xl border border-dashed border-slate-300 p-5 text-left dark:border-slate-700'
              }
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white ${gradient} ${
                  targetTab ? '' : 'opacity-50 grayscale-[25%]'
                }`}
              >
                <Icon className="h-7 w-7" />
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-base font-bold ${
                    targetTab ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {label}
                </span>
                <span className="mt-0.5 block text-xs text-slate-600 dark:text-slate-400">
                  {targetTab ? subtitle : 'Em breve'}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="atalhos">
        <h3 id="atalhos" className={titleClass}>
          Acesso rápido
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => openShortcut(item)}
                className={`${cardClass} flex items-center gap-3 !p-4`}
              >
                <Icon className="h-5 w-5 shrink-0 text-cyan-700 dark:text-cyan-300" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900 dark:text-white">{item.label}</span>
                  <span className="mt-0.5 block text-xs text-slate-600 dark:text-slate-400">{item.hint}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-500" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
