import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  OctagonAlert,
  ShieldCheck,
  Syringe,
} from 'lucide-react';
import {
  ANESTHETIC_DRUGS,
  VASOCONSTRICTOR_WARNING,
  evaluateTetanusProphylaxis,
  floorTo,
  type TetanusLastDose,
  type TetanusVaccinationHistory,
  type TetanusWoundRisk,
} from '../data/protocols';
import { ControversyBox } from './ControversyBox';
import { ReferencesBox } from './ReferencesBox';

export type ActiveCalculatorId = 'anesthetic' | 'tetanus';

interface CalculatorsModuleProps {
  activeCalculator: ActiveCalculatorId;
  onChangeCalculator: (id: ActiveCalculatorId) => void;
}

const WEIGHT_PRESETS = [50, 60, 70, 80, 90, 100];

export function CalculatorsModule({
  activeCalculator,
  onChangeCalculator,
}: CalculatorsModuleProps) {
  // Nada vem pré-selecionado: um resultado só aparece com dados informados para o paciente.
  // Calculadora 1: Anestésico Local
  const [weightInput, setWeightInput] = useState<string>('');
  const [selectedDrugId, setSelectedDrugId] = useState<string | null>(null);
  const [selectedPercent, setSelectedPercent] = useState<number | null>(null);

  // Calculadora 2: Profilaxia Antitetânica
  const [vacHistory, setVacHistory] = useState<TetanusVaccinationHistory | null>(null);
  const [lastDose, setLastDose] = useState<TetanusLastDose | null>(null);
  const [woundRisk, setWoundRisk] = useState<TetanusWoundRisk | null>(null);

  const selectedDrug = useMemo(
    () => ANESTHETIC_DRUGS.find((d) => d.id === selectedDrugId) ?? null,
    [selectedDrugId]
  );

  const handleSelectDrug = (drugId: string) => {
    setSelectedDrugId(drugId);
    const nextDrug = ANESTHETIC_DRUGS.find((d) => d.id === drugId);
    if (nextDrug) {
      const stillValid = nextDrug.concentrations.some((c) => c.percent === selectedPercent);
      if (!stillValid) {
        setSelectedPercent(null);
      }
    }
  };

  const selectedConcentration = useMemo(() => {
    return (
      selectedDrug?.concentrations.find((c) => c.percent === selectedPercent) ?? null
    );
  }, [selectedDrug, selectedPercent]);

  const anestheticCalc = useMemo(() => {
    const parsedWeight = Number(weightInput.replace(',', '.'));
    if (!selectedDrug || !selectedConcentration || !Number.isFinite(parsedWeight) || parsedWeight <= 0) {
      return null;
    }
    const rawMaxMg = parsedWeight * selectedDrug.maxMgPerKg;
    const capped = rawMaxMg > selectedDrug.absoluteMaxMg;
    const exactMaxMg = Math.min(rawMaxMg, selectedDrug.absoluteMaxMg);
    const effectiveMaxMg = floorTo(exactMaxMg, 0);
    const maxVolumeMl = floorTo(exactMaxMg / selectedConcentration.mgPerMl, 1);

    return {
      weight: parsedWeight,
      rawMaxMg,
      capped,
      effectiveMaxMg,
      maxVolumeMl,
      ampoules20ml: maxVolumeMl / 20,
    };
  }, [weightInput, selectedDrug, selectedConcentration]);

  const tetanusResult = useMemo(
    () => {
      if (!vacHistory || !woundRisk) return null;
      if (vacHistory === 'gte-3') {
        return lastDose ? evaluateTetanusProphylaxis(vacHistory, lastDose, woundRisk) : null;
      }
      // Com < 3 doses o tempo da última dose não altera a conduta
      return evaluateTetanusProphylaxis(vacHistory, 'gt-10y', woundRisk);
    },
    [vacHistory, lastDose, woundRisk]
  );

  const toggleBtn = (active: boolean) =>
    `rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition active:scale-[0.98] ${
      active
        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-950 ring-1 ring-cyan-500/40 dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-100'
        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
    }`;

  return (
    <section aria-label="Calculadoras de Plantão">
      <div className="mb-3">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Calculadoras de Plantão
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Cálculo instantâneo com alertas automáticos de segurança clínica.
        </p>
      </div>

      {/* Seletor das 2 calculadoras */}
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onChangeCalculator('anesthetic')}
          className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeCalculator === 'anesthetic'
              ? 'bg-cyan-600 text-white shadow-xs dark:bg-cyan-500 dark:text-slate-950'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Syringe className="h-3.5 w-3.5" />
          Anestésico Local
        </button>
        <button
          type="button"
          onClick={() => onChangeCalculator('tetanus')}
          className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeCalculator === 'tetanus'
              ? 'bg-cyan-600 text-white shadow-xs dark:bg-cyan-500 dark:text-slate-950'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          Profilaxia Tétano
        </button>
      </div>

      {/* CALCULADORA 1: ANESTÉSICO LOCAL */}
      {activeCalculator === 'anesthetic' && (
        <div className="flow-grid space-y-4">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            {/* Peso */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="patient-weight"
                  className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  1. Peso do Paciente (kg)
                </label>
                <span className="text-xs text-slate-400">Usar peso ideal em obesidade</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative w-32 shrink-0">
                  <input
                    id="patient-weight"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    max={250}
                    step="0.5"
                    value={weightInput}
                    onChange={(e) => setWeightInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-3.5 pr-10 text-lg font-extrabold text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    kg
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {WEIGHT_PRESETS.map((kg) => (
                    <button
                      key={kg}
                      type="button"
                      onClick={() => setWeightInput(String(kg))}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition active:scale-95 ${
                        Number(weightInput) === kg
                          ? 'border-cyan-500 bg-cyan-500 text-slate-950'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                      }`}
                    >
                      {kg}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Fármaco */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Anestésico Local
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ANESTHETIC_DRUGS.map((drug) => {
                  const active = drug.id === selectedDrug?.id;
                  return (
                    <button
                      key={drug.id}
                      type="button"
                      onClick={() => handleSelectDrug(drug.id)}
                      className={toggleBtn(active)}
                    >
                      <span className="block">{drug.shortName}</span>
                      <span className="mt-0.5 block text-xs font-medium opacity-75">
                        {drug.maxMgPerKg.toLocaleString('pt-BR')} mg/kg · teto {drug.absoluteMaxMg} mg
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Concentração */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Concentração da Ampola / Frasco
              </p>
              {!selectedDrug && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Escolha o anestésico para ver as concentrações.
                </p>
              )}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {selectedDrug?.concentrations.map((conc) => {
                  const active = conc.percent === selectedConcentration?.percent;
                  return (
                    <button
                      key={conc.percent}
                      type="button"
                      onClick={() => setSelectedPercent(conc.percent)}
                      className={`${toggleBtn(active)} text-center`}
                    >
                      <span className="block text-sm font-bold">
                        {conc.percent.toLocaleString('pt-BR')}%
                      </span>
                      <span className="block text-xs font-normal opacity-75">
                        {conc.mgPerMl.toLocaleString('pt-BR')} mg/mL
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resultado em destaque */}
          {anestheticCalc && selectedDrug && selectedConcentration ? (
            <div className="overflow-hidden rounded-2xl border border-cyan-500/40 bg-white shadow-md dark:bg-slate-900">
              <div className="grid grid-cols-2 divide-x divide-slate-200 border-b border-slate-200 bg-gradient-to-br from-cyan-500/12 via-emerald-500/8 to-transparent dark:divide-slate-800 dark:border-slate-800">
                <div className="p-4 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                    Volume Máximo
                  </span>
                  <p className="mt-1 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                    {anestheticCalc.maxVolumeMl.toLocaleString('pt-BR', {
                      maximumFractionDigits: 1,
                    })}
                    <span className="ml-1 text-base font-bold text-cyan-600 dark:text-cyan-400">
                      mL
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    ≈ {anestheticCalc.ampoules20ml.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}{' '}
                    frasco(s) de 20 mL
                  </p>
                </div>

                <div className="p-4 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Dose Máxima{selectedDrug.id.startsWith('lido') && ' *'}
                  </span>
                  <p className="mt-1 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                    {anestheticCalc.effectiveMaxMg}
                    <span className="ml-1 text-base font-bold text-emerald-600 dark:text-emerald-400">
                      mg
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Teto absoluto: {selectedDrug.absoluteMaxMg} mg
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 p-4 text-xs">
                {/* Alerta automático quando atinge dose teto absoluta */}
                {anestheticCalc.capped && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-500/50 bg-amber-500/12 p-3 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div>
                      <span className="font-bold text-amber-800 dark:text-amber-300">
                        Dose teto absoluta atingida!{' '}
                      </span>
                      O cálculo por peso seria{' '}
                      <strong>{anestheticCalc.rawMaxMg.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mg</strong>, porém foi
                      limitado ao teto de segurança de{' '}
                      <strong>{selectedDrug.absoluteMaxMg} mg</strong>.
                    </div>
                  </div>
                )}

                {/* Fórmula transparente */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
                  <span className="font-bold text-slate-800 dark:text-slate-100">Cálculo transparente: </span>
                  {anestheticCalc.weight.toLocaleString('pt-BR')} kg ×{' '}
                  {selectedDrug.maxMgPerKg.toLocaleString('pt-BR')} mg/kg ={' '}
                  {anestheticCalc.rawMaxMg.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mg
                  {anestheticCalc.capped ? ` → teto ${selectedDrug.absoluteMaxMg} mg` : ''} ÷{' '}
                  {selectedConcentration.mgPerMl.toLocaleString('pt-BR')} mg/mL ={' '}
                  <strong className="text-cyan-700 dark:text-cyan-300">
                    {anestheticCalc.maxVolumeMl.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mL
                  </strong>
                </div>

                {/* Farmacocinética rápida */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-100 px-3 py-2 text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                    Início: <strong>{selectedDrug.onsetMinutes}</strong>
                  </span>
                  <span>
                    Duração: <strong>{selectedDrug.durationHours}</strong>
                  </span>
                  <span>
                    Solução: <strong>{selectedConcentration.label}</strong>
                  </span>
                </div>

                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedDrug.clinicalNote}
                </p>

                {selectedDrug.id.startsWith('lido') && <ControversyBox ids={['lidocaina']} />}

                {selectedDrug.hasVasoconstrictor && (
                  <p className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-relaxed text-amber-950 dark:text-amber-100">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{VASOCONSTRICTOR_WARNING}</span>
                  </p>
                )}

                {/* Alerta LAST */}
                <div className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/8 p-3 text-red-950 dark:bg-red-950/35 dark:text-red-100">
                  <OctagonAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  <div className="space-y-1.5 leading-relaxed">
                    <p>
                      <strong className="text-red-700 dark:text-red-300">Segurança (LAST): </strong>
                      Aspire antes de injetar. Sinais precoces: gosto metálico, parestesia perioral,
                      zumbido, tontura ou agitação. Podem evoluir para convulsão, arritmia e parada.
                    </p>
                    <p>
                      <strong className="text-red-700 dark:text-red-300">Se suspeitar: </strong>
                      pare a injeção, chame ajuda, garanta via aérea e O₂ 100%, monitorize e trate
                      convulsão com benzodiazepínico. Na intoxicação grave, emulsão lipídica 20%: bolus de
                      1,5 mL/kg EV e infusão de 0,25 mL/kg/min (máx. total 12 mL/kg).
                    </p>
                    <p>
                      <strong className="text-red-700 dark:text-red-300">Associação: </strong>
                      a toxicidade é aditiva. Ao usar lidocaína + bupivacaína, NÃO some as duas doses
                      máximas. Descontar também anestésico já aplicado.
                    </p>
                  </div>
                </div>

                {/* Referências médicas da calculadora */}
                <ReferencesBox references={selectedDrug.references} />
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Informe o peso, o anestésico e a concentração para calcular a dose e o volume máximos.
            </div>
          )}
        </div>
      )}

      {/* CALCULADORA 2: PROFILAXIA ANTITETÂNICA */}
      {activeCalculator === 'tetanus' && (
        <div className="flow-grid space-y-4">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            {/* 1. Histórico Vacinal */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Histórico Vacinal Prévio (dT / DTP)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setVacHistory('lt-3-or-unknown')}
                  className={toggleBtn(vacHistory === 'lt-3-or-unknown')}
                >
                  <span className="block">&lt; 3 doses ou Desconhecido</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Incompleto, incerto ou sem comprovação
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setVacHistory('gte-3')}
                  className={toggleBtn(vacHistory === 'gte-3')}
                >
                  <span className="block">≥ 3 doses comprovadas</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Esquema básico completo
                  </span>
                </button>
              </div>
            </div>

            {/* 2. Tempo da última dose (somente quando >= 3 doses) */}
            {vacHistory === 'gte-3' && (
              <div>
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  2. Tempo Desde a Última Dose
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setLastDose('lt-5y')}
                    className={`${toggleBtn(lastDose === 'lt-5y')} text-center`}
                  >
                    &lt; 5 anos
                  </button>
                  <button
                    type="button"
                    onClick={() => setLastDose('5-10y')}
                    className={`${toggleBtn(lastDose === '5-10y')} text-center`}
                  >
                    5 a 10 anos
                  </button>
                  <button
                    type="button"
                    onClick={() => setLastDose('gt-10y')}
                    className={`${toggleBtn(lastDose === 'gt-10y')} text-center`}
                  >
                    &gt; 10 anos
                  </button>
                </div>
              </div>
            )}

            {/* 3. Tipo de ferimento */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {vacHistory === 'gte-3' ? '3.' : '2.'} Classificação do Ferimento
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setWoundRisk('low')}
                  className={toggleBtn(woundRisk === 'low')}
                >
                  <span className="block">Baixo Risco (Mínimo / Limpo)</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Superficial, limpo, sem corpos estranhos ou necrose
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setWoundRisk('high')}
                  className={toggleBtn(woundRisk === 'high')}
                >
                  <span className="block">Alto Risco (Tetanogênico)</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Profundo, sujo/terra, mordedura, queimadura, fratura exposta, corpo estranho
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {/* Resultado Antitetânico */}
            <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-relaxed text-amber-950 dark:bg-amber-950/35 dark:text-amber-100">
              <strong>Menores de 7 anos:</strong> a dT não é a vacina indicada. Usar a vacina com componente
              tetânico do calendário infantil (Penta/DTP), conforme idade e orientação do PNI.
            </p>
            {tetanusResult ? (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Card Vacina dT */}
                <div
                  className={`rounded-xl border p-3.5 ${
                    tetanusResult.vaccineNeeded
                      ? 'border-amber-500/50 bg-amber-500/12 dark:bg-amber-950/35'
                      : 'border-emerald-500/40 bg-emerald-500/10 dark:bg-emerald-950/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Vacina (dT)
                    </span>
                    <span
                      className={`rounded-lg px-2.5 py-0.5 text-xs font-black uppercase ${
                        tetanusResult.vaccineNeeded
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {tetanusResult.vaccineNeeded ? 'SIM · Aplicar' : 'NÃO'}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-800 dark:text-slate-100">
                    {tetanusResult.vaccineAction}
                  </p>
                </div>

                {/* Card SAT / IGHAT */}
                <div
                  className={`rounded-xl border p-3.5 ${
                    tetanusResult.immunoglobulinNeeded
                      ? 'border-red-500/50 bg-red-500/12 dark:bg-red-950/40'
                      : 'border-emerald-500/40 bg-emerald-500/10 dark:bg-emerald-950/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      SAT / IGHAT
                    </span>
                    <span
                      className={`rounded-lg px-2.5 py-0.5 text-xs font-black uppercase ${
                        tetanusResult.immunoglobulinNeeded
                          ? 'bg-red-500 text-white'
                          : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {tetanusResult.immunoglobulinNeeded ? 'SIM · Aplicar' : 'NÃO'}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-800 dark:text-slate-100">
                    {tetanusResult.immunoglobulinAction}
                  </p>
                </div>
              </div>

              {/* Observações do MS/PNI */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Orientações Práticas (MS / PNI Brasil)
                </p>
                <ul className="space-y-1">
                  {tetanusResult.clinicalNotes.map((note) => (
                    <li
                      key={note}
                      className="text-[13px] leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      • {note}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Referências médicas do tétano */}
              <ReferencesBox references={tetanusResult.references} />
            </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Responda todas as etapas para ver a conduta antitetânica.
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
