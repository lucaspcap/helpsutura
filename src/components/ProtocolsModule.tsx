import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Droplets,
  Flame,
  OctagonAlert,
  PawPrint,
  Pill,
  RotateCcw,
  Scissors,
  ShieldAlert,
} from 'lucide-react';
import {
  evaluateAbscess,
  evaluateAnimalBite,
  evaluateWoundClosure,
  type AbscessPresentation,
  type AbscessSize,
  type AbscessSystemicRisk,
  type BiteAnimalType,
  type BiteDepth,
  type BiteLocation,
  type WoundContamination,
  type WoundLocation,
  type WoundTime,
} from '../data/protocols';
import type { BurnInput } from '../data/burns';
import type { PersistableItemType, ProtocolConduct } from '../data/types';
import { BurnFlow, EMPTY_BURN } from './BurnFlow';
import { ControversyBox } from './ControversyBox';
import { PersonalNoteBox } from './PersonalNoteBox';
import { ReferencesBox } from './ReferencesBox';

export type ActiveProtocolId =
  | 'fechamento-ferimentos'
  | 'abscessos-cutaneos'
  | 'mordeduras-animais'
  | 'queimaduras';

interface ProtocolsModuleProps {
  activeProtocol: ActiveProtocolId;
  onChangeProtocol: (id: ActiveProtocolId) => void;
  isFavorite: (type: PersistableItemType, id: string) => boolean;
  toggleFavorite: (type: PersistableItemType, id: string) => void;
  getNote: (type: PersistableItemType, id: string) => string;
  saveNote: (type: PersistableItemType, id: string, content: string) => void;
}

function ConductResultCard({ conduct }: { conduct: ProtocolConduct }) {
  const palette =
    conduct.severity === 'urgent'
      ? {
          border: 'border-red-500/45',
          headerBg: 'bg-red-500/12 dark:bg-red-950/50',
          badge: 'bg-red-500/20 text-red-700 dark:text-red-300',
          badgeText: 'Atenção Máxima / Restrição',
          icon: <OctagonAlert className="h-5 w-5 text-red-600 dark:text-red-400" />,
        }
      : conduct.severity === 'attention'
        ? {
            border: 'border-amber-500/45',
            headerBg: 'bg-amber-500/12 dark:bg-amber-950/40',
            badge: 'bg-amber-500/20 text-amber-800 dark:text-amber-300',
            badgeText: 'Conduta Criteriosa',
            icon: <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
          }
        : {
            border: 'border-emerald-500/45',
            headerBg: 'bg-emerald-500/12 dark:bg-emerald-950/35',
            badge: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300',
            badgeText: 'Conduta Padrão',
            icon: <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
          };

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${palette.border} bg-white shadow-sm dark:bg-slate-900`}
    >
      <div className={`border-b border-slate-200/70 p-4 dark:border-slate-800 ${palette.headerBg}`}>
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 shrink-0">{palette.icon}</div>
          <div>
            <span
              className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${palette.badge}`}
            >
              {palette.badgeText}
            </span>
            <h3 className="mt-1 text-base font-extrabold leading-snug text-slate-900 dark:text-white">
              {conduct.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">
              {conduct.primaryAction}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3 p-4">
        {/* Dreno / Packing (quando aplicável) */}
        {conduct.drainOrPacking && (
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-[13px] leading-relaxed text-slate-800 dark:text-slate-100">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
              <Droplets className="h-3.5 w-3.5" />
              {conduct.specificLabel ?? 'Conduta Específica (Dreno / Raiva)'}
            </div>
            <p>{conduct.drainOrPacking}</p>
          </div>
        )}

        {/* Antibioticoterapia */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <Pill className="h-3.5 w-3.5" />
            Antibioticoterapia
          </div>
          <p>{conduct.antibioticRecommendation}</p>
          {!conduct.noAntibioticDose && (
            <p className="mt-2 border-t border-slate-200 pt-2 font-semibold text-amber-800 dark:border-slate-800 dark:text-amber-300">
              Doses para ADULTOS. Em crianças, ver a dose por peso em Medicações. Conferir
              alergias, gestação/lactação e função renal antes de prescrever.
            </p>
          )}
        </div>

        <ControversyBox ids={conduct.controversies ?? []} />

        {/* Passo a passo */}
        <div>
          <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <ClipboardList className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            Checklist de Conduta
          </h4>
          <ul className="space-y-1.5">
            {conduct.steps.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sinais de Alarme */}
        {conduct.redFlags.length > 0 && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 dark:bg-amber-950/35">
            <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <ShieldAlert className="h-3.5 w-3.5" />
              Alertas &amp; Red Flags
            </h4>
            <ul className="space-y-1">
              {conduct.redFlags.map((flag) => (
                <li
                  key={flag}
                  className="text-[13px] leading-relaxed text-amber-950 dark:text-amber-100"
                >
                  • {flag}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Retorno */}
        <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
          <span className="font-bold text-slate-900 dark:text-slate-100">Seguimento: </span>
          {conduct.followUp}
        </p>

        {/* Referências médicas da conduta */}
        <ReferencesBox references={conduct.references} />
      </div>
    </div>
  );
}

export function ProtocolsModule({
  activeProtocol,
  onChangeProtocol,
  isFavorite,
  toggleFavorite,
  getNote,
  saveNote,
}: ProtocolsModuleProps) {
  // Estado do fluxo 1: Fechamento de Ferimentos
  const [contamination, setContamination] = useState<WoundContamination | null>(null);
  const [location, setLocation] = useState<WoundLocation | null>(null);
  const [time, setTime] = useState<WoundTime | null>(null);

  // Estado do fluxo 2: Abscessos Cutâneos
  const [presentation, setPresentation] = useState<AbscessPresentation | null>(null);
  const [abscessSize, setAbscessSize] = useState<AbscessSize | null>(null);
  const [systemicRisk, setSystemicRisk] = useState<AbscessSystemicRisk | null>(null);

  // Estado do fluxo 3: Mordeduras de Animais / Humana
  const [biteAnimal, setBiteAnimal] = useState<BiteAnimalType | null>(null);
  const [biteLocation, setBiteLocation] = useState<BiteLocation | null>(null);
  const [biteDepth, setBiteDepth] = useState<BiteDepth | null>(null);

  // Estado do fluxo 4: Queimaduras
  const [burn, setBurn] = useState<BurnInput>(EMPTY_BURN);

  useEffect(() => {
    // Limpa seleções incompatíveis quando muda a apresentação do abscesso
    if (presentation === 'local-alto-risco') {
      setAbscessSize(null);
      setSystemicRisk(null);
    } else if (presentation === 'sem-flutuacao') {
      setAbscessSize(null);
    }
  }, [presentation]);

  const woundConduct = useMemo(() => {
    if (!contamination || !location || !time) return null;
    return evaluateWoundClosure({ contamination, location, time });
  }, [contamination, location, time]);

  const abscessConduct = useMemo(() => {
    if (!presentation) return null;
    if (presentation === 'local-alto-risco') {
      return evaluateAbscess({
        presentation,
        size: 'grande',
        systemicRisk: 'presente',
      });
    }
    if (presentation === 'sem-flutuacao') {
      if (!systemicRisk) return null;
      return evaluateAbscess({
        presentation,
        size: 'pequeno',
        systemicRisk,
      });
    }
    if (!abscessSize || !systemicRisk) return null;
    return evaluateAbscess({
      presentation,
      size: abscessSize,
      systemicRisk,
    });
  }, [presentation, abscessSize, systemicRisk]);

  const biteConduct = useMemo(() => {
    if (!biteAnimal) return null;
    if (biteAnimal === 'morcego-silvestre' || biteAnimal === 'humana') {
      return evaluateAnimalBite({
        animal: biteAnimal,
        location: biteLocation ?? 'pescoco-mao-pe',
        depth: biteDepth ?? 'profunda-multipla',
      });
    }
    if (!biteLocation || !biteDepth) return null;
    return evaluateAnimalBite({
      animal: biteAnimal,
      location: biteLocation,
      depth: biteDepth,
    });
  }, [biteAnimal, biteLocation, biteDepth]);

  const resetCurrentFlow = () => {
    if (activeProtocol === 'fechamento-ferimentos') {
      setContamination(null);
      setLocation(null);
      setTime(null);
    } else if (activeProtocol === 'abscessos-cutaneos') {
      setPresentation(null);
      setAbscessSize(null);
      setSystemicRisk(null);
    } else if (activeProtocol === 'queimaduras') {
      setBurn(EMPTY_BURN);
    } else {
      setBiteAnimal(null);
      setBiteLocation(null);
      setBiteDepth(null);
    }
  };

  const optionBtnClass = (selected: boolean) =>
    `flex-1 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition active:scale-[0.98] ${
      selected
        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-900 ring-1 ring-cyan-500/40 dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-100'
        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
    }`;

  return (
    <section aria-label="Árvore de Decisão Clínica">
      <div className="mb-3 flex items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Árvore de Decisão ("O que fazer")
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Responda em poucos toques para obter a conduta imediata de plantão.
          </p>
        </div>

        <button
          type="button"
          onClick={resetCurrentFlow}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-400"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Limpar
        </button>
      </div>

      {/* Seletor entre os 4 fluxos */}
      <div className="mb-4 grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-2xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onChangeProtocol('fechamento-ferimentos')}
          className={`flex items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-bold transition ${
            activeProtocol === 'fechamento-ferimentos'
              ? 'bg-cyan-600 text-white shadow-xs dark:bg-cyan-500 dark:text-slate-950'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Scissors className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Feridas</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeProtocol('abscessos-cutaneos')}
          className={`flex items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-bold transition ${
            activeProtocol === 'abscessos-cutaneos'
              ? 'bg-cyan-600 text-white shadow-xs dark:bg-cyan-500 dark:text-slate-950'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Droplets className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Abscessos</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeProtocol('mordeduras-animais')}
          className={`flex items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-bold transition ${
            activeProtocol === 'mordeduras-animais'
              ? 'bg-cyan-600 text-white shadow-xs dark:bg-cyan-500 dark:text-slate-950'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <PawPrint className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Mordeduras</span>
        </button>
        <button
          type="button"
          onClick={() => onChangeProtocol('queimaduras')}
          className={`flex items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-bold transition ${
            activeProtocol === 'queimaduras'
              ? 'bg-cyan-600 text-white shadow-xs dark:bg-cyan-500 dark:text-slate-950'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Flame className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Queimaduras</span>
        </button>
      </div>

      {/* FLUXO 1: FECHAMENTO DE FERIMENTOS */}
      {activeProtocol === 'fechamento-ferimentos' && (
        <div className="flow-grid space-y-4">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            {/* Etapa 1 */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Grau de Contaminação
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setContamination('limpo')}
                  className={optionBtnClass(contamination === 'limpo')}
                >
                  <span className="block">Limpo</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Vidro, faca limpa, corte doméstico
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setContamination('contaminado')}
                  className={optionBtnClass(contamination === 'contaminado')}
                >
                  <span className="block">Contaminado</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Terra, asfalto, desvitalizado, corpo estranho
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeProtocol('mordeduras-animais')}
                  className={optionBtnClass(false)}
                >
                  <span className="block">Mordedura →</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Abre o fluxo próprio de mordeduras e raiva
                  </span>
                </button>
              </div>
            </div>

            {/* Etapa 2 */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Localização Anatômica
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setLocation('face-couro')}
                  className={optionBtnClass(location === 'face-couro')}
                >
                  <span className="block">Face / Couro Cabeludo</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Rica vascularização (janela mais tolerante)
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setLocation('outras-areas')}
                  className={optionBtnClass(location === 'outras-areas')}
                >
                  <span className="block">Outras Áreas (Tronco / Membros / Mão / Pé)</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Maior risco infeccioso com o tempo
                  </span>
                </button>
              </div>
            </div>

            {/* Etapa 3 */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Tempo de Evolução
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setTime('lt-8h')}
                  className={optionBtnClass(time === 'lt-8h')}
                >
                  <span className="block text-center">&lt; 6–8h</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTime('8-12h')}
                  className={optionBtnClass(time === '8-12h')}
                >
                  <span className="block text-center">8 a 12h</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTime('12-24h')}
                  className={optionBtnClass(time === '12-24h')}
                >
                  <span className="block text-center">12 a 24h</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTime('gt-24h')}
                  className={optionBtnClass(time === 'gt-24h')}
                >
                  <span className="block text-center">&gt; 24h</span>
                </button>
              </div>
            </div>
          </div>

          {woundConduct ? (
            <ConductResultCard conduct={woundConduct} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
              Selecione as 3 opções para gerar a conduta de fechamento e antibioticoterapia.
            </div>
          )}

          <PersonalNoteBox
            itemType="protocol"
            itemId="fechamento-ferimentos"
            isFavorite={isFavorite('protocol', 'fechamento-ferimentos')}
            note={getNote('protocol', 'fechamento-ferimentos')}
            onToggleFavorite={() => toggleFavorite('protocol', 'fechamento-ferimentos')}
            onSaveNote={(content) => saveNote('protocol', 'fechamento-ferimentos', content)}
            compact
          />
        </div>
      )}

      {/* FLUXO 2: ABSCESSOS CUTÂNEOS */}
      {activeProtocol === 'abscessos-cutaneos' && (
        <div className="flow-grid space-y-4">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            {/* Etapa 1 */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Avaliação Clínica / Exame Físico
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setPresentation('flutuacao')}
                  className={optionBtnClass(presentation === 'flutuacao')}
                >
                  <span className="block">Flutuação Clara</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Coleção palpável ou confirmada ao USG
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPresentation('sem-flutuacao')}
                  className={optionBtnClass(presentation === 'sem-flutuacao')}
                >
                  <span className="block">Sem Flutuação</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Apenas enduração / celulite inicial
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPresentation('local-alto-risco')}
                  className={optionBtnClass(presentation === 'local-alto-risco')}
                >
                  <span className="block">Local de Alto Risco</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Perianal profundo, mão, triângulo face, pescoço
                  </span>
                </button>
              </div>
            </div>

            {/* Etapa 2 (apenas se flutuação) */}
            {presentation === 'flutuacao' && (
              <div>
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  2. Tamanho / Cavidade do Abscesso
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setAbscessSize('pequeno')}
                    className={optionBtnClass(abscessSize === 'pequeno')}
                  >
                    <span className="block">Pequeno (&lt; 2 cm)</span>
                    <span className="mt-0.5 block text-xs font-normal opacity-75">
                      Superficial, cavidade única simples
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAbscessSize('grande')}
                    className={optionBtnClass(abscessSize === 'grande')}
                  >
                    <span className="block">Moderado / Grande (≥ 2 cm)</span>
                    <span className="mt-0.5 block text-xs font-normal opacity-75">
                      Ou cavidade profunda, multiloculada ou extensa
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Etapa 3 (se flutuação ou sem flutuação) */}
            {(presentation === 'flutuacao' || presentation === 'sem-flutuacao') && (
              <div>
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {presentation === 'flutuacao' ? '3.' : '2.'} Sinais Sistêmicos ou Fatores de Risco
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setSystemicRisk('ausente')}
                    className={optionBtnClass(systemicRisk === 'ausente')}
                  >
                    <span className="block">Ausentes (Hígido / Localizado)</span>
                    <span className="mt-0.5 block text-xs font-normal opacity-75">
                      Afebril, imunocompetente, celulite &lt; 5 cm
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSystemicRisk('presente')}
                    className={optionBtnClass(systemicRisk === 'presente')}
                  >
                    <span className="block">Presentes (Gravidade / Risco)</span>
                    <span className="mt-0.5 block text-xs font-normal opacity-75">
                      Febre/SIRS, celulite &gt; 5 cm, DM, imunossupressão, recidiva
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {abscessConduct ? (
            <ConductResultCard conduct={abscessConduct} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
              Complete as etapas para visualizar a conduta de drenagem, dreno/gaze e ATB.
            </div>
          )}

          <PersonalNoteBox
            itemType="protocol"
            itemId="abscessos-cutaneos"
            isFavorite={isFavorite('protocol', 'abscessos-cutaneos')}
            note={getNote('protocol', 'abscessos-cutaneos')}
            onToggleFavorite={() => toggleFavorite('protocol', 'abscessos-cutaneos')}
            onSaveNote={(content) => saveNote('protocol', 'abscessos-cutaneos', content)}
            compact
          />
        </div>
      )}

      {/* FLUXO 3: MORDEDURAS DE ANIMAIS & HUMANA */}
      {activeProtocol === 'mordeduras-animais' && (
        <div className="flow-grid space-y-4">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
            {/* Etapa 1: Animal */}
            <div>
              <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Tipo de Animal / Condição
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setBiteAnimal('cao-observavel')}
                  className={optionBtnClass(biteAnimal === 'cao-observavel')}
                >
                  <span className="block">Cão Observável (10 dias)</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Sadio, domiciliado, possível acompanhar
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setBiteAnimal('cao-nao-observavel')}
                  className={optionBtnClass(biteAnimal === 'cao-nao-observavel')}
                >
                  <span className="block">Cão Não Observável / Suspeito</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Desconhecido, fugiu, morreu ou sinais de raiva
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setBiteAnimal('gato')}
                  className={optionBtnClass(biteAnimal === 'gato')}
                >
                  <span className="block">Gato</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Ferida puntiforme — alto risco de Pasteurella
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setBiteAnimal('morcego-silvestre')}
                  className={optionBtnClass(biteAnimal === 'morcego-silvestre')}
                >
                  <span className="block">Morcego ou Animal Silvestre</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    SEMPRE acidente grave (vacina + SAR/IGHAR)
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setBiteAnimal('humana')}
                  className={`${optionBtnClass(biteAnimal === 'humana')} sm:col-span-2`}
                >
                  <span className="block">Mordedura Humana ("Fight Bite")</span>
                  <span className="mt-0.5 block text-xs font-normal opacity-75">
                    Flora polimicrobiana / Eikenella · Sem profilaxia para raiva
                  </span>
                </button>
              </div>
            </div>

            {/* Etapas 2 e 3 (para cão e gato) */}
            {biteAnimal && biteAnimal !== 'morcego-silvestre' && biteAnimal !== 'humana' && (
              <>
                <div>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    2. Localização da Mordedura
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setBiteLocation('face')}
                      className={optionBtnClass(biteLocation === 'face')}
                    >
                      <span className="block">Face / Couro Cabeludo</span>
                      <span className="mt-0.5 block text-xs font-normal opacity-75">
                        Classifica acidente como GRAVE (MS)
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBiteLocation('pescoco-mao-pe')}
                      className={optionBtnClass(biteLocation === 'pescoco-mao-pe')}
                    >
                      <span className="block">Pescoço, Mão, Dedos ou Pé</span>
                      <span className="mt-0.5 block text-xs font-normal opacity-75">
                        Classifica acidente como GRAVE (MS)
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBiteLocation('tronco-membros')}
                      className={optionBtnClass(biteLocation === 'tronco-membros')}
                    >
                      <span className="block">Tronco, Braço ou Perna</span>
                      <span className="mt-0.5 block text-xs font-normal opacity-75">
                        Fora de áreas nobres/terminações nervosas
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    3. Características do Ferimento
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setBiteDepth('superficial')}
                      className={optionBtnClass(biteDepth === 'superficial')}
                    >
                      <span className="block">Superficial / Único</span>
                      <span className="mt-0.5 block text-xs font-normal opacity-75">
                        Sem dilaceração ou perfuração profunda
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBiteDepth('profunda-multipla')}
                      className={optionBtnClass(biteDepth === 'profunda-multipla')}
                    >
                      <span className="block">Profundo, Múltiplo ou Extenso</span>
                      <span className="mt-0.5 block text-xs font-normal opacity-75">
                        Classifica acidente como GRAVE (MS)
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {biteConduct ? (
            <ConductResultCard conduct={biteConduct} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
              Selecione o animal e as características da lesão para ver a conduta de fechamento, ATB e profilaxia da raiva (MS).
            </div>
          )}

          <PersonalNoteBox
            itemType="protocol"
            itemId="mordeduras-animais"
            isFavorite={isFavorite('protocol', 'mordeduras-animais')}
            note={getNote('protocol', 'mordeduras-animais')}
            onToggleFavorite={() => toggleFavorite('protocol', 'mordeduras-animais')}
            onSaveNote={(content) => saveNote('protocol', 'mordeduras-animais', content)}
            compact
          />
        </div>
      )}

      {/* FLUXO 4: QUEIMADURAS */}
      {activeProtocol === 'queimaduras' && (
        <div className="flow-grid space-y-4">
          <BurnFlow
            value={burn}
            onChange={setBurn}
            optionClass={optionBtnClass}
            renderConduct={(conduct) => <ConductResultCard conduct={conduct} />}
          />

          <PersonalNoteBox
            itemType="protocol"
            itemId="queimaduras"
            isFavorite={isFavorite('protocol', 'queimaduras')}
            note={getNote('protocol', 'queimaduras')}
            onToggleFavorite={() => toggleFavorite('protocol', 'queimaduras')}
            onSaveNote={(content) => saveNote('protocol', 'queimaduras', content)}
            compact
          />
        </div>
      )}
    </section>
  );
}
