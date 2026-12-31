import { ChevronRight, Droplets, Flame, PawPrint, Scissors, ShieldCheck, Syringe } from 'lucide-react';
import type { ModuleTab } from '../data/types';
import { HELP_SUTURA_SECTIONS, HOME_APPS } from '../data/homeApps';
import type { ActiveCalculatorId } from './CalculatorsModule';
import type { ActiveProtocolId } from './ProtocolsModule';

interface DesktopHomeProps {
  onOpenTab: (tab: ModuleTab) => void;
  onOpenProtocol: (id: ActiveProtocolId) => void;
  onOpenCalculator: (id: ActiveCalculatorId) => void;
}

type Shortcut = { label: string; hint: string; icon: typeof Scissors } & (
  | { protocol: ActiveProtocolId }
  | { calculator: ActiveCalculatorId }
);

const SHORTCUTS: Shortcut[] = [
  { label: 'Ferida', hint: 'Fechar agora, depois ou deixar aberta', icon: Scissors, protocol: 'fechamento-ferimentos' },
  { label: 'Abscesso', hint: 'Drenagem, dreno e antibiótico', icon: Droplets, protocol: 'abscessos-cutaneos' },
  { label: 'Mordedura', hint: 'Sutura, antibiótico e raiva', icon: PawPrint, protocol: 'mordeduras-animais' },
  { label: 'Queimadura', hint: 'Gravidade, curativo e hidratação', icon: Flame, protocol: 'queimaduras' },
  { label: 'Dose de anestésico', hint: 'Dose e volume máximos por peso', icon: Syringe, calculator: 'anesthetic' },
  { label: 'Tétano', hint: 'Vacina e soro conforme a ferida', icon: ShieldCheck, calculator: 'tetanus' },
];

const cardClass =
  'group rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-cyan-500/60 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/50';
const titleClass = 'mb-3 text-base font-bold text-slate-900 dark:text-slate-50';

export function DesktopHome({ onOpenTab, onOpenProtocol, onOpenCalculator }: DesktopHomeProps) {
  const otherApps = HOME_APPS.filter((app) => app.id !== 'help-sutura');

  return (
    <div className="space-y-9 pt-4">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          O que você vai atender?
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Vá direto à conduta ou busque por região, fio, medicação ou dose no campo acima.
        </p>
      </div>

      <section aria-labelledby="atalhos">
        <h3 id="atalhos" className={titleClass}>
          Condutas e cálculos
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() =>
                  'protocol' in item ? onOpenProtocol(item.protocol) : onOpenCalculator(item.calculator)
                }
                className={`${cardClass} flex items-center gap-4`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-bold text-slate-900 dark:text-white">{item.label}</span>
                  <span className="mt-0.5 block text-xs text-slate-600 dark:text-slate-400">{item.hint}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-500" />
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-6">
        <section aria-labelledby="help-sutura">
          <h3 id="help-sutura" className={titleClass}>
            Help Sutura
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {HELP_SUTURA_SECTIONS.map(({ tab, label, icon: Icon }) => (
              <button
                key={tab}
                type="button"
                onClick={() => onOpenTab(tab)}
                className={`${cardClass} flex items-center gap-3 !p-4 text-sm font-bold text-slate-900 dark:text-white`}
              >
                <Icon className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                {label}
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="outros-apps">
          <h3 id="outros-apps" className={titleClass}>
            Outros aplicativos
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {otherApps.map(({ id, label, subtitle, icon: Icon, targetTab }) =>
              targetTab ? (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenTab(targetTab)}
                  className={`${cardClass} flex items-center gap-3 !p-4`}
                >
                  <Icon className="h-5 w-5 shrink-0 text-pink-600 dark:text-pink-400" />
                  <span>
                    <span className="block text-sm font-bold text-slate-900 dark:text-white">{label}</span>
                    <span className="block text-xs text-slate-600 dark:text-slate-400">{subtitle}</span>
                  </span>
                </button>
              ) : (
                <div
                  key={id}
                  className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-4 text-slate-500 dark:border-slate-700 dark:text-slate-400"
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block text-xs">Em breve</span>
                  </span>
                </div>
              )
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
