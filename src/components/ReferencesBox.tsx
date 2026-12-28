import { BookOpen } from 'lucide-react';
import type { ClinicalReference } from '../data/types';

interface ReferencesBoxProps {
  references: ClinicalReference[];
  title?: string;
}

export function ReferencesBox({
  references,
  title = 'Fontes & Referências Médicas',
}: ReferencesBoxProps) {
  if (!references.length) return null;

  return (
    <div className="rounded-xl border border-slate-200/90 bg-slate-50/90 p-3 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
        <BookOpen className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
        <span>{title}</span>
      </div>
      <ul className="space-y-1.5">
        {references.map((ref) => (
          <li
            key={`${ref.source}-${ref.detail}`}
            className="text-xs leading-relaxed text-slate-700 dark:text-slate-300"
          >
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {ref.source}
            </span>
            {ref.year && (
              <span className="ml-1.5 rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {ref.year}
              </span>
            )}
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">
              {ref.detail}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
