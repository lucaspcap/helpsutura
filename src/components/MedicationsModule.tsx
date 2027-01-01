import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, Info, Search } from 'lucide-react';
import {
  bularioUrl,
  RENAME_EDITION,
  SUS_COMPONENTS,
  SUS_MEDICATIONS,
  type SusComponent,
  type SusMedication,
} from '../data/medications';
import { DOSES } from '../data/doses';
import { ControversyBox } from './ControversyBox';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { normalizeText } from '../lib/search';

interface MedicationsModuleProps {
  /** Nome vindo da busca global: a lista abre filtrada e com a ficha aberta. */
  selectedName: string | null;
}

const DOSE_COUNT = Object.keys(DOSES).length;
const COMPONENT_IDS = Object.keys(SUS_COMPONENTS) as SusComponent[];

const firstLetter = (med: SusMedication) => normalizeText(med.sortName ?? med.name).charAt(0).toUpperCase();

const chipClass = (active: boolean) =>
  `min-h-10 rounded-xl border px-3 text-xs font-bold transition active:scale-[0.97] ${
    active
      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-900 dark:text-cyan-100'
      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
  }`;

function MedicationDetails({ med }: { med: SusMedication }) {
  return (
    <div className="space-y-3 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
      {DOSES[med.name] && (
        <div className="space-y-2.5">
          <p className="font-bold text-cyan-800 dark:text-cyan-300">{DOSES[med.name].use}</p>
          {([['Adulto', DOSES[med.name].adult], ['Criança', DOSES[med.name].child], ['Cuidados', DOSES[med.name].care]] as const).map(([label, items]) => (
            <div key={label}>
              <p className="font-bold text-slate-900 dark:text-slate-100">{label}</p>
              <ul className="mt-0.5 space-y-0.5">
                {items.map((item) => (<li key={item} className="flex gap-1.5"><span aria-hidden>•</span><span>{item}</span></li>))}
              </ul>
            </div>
          ))}
          {DOSES[med.name].renal && (
            <p><strong className="text-slate-900 dark:text-slate-100">Função renal (adulto):</strong> {DOSES[med.name].renal}</p>
          )}
          <ControversyBox ids={[DOSES[med.name].controversy ?? '']} />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Fontes: {DOSES[med.name].sources}. Confira a bula e o protocolo local antes de prescrever.
          </p>
        </div>
      )}
      {med.groups.map((group) => (
        <div key={group.component}>
          <p className="font-bold text-slate-900 dark:text-slate-100">
            Apresentações · {SUS_COMPONENTS[group.component].label}
          </p>
          <ul className="mt-0.5 space-y-0.5">
            {group.presentations.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      ))}
      <a
        href={bularioUrl(med.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-700 px-3 text-center text-sm font-bold text-white transition active:scale-[0.98] dark:bg-cyan-400 dark:text-slate-950"
      >
        <ExternalLink className="h-4 w-4 shrink-0" />
        Buscar bula na Anvisa
      </a>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Precisa de internet. O nome já vai preenchido: toque em "Consultar". Se não aparecer,
        tente o nome comercial.
      </p>
    </div>
  );
}

export function MedicationsModule({ selectedName }: MedicationsModuleProps) {
  const isDesktop = useIsDesktop();
  const [query, setQuery] = useState(selectedName ?? '');
  const [component, setComponent] = useState<SusComponent | null>(null);
  const [onlyDoses, setOnlyDoses] = useState(false);
  const [openName, setOpenName] = useState<string | null>(selectedName);

  useEffect(() => {
    if (!selectedName) return;
    setQuery(selectedName);
    setComponent(null);
    setOnlyDoses(false);
    setOpenName(selectedName);
  }, [selectedName]);

  const visible = useMemo(() => {
    const words = normalizeText(query).split(/\s+/).filter(Boolean);
    return SUS_MEDICATIONS.filter((med) => {
      if (onlyDoses && !DOSES[med.name]) return false;
      if (component && !med.groups.some((group) => group.component === component)) return false;
      const name = normalizeText(med.name);
      return words.every((word) => name.includes(word));
    });
  }, [query, component, onlyDoses]);
  const openMed = visible.find((med) => med.name === openName);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Medicações do SUS</h2>
        <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
          Lista oficial do Ministério da Saúde, com acesso à bula na Anvisa.
        </p>
      </div>

      <div className="flex gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-relaxed text-amber-950 dark:text-amber-100">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Só {DOSE_COUNT} medicações têm dose revisada</strong> (filtro "Com dose"). Nas outras, os
          valores em mg ou mL são as apresentações do produto, não a posologia. A oferta varia conforme o
          município e o hospital.
        </p>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filtrar pelo nome"
          aria-label="Filtrar medicações pelo nome"
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-base text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar a lista">
          <button
            type="button"
            aria-pressed={component === null && !onlyDoses}
            onClick={() => {
              setComponent(null);
              setOnlyDoses(false);
            }}
            className={chipClass(component === null && !onlyDoses)}
          >
            Todas
          </button>
          <button
            type="button"
            aria-pressed={onlyDoses}
            onClick={() => {
              setComponent(null);
              setOnlyDoses(true);
            }}
            className={chipClass(onlyDoses)}
          >
            Com dose
          </button>
          {COMPONENT_IDS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={component === id}
              onClick={() => {
                setComponent(id);
                setOnlyDoses(false);
              }}
              className={chipClass(component === id)}
            >
              {SUS_COMPONENTS[id].label}
            </button>
          ))}
        </div>
        {component && (
          <p className="mt-2 text-[13px] text-slate-600 dark:text-slate-400">{SUS_COMPONENTS[component].hint}</p>
        )}
      </div>

      <p aria-live="polite" className="text-[13px] font-semibold text-slate-600 dark:text-slate-400">
        {visible.length === 1 ? '1 medicação' : `${visible.length} medicações`}, em ordem de princípio ativo
      </p>

      {visible.length === 0 && (
        <p className="rounded-xl bg-slate-100 p-4 text-center text-[13px] leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Nenhuma medicação com esse nome nesta lista. Confira a grafia ou tente o princípio ativo.
        </p>
      )}

      <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
        <ul className="space-y-2">
          {visible.map((med, index) => {
            const isOpen = openName === med.name;
            const letter = firstLetter(med);
            const startsLetter = index === 0 || firstLetter(visible[index - 1]) !== letter;
            return (
              <li key={med.name}>
                {startsLetter && (
                  <p className="px-1 pb-1.5 pt-2 text-sm font-extrabold text-cyan-700 dark:text-cyan-400">{letter}</p>
                )}
                <div
                  className={`rounded-xl border bg-white dark:bg-slate-900 ${
                    isOpen && isDesktop
                      ? 'border-cyan-500 dark:border-cyan-400'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenName(isOpen ? null : med.name)}
                    className="flex min-h-12 w-full items-center gap-3 px-3.5 py-2.5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-slate-900 [overflow-wrap:anywhere] first-letter:uppercase dark:text-slate-100">
                        {med.name}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">
                        {med.groups.map((group) => SUS_COMPONENTS[group.component].label).join(' · ')}
                        {DOSES[med.name] && ' · Com dose'}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition ${isDesktop ? '-rotate-90' : isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && !isDesktop && (
                    <div className="border-t border-slate-100 px-3.5 py-3 dark:border-slate-800">
                      <MedicationDetails med={med} />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {/* Em tela grande, a ficha abre ao lado e a lista não se mexe */}
        {isDesktop && visible.length > 0 && (
          <aside
            aria-label="Ficha da medicação"
            aria-live="polite"
            className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            {openMed ? (
              <>
                <h3 className="mb-3 text-lg font-extrabold text-slate-900 first-letter:uppercase dark:text-white">
                  {openMed.name}
                </h3>
                <MedicationDetails med={openMed} />
              </>
            ) : (
              <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                Escolha uma medicação na lista para ver a ficha.
              </p>
            )}
          </aside>
        )}
      </div>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Fonte: {RENAME_EDITION}. A RENAME 2026 foi estabelecida pela Portaria GM/MS nº 12.741, de 14/12/2026;
        esta lista será atualizada quando a relação completa estiver disponível. Insumos não estão incluídos.
      </p>
    </div>
  );
}
