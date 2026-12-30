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
import { normalizeText } from '../lib/search';

interface MedicationsModuleProps {
  /** Nome vindo da busca global: a lista abre filtrada e com a ficha aberta. */
  selectedName: string | null;
}

const COMPONENT_IDS = Object.keys(SUS_COMPONENTS) as SusComponent[];

const firstLetter = (med: SusMedication) => normalizeText(med.sortName ?? med.name).charAt(0).toUpperCase();

const chipClass = (active: boolean) =>
  `min-h-10 rounded-xl border px-3 text-xs font-bold transition active:scale-[0.97] ${
    active
      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-900 dark:text-cyan-100'
      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
  }`;

export function MedicationsModule({ selectedName }: MedicationsModuleProps) {
  const [query, setQuery] = useState(selectedName ?? '');
  const [component, setComponent] = useState<SusComponent | null>(null);
  const [openName, setOpenName] = useState<string | null>(selectedName);

  useEffect(() => {
    if (!selectedName) return;
    setQuery(selectedName);
    setComponent(null);
    setOpenName(selectedName);
  }, [selectedName]);

  const visible = useMemo(() => {
    const words = normalizeText(query).split(/\s+/).filter(Boolean);
    return SUS_MEDICATIONS.filter((med) => {
      if (component && !med.groups.some((group) => group.component === component)) return false;
      const name = normalizeText(med.name);
      return words.every((word) => name.includes(word));
    });
  }, [query, component]);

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
          <strong>Esta lista não traz doses.</strong> Os valores em mg ou mL são as apresentações do
          produto, não a posologia. A oferta varia conforme o município e o hospital.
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
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por componente do SUS">
          <button
            type="button"
            aria-pressed={component === null}
            onClick={() => setComponent(null)}
            className={chipClass(component === null)}
          >
            Todas
          </button>
          {COMPONENT_IDS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={component === id}
              onClick={() => setComponent(id)}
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
              <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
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
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="space-y-3 border-t border-slate-100 px-3.5 py-3 text-[13px] leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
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
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Fonte: {RENAME_EDITION}. A RENAME 2026 foi estabelecida pela Portaria GM/MS nº 12.741, de 14/12/2026;
        esta lista será atualizada quando a relação completa estiver disponível. Insumos não estão incluídos.
      </p>
    </div>
  );
}
