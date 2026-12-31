import type { ReactNode } from 'react';
import { evaluateBurn, type BurnInput } from '../data/burns';
import type { ProtocolConduct } from '../data/types';
import { BurnFluidCalculator } from './BurnFluidCalculator';

export const EMPTY_BURN: BurnInput = {
  agent: null,
  threat: null,
  depth: null,
  extent: null,
  risk: null,
};

interface BurnFlowProps {
  value: BurnInput;
  onChange: (next: BurnInput) => void;
  optionClass: (selected: boolean) => string;
  renderConduct: (conduct: ProtocolConduct) => ReactNode;
}

interface Option<K extends keyof BurnInput> {
  id: NonNullable<BurnInput[K]>;
  label: string;
  hint: string;
}

const AGENTS: Option<'agent'>[] = [
  { id: 'termica', label: 'Térmica', hint: 'Fogo, líquido ou objeto quente, sol' },
  { id: 'quimica', label: 'Química', hint: 'Ácido, base ou outro produto' },
  { id: 'eletrica', label: 'Elétrica', hint: 'Choque de qualquer tensão ou raio' },
];
const THREATS: Option<'threat'>[] = [
  {
    id: 'sim',
    label: 'Sim',
    hint: 'Suspeita de inalação, queimadura circular em tórax ou membro, politrauma, choque',
  },
  { id: 'nao', label: 'Não', hint: 'Estável, sem sinais de inalação' },
];
const DEPTHS: Option<'depth'>[] = [
  { id: 'primeiro', label: '1º grau', hint: 'Vermelha, seca, dolorosa, sem bolhas' },
  { id: 'segundo-superficial', label: '2º grau superficial', hint: 'Bolhas, base rósea, úmida e dolorosa' },
  { id: 'profunda', label: '2º grau profundo ou 3º', hint: 'Branca, seca, coreácea ou pouco dolorosa' },
];
const EXTENTS: Option<'extent'>[] = [
  { id: 'lt-10', label: '< 10%', hint: 'Palma + dedos = 1%' },
  { id: '10-20', label: '10 a 20%', hint: 'Sem contar 1º grau' },
  { id: 'gt-20', label: '> 20%', hint: 'Grande queimado' },
];
const RISKS: Option<'risk'>[] = [
  {
    id: 'presente',
    label: 'Sim',
    hint: 'Face, olhos, orelha, pescoço, mão, pé, virilha, genitais, períneo, grande articulação; < 3 ou > 65 anos; doença associada; maus-tratos; dor não controlada',
  },
  { id: 'ausente', label: 'Não', hint: 'Nenhum destes' },
];

export function BurnFlow({ value, onChange, optionClass, renderConduct }: BurnFlowProps) {
  const step = <K extends keyof BurnInput>(title: string, key: K, options: Option<K>[]) => (
    <div>
      <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <div className={`grid grid-cols-1 gap-2 ${options.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value[key] === o.id}
            onClick={() => onChange({ ...value, [key]: o.id })}
            className={optionClass(value[key] === o.id)}
          >
            <span className="block">{o.label}</span>
            <span className="mt-0.5 block text-xs font-normal opacity-75">{o.hint}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const thermal = value.agent === 'termica';
  const stable = thermal && value.threat === 'nao';
  const needsExtent = stable && value.depth !== null && value.depth !== 'primeiro';
  const needsRisk = needsExtent && value.extent !== null && value.extent !== 'gt-20';

  const conduct = evaluateBurn(value);
  const showFluids =
    conduct !== null &&
    ((thermal && value.threat === 'sim') || (needsExtent && value.extent !== 'lt-10'));

  return (
    <>
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
        {step('1. Causa', 'agent', AGENTS)}
        {thermal && step('2. Ameaça imediata?', 'threat', THREATS)}
        {stable && step('3. Profundidade', 'depth', DEPTHS)}
        {needsExtent && step('4. Superfície queimada (SCQ)', 'extent', EXTENTS)}
        {needsRisk && step('5. Local ou paciente de risco?', 'risk', RISKS)}
      </div>

      <div className="space-y-4">
        {conduct ? (
          renderConduct(conduct)
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
            Responda as etapas para ver a conduta na queimadura.
          </div>
        )}

        {showFluids && <BurnFluidCalculator />}
      </div>
    </>
  );
}
