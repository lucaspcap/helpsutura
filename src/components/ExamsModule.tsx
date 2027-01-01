import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, Info, Search, TriangleAlert } from 'lucide-react';
import { EXAM_GROUPS, EXAMS, type Exam } from '../data/exams';
import { getControversy } from '../data/controversies';
import { useIsDesktop } from '../hooks/useIsDesktop';
import { normalizeText } from '../lib/search';
import { ControversyBox } from './ControversyBox';
import { ReportLink } from './ReportError';

interface ExamsModuleProps {
  /** Exame vindo da busca global: a ficha já abre. Objeto novo a cada busca. */
  selected: { id: string } | null;
}

const chipClass = (active: boolean) =>
  `min-h-10 rounded-xl border px-3 text-xs font-bold transition active:scale-[0.97] ${
    active
      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-900 dark:text-cyan-100'
      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
  }`;

const labelClass = 'font-bold text-slate-900 dark:text-slate-100';

function ExamDetails({ exam }: { exam: Exam }) {
  return (
    <div className="space-y-3 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
      <div>
        <p className={labelClass}>Para que serve</p>
        <p>{exam.purpose}</p>
      </div>
      <div className="rounded-xl bg-cyan-500/10 p-3">
        <p className="font-bold text-cyan-900 dark:text-cyan-200">Valor de referência (adulto)</p>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">{exam.reference}{getControversy(exam.id) && ' *'}</p>
        {exam.referenceBrazil && (
          <p className="mt-1.5">
            <strong className="text-slate-900 dark:text-slate-100">População brasileira:</strong>{' '}
            {exam.referenceBrazil}
          </p>
        )}
      </div>
      {exam.high && (
        <div>
          <p className={`${labelClass} flex items-center gap-1.5`}>
            <ArrowUp className="h-4 w-4 text-red-600 dark:text-red-400" />O que pode aumentar
          </p>
          <p>{exam.high}</p>
        </div>
      )}
      {exam.low && (
        <div>
          <p className={`${labelClass} flex items-center gap-1.5`}>
            <ArrowDown className="h-4 w-4 text-sky-600 dark:text-sky-400" />O que pode diminuir
          </p>
          <p>{exam.low}</p>
        </div>
      )}
      {exam.caution && (
        <div className="flex gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-amber-950 dark:text-amber-100">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{exam.caution}</p>
        </div>
      )}
      <ControversyBox ids={[exam.id]} />
      <p className="text-xs text-slate-500 dark:text-slate-400">Fontes: {exam.sources}</p>
      <ReportLink place={`Exames: ${exam.name}`} />
    </div>
  );
}

export function ExamsModule({ selected }: ExamsModuleProps) {
  const isDesktop = useIsDesktop();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(selected?.id ?? null);

  // Veio da busca: limpa os filtros e leva até a ficha
  useEffect(() => {
    if (!selected) return;
    setQuery('');
    setGroup(null);
    setOpenId(selected.id);
  }, [selected]);

  // Só rola depois que a lista já está sem filtro e com a ficha aberta
  const scrolledTo = useRef<ExamsModuleProps['selected']>(null);
  useEffect(() => {
    if (!selected || scrolledTo.current === selected) return;
    if (openId !== selected.id || group || query) return;
    scrolledTo.current = selected;
    document.querySelector(`#exam-${selected.id} button`)?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [selected, openId, group, query]);

  const visible = useMemo(() => {
    const words = normalizeText(query).split(/\s+/).filter(Boolean);
    return EXAMS.filter((exam) => {
      if (group && exam.group !== group) return false;
      const text = normalizeText(`${exam.name} ${exam.keywords.join(' ')}`);
      return words.every((word) => text.includes(word));
    });
  }, [query, group]);
  const openExam = visible.find((exam) => exam.id === openId);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Exames do pronto-socorro</h2>
        <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
          Para que serve cada exame, o valor de referência e o que pode alterar o resultado.
        </p>
      </div>

      <div className="flex gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[13px] leading-relaxed text-amber-950 dark:text-amber-100">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Vale a faixa impressa no laudo.</strong> A referência muda com o laboratório, o método, a
          idade e o sexo. Os valores daqui são para adultos; não use em crianças nem gestantes.
        </p>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filtrar exame"
          aria-label="Filtrar exames"
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-base text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
        {[null, ...EXAM_GROUPS].map((item) => (
          <button
            key={item ?? 'todos'}
            type="button"
            aria-pressed={group === item}
            onClick={() => setGroup(item)}
            className={chipClass(group === item)}
          >
            {item ?? `Todos (${EXAMS.length})`}
          </button>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="rounded-xl bg-slate-100 p-4 text-center text-[13px] leading-relaxed text-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Nenhum exame com esse nome nesta lista.
        </p>
      )}

      <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
        <ul className="space-y-2">
          {visible.map((exam, index) => {
            const isOpen = openId === exam.id;
            const startsGroup = index === 0 || visible[index - 1].group !== exam.group;
            return (
              <li key={exam.id} id={`exam-${exam.id}`}>
                {startsGroup && (
                  <p className="px-1 pb-1.5 pt-2 text-sm font-extrabold text-cyan-700 dark:text-cyan-400">
                    {exam.group}
                  </p>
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
                    onClick={() => setOpenId(isOpen ? null : exam.id)}
                    className="flex min-h-12 w-full items-center gap-3 px-3.5 py-2.5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">{exam.name}</span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">{exam.purpose}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition ${isDesktop ? '-rotate-90' : isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && !isDesktop && (
                    <div className="border-t border-slate-100 px-3.5 py-3 dark:border-slate-800">
                      <ExamDetails exam={exam} />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {isDesktop && visible.length > 0 && (
          <aside
            aria-label="Ficha do exame"
            aria-live="polite"
            className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            {openExam ? (
              <>
                <h3 className="mb-3 text-lg font-extrabold text-slate-900 dark:text-white">{openExam.name}</h3>
                <ExamDetails exam={openExam} />
              </>
            ) : (
              <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                Escolha um exame na lista para ver a ficha.
              </p>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
