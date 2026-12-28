import { ShieldAlert } from 'lucide-react';

export function DisclaimerFooter() {
  return (
    <footer className="mt-8 border-t border-slate-200/80 pt-4 pb-24 text-center dark:border-slate-800/80">
      <div className="mx-auto flex max-w-xl items-center justify-center gap-2 px-4 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
        <p>
          Ferramenta de apoio à consulta rápida. Não substitui o julgamento clínico e os protocolos da instituição.
        </p>
      </div>
    </footer>
  );
}
