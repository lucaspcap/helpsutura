import { ShieldAlert } from 'lucide-react';
import { CONTENT_AUTHOR } from '../data/author';
import { APP_VERSION } from '../data/updates';
import { ReportLink } from './ReportError';

interface DisclaimerFooterProps {
  onOpenUpdates: () => void;
  /** Nome da tela atual, para o relato de erro */
  place: string;
}

export function DisclaimerFooter({ onOpenUpdates, place }: DisclaimerFooterProps) {
  return (
    <footer className="mt-8 border-t border-slate-200/80 pt-4 pb-24 lg:pb-8 text-center dark:border-slate-800/80">
      <div className="mx-auto flex max-w-xl items-center justify-center gap-2 px-4 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
        <p>
          Ferramenta de apoio à consulta rápida. Não substitui o julgamento clínico e os protocolos da instituição.
        </p>
      </div>
      <p className="mt-2 px-4 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
        Responsável pelo conteúdo: {CONTENT_AUTHOR.name} · {CONTENT_AUTHOR.registration}
      </p>
      <button
        type="button"
        onClick={onOpenUpdates}
        className="mt-2 min-h-11 px-4 text-[13px] font-semibold text-cyan-700 underline underline-offset-2 dark:text-cyan-400"
      >
        Atualizações · versão {APP_VERSION}
      </button>
      <ReportLink place={place} />
    </footer>
  );
}
