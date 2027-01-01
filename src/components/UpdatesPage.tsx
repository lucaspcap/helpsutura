import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  Download,
  HelpCircle,
  NotebookPen,
  RefreshCw,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { CONTENT_AUTHOR } from '../data/author';
import { AddressSteps } from './AddressNotice';
import { BackupPanel, type BackupPanelProps } from './BackupPanel';
import { APP_RELEASES, APP_VERSION, CONTENT_UNDER_REVIEW } from '../data/updates';

interface UpdatesPageProps extends BackupPanelProps {
  open: boolean;
  onClose: () => void;
}

type CheckStatus = 'idle' | 'checking' | 'latest' | 'found' | 'offline' | 'unavailable' | 'error';

const STATUS_MESSAGES: Record<Exclude<CheckStatus, 'idle' | 'checking'>, string> = {
  latest: 'Você já está com a versão mais recente.',
  found: 'Nova versão encontrada. Aguarde: a tela vai recarregar sozinha.',
  offline: 'Você está sem internet. O app continua funcionando; tente de novo quando tiver conexão.',
  unavailable:
    'Não foi possível verificar neste navegador. Feche o app, abra de novo com internet e confira a versão.',
  error: 'Não foi possível verificar agora. Tente de novo em alguns minutos.',
};

async function checkForUpdate(): Promise<CheckStatus> {
  if (!navigator.onLine) return 'offline';
  const registration = await navigator.serviceWorker?.getRegistration();
  if (!registration) return 'unavailable';
  try {
    await registration.update();
  } catch {
    return 'error';
  }
  return registration.installing || registration.waiting ? 'found' : 'latest';
}

const STEPS = [
  {
    title: 'Abra o app com internet',
    text: 'Pode ser Wi-Fi ou dados móveis. O app procura uma nova versão sozinho.',
  },
  {
    title: 'Aguarde alguns segundos',
    text: 'A nova versão é baixada em segundo plano, enquanto você usa o app.',
  },
  {
    title: 'A tela recarrega uma vez',
    text: 'Isso é normal. Se estiver no meio de um cálculo, preencha os dados de novo.',
  },
  {
    title: 'Confira a versão nesta página',
    text: 'Depois disso, a nova versão também funciona sem internet.',
  },
];

const QUESTIONS = [
  {
    question: 'Preciso baixar em uma loja de aplicativos?',
    answer: 'Não. O Veterano Med se atualiza direto pela internet, sem App Store ou Google Play.',
  },
  {
    question: 'E se eu ficar sem internet no plantão?',
    answer:
      'O app continua funcionando com a última versão baixada. Para não ficar com conteúdo antigo, abra o app com internet de tempos em tempos.',
  },
  {
    question: 'O app não atualizou. O que eu faço?',
    answer:
      'Toque em "Verificar atualização" nesta página. Se não resolver, feche o app por completo e abra de novo com internet.',
  },
  {
    question: 'O ícone antigo continua na tela inicial. É problema?',
    answer:
      'Não. O ícone pode não mudar, mas o conteúdo é atualizado normalmente. Não remova o app só por isso: no iPhone, remover pode apagar suas notas.',
  },
];

function Section({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
        <span className="text-cyan-600 dark:text-cyan-400">{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-cyan-500">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function UpdatesPage({ open, onClose, backup, onImport }: UpdatesPageProps) {
  const [status, setStatus] = useState<CheckStatus>('idle');
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    setStatus('idle');
    backRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCheck = async () => {
    setStatus('checking');
    setStatus(await checkForUpdate());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="updates-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
    >
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 pt-safe backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-2xl lg:max-w-4xl items-center gap-3 px-4 py-3">
          <button
            ref={backRef}
            type="button"
            onClick={onClose}
            className="flex h-9 items-center gap-0.5 rounded-xl border border-slate-200 bg-slate-100 pl-1.5 pr-3 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Voltar
          </button>
          <h1 id="updates-title" className="text-lg font-extrabold tracking-tight">
            Atualizações
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-2xl lg:max-w-4xl space-y-4 px-4 pt-4 pb-10 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <AddressSteps backup={backup} />
        <div className="rounded-2xl border border-cyan-500/40 bg-cyan-500/10 p-4">
          <p className="text-base font-bold text-slate-900 dark:text-white">
            Sua versão: {APP_VERSION}
          </p>
          <p className="mt-1">
            O Veterano Med se atualiza sozinho e de graça. Basta abrir o app com internet.
          </p>
          <button
            type="button"
            onClick={handleCheck}
            disabled={status === 'checking' || status === 'found'}
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-600 px-4 text-sm font-bold text-white transition active:scale-95 disabled:opacity-60 dark:bg-cyan-400 dark:text-slate-950"
          >
            <RefreshCw className={`h-4 w-4 ${status === 'checking' ? 'animate-spin' : ''}`} />
            {status === 'checking' ? 'Verificando...' : 'Verificar atualização'}
          </button>
          <p role="status" className={status === 'idle' || status === 'checking' ? 'sr-only' : 'mt-3 font-semibold text-slate-900 dark:text-white'}>
            {status !== 'idle' && status !== 'checking' ? STATUS_MESSAGES[status] : ''}
          </p>
        </div>

        <Section icon={<Download className="h-5 w-5" />} title="Como atualizar">
          <ol className="space-y-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-sm font-bold text-cyan-700 dark:text-cyan-300">
                  {index + 1}
                </span>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{step.title}</p>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section icon={<NotebookPen className="h-5 w-5" />} title="Suas notas e favoritos">
          <BulletList
            items={[
              'Atualizar não apaga notas nem favoritos.',
              'Eles ficam só neste aparelho e não passam sozinhos para outro celular ou endereço.',
              'Remover o app ou limpar os dados do navegador pode apagar tudo. Antes, salve uma cópia com os botões abaixo.',
              'Nota que ainda não foi salva pode se perder quando a tela recarrega.',
              'Não escreva nas notas dados que identifiquem pacientes.',
            ]}
          />
          <BackupPanel backup={backup} onImport={onImport} />
        </Section>

        {APP_RELEASES.map((release) => (
          <Section
            key={release.version}
            icon={<Sparkles className="h-5 w-5" />}
            title={`O que mudou na versão ${release.version}`}
          >
            <p className="mb-3 text-slate-500 dark:text-slate-400">{release.date}</p>
            {release.clinical.length > 0 && (
              <div className="mb-4">
                <h3 className="mb-1.5 font-bold text-slate-900 dark:text-slate-100">Conteúdo clínico</h3>
                <BulletList items={release.clinical} />
              </div>
            )}
            {release.usability.length > 0 && (
              <div>
                <h3 className="mb-1.5 font-bold text-slate-900 dark:text-slate-100">Uso do app</h3>
                <BulletList items={release.usability} />
              </div>
            )}
          </Section>
        ))}

        {CONTENT_UNDER_REVIEW.length > 0 && (
          <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-amber-950 dark:text-amber-100">
            <h2 className="mb-2 flex items-center gap-2 text-base font-bold">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              Conteúdo em revisão clínica
            </h2>
            <p className="mb-2">
              Estes temas ainda passam por revisão final e podem mudar. Até lá, siga o protocolo da sua
              instituição:
            </p>
            <BulletList items={CONTENT_UNDER_REVIEW} />
          </section>
        )}

        <Section icon={<HelpCircle className="h-5 w-5" />} title="Dúvidas comuns">
          <dl className="space-y-4">
            {QUESTIONS.map((item) => (
              <div key={item.question}>
                <dt className="font-bold text-slate-900 dark:text-slate-100">{item.question}</dt>
                <dd className="mt-0.5">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section icon={<Stethoscope className="h-5 w-5" />} title="Responsável pelo conteúdo">
          <p className="font-bold text-slate-900 dark:text-slate-100">{CONTENT_AUTHOR.name}</p>
          <p>Médico · {CONTENT_AUTHOR.registration}</p>
        </Section>
      </div>
    </div>
  );
}
