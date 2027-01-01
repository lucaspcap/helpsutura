import { useState, type ReactNode } from 'react';
import { AlertTriangle, Baby, OctagonAlert, Syringe } from 'lucide-react';
import {
  PEDIATRIC_DOSES,
  PEDIATRIC_MAX_KG,
  PUMP_DRUGS,
  PUMP_WEIGHT,
  calculatePediatric,
  calculatePump,
  pumpNeedsWeight,
} from '../data/doseCalculator';
import type { ControversyKey } from '../data/controversies';
import type { ClinicalReference } from '../data/types';
import { ControversyBox } from './ControversyBox';
import { ReferencesBox } from './ReferencesBox';
import { ReportLink } from './ReportError';

type Mode = 'crianca' | 'bomba';

const fmt = (value: number, decimals = 2) => value.toLocaleString('pt-BR', { maximumFractionDigits: decimals });
const range = ([low, high]: [number, number]) => (low === high ? fmt(high) : `${fmt(low)} a ${fmt(high)}`);
/** Aceita vírgula ou ponto; texto incompleto vira null */
const parse = (text: string) => (/^\d+([.,]\d+)?$/.test(text.trim()) ? Number(text.trim().replace(',', '.')) : null);

const labelClass = 'mb-1.5 block text-[13px] font-bold text-slate-700 dark:text-slate-200';
const fieldClass =
  'min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-semibold text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white';
const optionClass = (active: boolean) =>
  `min-h-12 w-full rounded-xl border px-3 py-2 text-left text-[13px] font-semibold ${
    active
      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-950 ring-1 ring-cyan-500/40 dark:text-cyan-100'
      : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
  }`;

function NumberField({ id, label, value, onChange, hint }: { id: string; label: string; value: string; onChange: (v: string) => void; hint: string }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-hint`}
        className={`${fieldClass} max-w-40`}
      />
      <p id={`${id}-hint`} className="mt-1 text-xs text-slate-600 dark:text-slate-400">{hint}</p>
    </div>
  );
}

function Options({ legend, labels, selected, onSelect }: { legend: string; labels: string[]; selected: number | null; onSelect: (index: number) => void }) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="grid gap-2">
        {labels.map((label, index) => (
          <button key={label} type="button" aria-pressed={selected === index} onClick={() => onSelect(index)} className={optionClass(selected === index)}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

const Waiting = ({ children }: { children: ReactNode }) => (
  <p role="status" className="rounded-2xl border border-dashed border-slate-300 p-5 text-center text-[13px] text-slate-600 dark:border-slate-700 dark:text-slate-400">
    {children}
  </p>
);

const Warning = ({ children }: { children: ReactNode }) => (
  <p className="flex items-start gap-2 rounded-xl border border-amber-500/50 bg-amber-500/12 p-3 text-amber-950 dark:text-amber-100">
    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
    <span>{children}</span>
  </p>
);

interface ResultProps {
  title: string;
  main: string;
  detail: string;
  formula: string;
  warnings: string[];
  limit?: string;
  notes: string[];
  controversy?: ControversyKey;
  references: ClinicalReference[];
  place: string;
}

function Result({ title, main, detail, formula, warnings, limit, notes, controversy, references, place }: ResultProps) {
  return (
    <section aria-label="Resultado" className="overflow-hidden rounded-2xl border border-cyan-500/40 bg-white dark:bg-slate-900">
      <div role="status" className="border-b border-slate-200 bg-cyan-500/10 p-4 text-center dark:border-slate-800">
        <p className="text-[13px] font-bold text-cyan-800 dark:text-cyan-300">{title}</p>
        <p className="mt-1 text-3xl font-black text-slate-900 dark:text-white">{main}</p>
        <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">{detail}</p>
      </div>
      <div className="space-y-3 p-4 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
        {warnings.map((text) => <Warning key={text}>{text}</Warning>)}
        {limit && (
          <p className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-red-950 dark:text-red-100">
            <OctagonAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{limit}</span>
          </p>
        )}
        <p><strong>Conta:</strong> {formula}</p>
        {notes.length > 0 && (
          <ul className="list-disc space-y-1 pl-5">
            {notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        )}
        {controversy && <ControversyBox ids={[controversy]} />}
        <ReferencesBox references={references} title="Fonte" />
        <ReportLink place={place} />
      </div>
    </section>
  );
}

function ChildCalculator({ initialId }: { initialId: string }) {
  const [weight, setWeight] = useState('');
  const [doseId, setDoseId] = useState(initialId);
  const [choice, setChoice] = useState<number | null>(null);
  const [ageIndex, setAgeIndex] = useState<number | null>(null);

  const dose = PEDIATRIC_DOSES.find((item) => item.id === doseId);
  const selected = dose?.presentations.length === 1 ? 0 : choice;
  const presentation = dose && selected !== null ? dose.presentations[selected] : undefined;
  const age = dose?.maxByAge && ageIndex !== null ? dose.maxByAge[ageIndex] : undefined;
  const maxMg = age?.maxMg ?? dose?.maxMg ?? 0;
  const kg = parse(weight);

  const answer = () => {
    if (kg !== null && kg > PEDIATRIC_MAX_KG) return <Waiting>Acima de {PEDIATRIC_MAX_KG} kg, usar a dose de adulto.</Waiting>;
    if (dose && kg !== null && kg < dose.minKg)
      return <Waiting>Sem cálculo abaixo de {dose.minKg} kg para este remédio. {dose.limit}</Waiting>;
    const result = dose && presentation && kg !== null ? calculatePediatric(dose, presentation, kg, maxMg) : null;
    if (dose?.maxByAge && !age) return <Waiting>Informe o peso, a idade e o frasco.</Waiting>;
    if (!dose || !presentation || kg === null || !result) return <Waiting>Informe o peso, o remédio e o frasco.</Waiting>;

    const volume = result.ml && `${range(result.ml)} mL`;
    const main = result.drops ? `${range(result.drops)} ${result.drops[1] === 1 ? 'gota' : 'gotas'}` : (volume ?? `${fmt(result.mg[1])} mg`);
    const name = dose.name.replace(' *', '');
    return (
      <Result
        title="Em cada dose"
        main={main}
        detail={result.band ?? [`${range(result.mg)} mg`, result.drops && volume, dose.interval].filter(Boolean).join(' · ')}
        formula={
          result.band
            ? `${dose.doseLabel}: 8 a 14,9 kg, 2 mg; 15 a 29,9 kg, 4 mg; a partir de 30 kg, 8 mg.`
            : `${dose.doseLabel}. ${fmt(kg)} kg = ${range(result.mg)} mg por dose, em ${presentation.label}. Arredondado para não passar da dose.`
        }
        warnings={result.capped ? [`O peso passaria do máximo por dose. Limitado a ${fmt(Math.floor(maxMg), 0)} mg${age ? ', pela idade' : ''}.`] : []}
        limit={dose.limit}
        notes={result.band ? [dose.interval + '.', ...dose.notes] : dose.notes}
        controversy={dose.controversy}
        references={dose.references}
        place={`Doses: ${name}, criança`}
      />
    );
  };

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <NumberField id="child-weight" label="Peso da criança (kg)" value={weight} onChange={setWeight} hint={`Até ${PEDIATRIC_MAX_KG} kg.`} />
        <div>
          <label htmlFor="child-drug" className={labelClass}>Remédio</label>
          <select
            id="child-drug"
            value={doseId}
            onChange={(e) => { setDoseId(e.target.value); setChoice(null); }}
            className={fieldClass}
          >
            <option value="">Escolher</option>
            {PEDIATRIC_DOSES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        {dose?.maxByAge && (
          <Options legend="Idade" labels={dose.maxByAge.map((item) => item.label)} selected={ageIndex} onSelect={setAgeIndex} />
        )}
        {dose && (
          <Options legend="Frasco" labels={dose.presentations.map((item) => item.label)} selected={selected} onSelect={setChoice} />
        )}
      </div>
      {answer()}
    </div>
  );
}

function PumpCalculator({ initialId }: { initialId: string }) {
  const [drugId, setDrugId] = useState(initialId);
  const [choice, setChoice] = useState<number | null>(null);
  const [weight, setWeight] = useState('');
  const [doseText, setDoseText] = useState('');

  const drug = PUMP_DRUGS.find((item) => item.id === drugId);
  const needsWeight = drug ? pumpNeedsWeight(drug) : false;
  const selected = drug?.dilutions.length === 1 ? 0 : choice;
  const dilution = drug && selected !== null ? drug.dilutions[selected] : undefined;
  const kg = parse(weight);
  const dose = parse(doseText);
  const doseHint = drug ? `De ${fmt(drug.min)} a ${fmt(drug.max)} ${drug.unit}.` : '';

  const answer = () => {
    if (needsWeight && kg !== null && (kg < PUMP_WEIGHT.min || kg > PUMP_WEIGHT.max))
      return <Waiting>Cálculo só para adultos, de {PUMP_WEIGHT.min} a {PUMP_WEIGHT.max} kg.</Waiting>;
    if (drug && dose !== null && (dose < drug.min || dose > drug.max)) return <Waiting>Dose fora da faixa. {doseHint}</Waiting>;
    if (!drug || !dilution || dose === null || (needsWeight && kg === null))
      return <Waiting>Informe a droga, a diluição{drug && !needsWeight ? '' : ', o peso'} e a dose.</Waiting>;

    const rate = `${fmt(calculatePump(drug, dilution, dose, kg ?? 0), 1)} mL/h`;
    const steps = [`${fmt(dose)} ${drug.unit}`, needsWeight && `${fmt(kg!)} kg`, drug.unit.endsWith('/min') && '60 min'].filter(Boolean).join(' × ');
    return (
      <Result
        title="Programar na bomba"
        main={rate}
        detail={`${fmt(dose)} ${drug.unit} · solução de ${dilution.concentration}`}
        formula={`${steps} ÷ ${dilution.concentration} = ${rate}.`}
        warnings={drug.usualMax && dose > drug.usualMax.value ? [drug.usualMax.warning] : []}
        notes={[`Preparo: ${dilution.label}. Se o serviço usa outra diluição, este resultado não vale.`, ...drug.notes]}
        controversy={drug.controversy}
        references={drug.references}
        place={`Doses: ${drug.name.replace(' *', '')}, bomba`}
      />
    );
  };

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <label htmlFor="pump-drug" className={labelClass}>Droga</label>
          <select
            id="pump-drug"
            value={drugId}
            onChange={(e) => { setDrugId(e.target.value); setChoice(null); setDoseText(''); }}
            className={fieldClass}
          >
            <option value="">Escolher</option>
            {PUMP_DRUGS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
        {drug && (
          <>
            <Options legend="Diluição" labels={drug.dilutions.map((item) => `${item.label} = ${item.concentration}`)} selected={selected} onSelect={setChoice} />
            {needsWeight && <NumberField id="pump-weight" label="Peso (kg)" value={weight} onChange={setWeight} hint="Só para adultos." />}
            <NumberField id="pump-dose" label={`Dose (${drug.unit})`} value={doseText} onChange={setDoseText} hint={doseHint} />
          </>
        )}
      </div>
      {answer()}
    </div>
  );
}

/** `initial` vem da busca, no formato "crianca:dipirona" ou "bomba:noradrenalina" */
export function DosesModule({ initial }: { initial: string }) {
  const [initialMode, initialId = ''] = initial.split(':');
  const [mode, setMode] = useState<Mode>(initialMode === 'bomba' ? 'bomba' : 'crianca');

  return (
    <section aria-label="Doses" className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">Doses</h2>
        <p className="text-[13px] text-slate-600 dark:text-slate-400">Conferir o rótulo do frasco ou da ampola antes de usar o resultado.</p>
      </div>
      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900" role="tablist">
        {([['crianca', 'Criança', Baby], ['bomba', 'Bomba (mL/h)', Syringe]] as const).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 text-[13px] font-bold ${
              mode === id ? 'bg-cyan-700 text-white dark:bg-cyan-400 dark:text-slate-950' : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>
      {mode === 'crianca' ? (
        <ChildCalculator initialId={initialMode === 'crianca' ? initialId : ''} />
      ) : (
        <PumpCalculator initialId={initialMode === 'bomba' ? initialId : ''} />
      )}
    </section>
  );
}
