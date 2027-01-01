import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ClipboardCopy, Flag, Mail, Share2 } from 'lucide-react';
import { REPORT_EMAIL } from '../data/report';
import { APP_VERSION } from '../data/updates';

/** Abre a página de relato já com o lugar preenchido. */
export const ReportContext = createContext<(place: string) => void>(() => {});

export function ReportLink({ place }: { place: string }) {
  const openReport = useContext(ReportContext);
  return (
    <button
      type="button"
      onClick={() => openReport(place)}
      className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-cyan-700 underline underline-offset-2 dark:text-cyan-400"
    >
      <Flag className="h-4 w-4 shrink-0" />
      Reportar erro
    </button>
  );
}

const fieldClass =
  'mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white';
const labelClass = 'block text-sm font-bold text-slate-900 dark:text-slate-100';
const buttonClass =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition active:scale-95 disabled:opacity-50';
const primaryClass = 'bg-cyan-700 text-white dark:bg-cyan-400 dark:text-slate-950';
const secondaryClass = 'border border-slate-300 dark:border-slate-700';

interface ReportErrorPageProps {
  place: string;
  onClose: () => void;
}

export function ReportErrorPage({ place: initialPlace, onClose }: ReportErrorPageProps) {
  const [place, setPlace] = useState(initialPlace);
  const [problem, setProblem] = useState('');
  const [source, setSource] = useState('');
  const [message, setMessage] = useState('');
  const [manual, setManual] = useState(false);
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    backRef.current?.focus();
    // A ficha que ficou atrás também trava a rolagem: devolve como estava
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const report = [
    `Erro no Veterano Med (versão ${APP_VERSION})`,
    `Onde: ${place.trim() || 'não informado'}`,
    `O que está errado: ${problem.trim()}`,
    source.trim() && `Fonte: ${source.trim()}`,
    `Data: ${new Date().toLocaleDateString('pt-BR')}`,
  ]
    .filter(Boolean)
    .join('\n');
  const empty = !problem.trim();

  // Abre o aplicativo de e-mail já preenchido; quem relata confere e envia
  const sendEmail = () => {
    setMessage('Abrimos seu e-mail com o relato. Falta tocar em enviar. Se nada abriu, use "Copiar relato".');
    window.location.href = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent('Erro no Veterano Med')}&body=${encodeURIComponent(report.replace(/\n/g, '\r\n'))}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(report);
      setManual(false);
      setMessage('Relato copiado.');
    } catch {
      setManual(true);
      setMessage('O aparelho não deixou copiar sozinho. Selecione o texto abaixo e copie.');
    }
  };

  const share = async () => {
    setMessage('');
    try {
      await navigator.share({ text: report });
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setMessage('Não foi possível compartilhar. Use "Copiar relato".');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-title"
      className="fixed inset-0 z-[60] overflow-y-auto bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
    >
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 pt-safe backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <button
            ref={backRef}
            type="button"
            onClick={onClose}
            className="flex h-11 items-center gap-0.5 rounded-xl border border-slate-200 bg-slate-100 pl-1.5 pr-3 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Voltar
          </button>
          <h1 id="report-title" className="text-lg font-extrabold tracking-tight">
            Reportar erro
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-2xl space-y-4 px-4 pt-4 pb-10 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>Achou uma dose, uma fonte ou um botão errado? Descreva aqui. Não escreva dados de pacientes.</p>

        <label className={labelClass}>
          Onde está o erro
          <input
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder="Ex.: Emergência, ficha de TEP"
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          O que está errado
          <textarea
            rows={5}
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Ex.: a dose deveria ser..."
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          Fonte, se tiver
          <input
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="Ex.: diretriz, bula ou livro, com a página"
            className={fieldClass}
          />
        </label>

        <div className="flex flex-wrap gap-2">
          {REPORT_EMAIL && (
            <button type="button" onClick={sendEmail} disabled={empty} className={`${buttonClass} ${primaryClass}`}>
              <Mail className="h-4 w-4" />
              Enviar por e-mail
            </button>
          )}
          <button
            type="button"
            onClick={copy}
            disabled={empty}
            className={`${buttonClass} ${REPORT_EMAIL ? secondaryClass : primaryClass}`}
          >
            <ClipboardCopy className="h-4 w-4" />
            Copiar relato
          </button>
          {'share' in navigator && (
            <button
              type="button"
              onClick={share}
              disabled={empty}
              className={`${buttonClass} ${secondaryClass}`}
            >
              <Share2 className="h-4 w-4" />
              Compartilhar
            </button>
          )}
        </div>
        <p role="status" className="font-semibold text-slate-900 empty:hidden dark:text-white">
          {message}
        </p>
        {REPORT_EMAIL && (
          <p>
            Endereço: <span className="break-all font-semibold">{REPORT_EMAIL}</span>
          </p>
        )}
        {manual && (
          <textarea
            readOnly
            rows={6}
            aria-label="Relato para copiar"
            value={report}
            onFocus={(e) => e.target.select()}
            className={fieldClass}
          />
        )}
      </div>
    </div>
  );
}
