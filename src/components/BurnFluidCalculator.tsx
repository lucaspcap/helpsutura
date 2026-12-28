import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  BURN_FLUID_REFS,
  BURN_FLUID_THRESHOLD,
  calculateBurnFluids,
  type BurnPatient,
} from '../data/burns';
import { ReferencesBox } from './ReferencesBox';

const parse = (value: string) => Number(value.replace(',', '.'));
const fmt = (value: number) => value.toLocaleString('pt-BR');

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-lg font-extrabold text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white';
const labelClass = 'mb-1 block text-xs font-bold text-slate-600 dark:text-slate-300';

export function BurnFluidCalculator() {
  const [patient, setPatient] = useState<BurnPatient | null>(null);
  const [weightInput, setWeightInput] = useState('');
  const [tbsaInput, setTbsaInput] = useState('');

  const weight = parse(weightInput);
  const tbsa = parse(tbsaInput);
  const filled = weightInput !== '' && tbsaInput !== '';
  const valid = weight > 0 && weight <= 250 && tbsa > 0 && tbsa <= 100;
  const threshold = patient ? BURN_FLUID_THRESHOLD[patient] : null;
  const rows =
    threshold !== null && valid && tbsa >= threshold ? calculateBurnFluids(weight, tbsa) : null;

  return (
    <section
      aria-label="Calculadora de hidratação do queimado"
      className="space-y-3 rounded-2xl border border-cyan-500/35 bg-white p-4 dark:bg-slate-900"
    >
      <div>
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Hidratação nas primeiras 24 horas
        </h3>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Ringer lactato. A palma da mão do paciente, com os dedos, vale cerca de 1% da SCQ. Não contar
          o 1º grau.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(['adulto', 'crianca'] as const).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={patient === id}
            onClick={() => setPatient(id)}
            className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition active:scale-[0.98] ${
              patient === id
                ? 'border-cyan-500 bg-cyan-500/15 text-cyan-900 dark:text-cyan-100'
                : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            {id === 'adulto' ? 'Adulto' : 'Criança'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="burn-weight" className={labelClass}>
            Peso (kg)
          </label>
          <input
            id="burn-weight"
            type="number"
            inputMode="decimal"
            min={1}
            max={250}
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="burn-tbsa" className={labelClass}>
            SCQ (%)
          </label>
          <input
            id="burn-tbsa"
            type="number"
            inputMode="decimal"
            min={1}
            max={100}
            value={tbsaInput}
            onChange={(e) => setTbsaInput(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div aria-live="polite" className="space-y-3">
        {filled && !valid && (
          <p className="text-[13px] font-semibold text-red-700 dark:text-red-300">
            Confira os valores: peso até 250 kg e SCQ de 1 a 100%.
          </p>
        )}

        {valid && threshold !== null && !rows && (
          <p className="rounded-xl bg-slate-100 p-3 text-[13px] leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
            Abaixo de {threshold}% da SCQ, a fórmula não é indicada de rotina
            {patient === 'adulto' ? ' em adultos' : ' em crianças'}. Avaliar hidratação oral e o estado
            clínico.
          </p>
        )}

        {rows && (
          <>
            {rows.map((row) => (
              <div
                key={row.mlPerKg}
                className={`rounded-xl border p-3 ${
                  row.mlPerKg === 2
                    ? 'border-cyan-500/50 bg-cyan-500/10'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70'
                }`}
              >
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {row.mlPerKg === 2
                    ? 'Início sugerido: 2 mL/kg/% (Brooke modificada)'
                    : 'Alternativa: Parkland (4 mL/kg/%)'}
                </p>
                <p className="mt-1 text-xl font-black text-slate-900 dark:text-white">
                  {fmt(row.first8hRate)} mL/h
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
                  nas primeiras 8h ({fmt(row.first8hMl)} mL). Depois, {fmt(row.next16hRate)} mL/h por
                  16h. Total em 24h: {fmt(row.totalMl)} mL.
                </p>
              </div>
            ))}

            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-relaxed text-amber-950 dark:text-amber-100">
              <p className="mb-1 flex items-center gap-1.5 font-bold">
                <AlertTriangle className="h-4 w-4 shrink-0" />É só o ponto de partida
              </p>
              <ul className="space-y-1">
                <li>
                  • As 8 horas contam a partir da QUEIMADURA. Se o paciente chegou depois, o cálculo
                  acima não corrige o atraso: individualizar e descontar o volume já recebido.
                </li>
                <li>
                  • Ajustar a cada hora pela diurese:{' '}
                  {patient === 'adulto' ? '0,5 a 1 mL/kg/h' : '1 mL/kg/h (criança < 30 kg)'}.
                </li>
                {patient === 'adulto' ? (
                  <li>
                    • Idoso, insuficiência cardíaca ou renal: iniciar com 2 a 3 mL/kg/% e observar de
                    perto. Obeso: usar o peso ideal para a meta de diurese.
                  </li>
                ) : (
                  <li>
                    • Com sinais de choque, não esperar o cálculo: cristaloide 20 mL/kg em cerca de 20
                    minutos. Vigiar a glicemia. O volume não inclui a manutenção; definir com o centro
                    de queimados.
                  </li>
                )}
              </ul>
            </div>
            <ReferencesBox references={BURN_FLUID_REFS} />
          </>
        )}

        {!filled && (
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            Escolha adulto ou criança e informe peso e SCQ.
          </p>
        )}
      </div>
    </section>
  );
}
