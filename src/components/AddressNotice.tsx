import { ChevronRight, ExternalLink, MapPin } from 'lucide-react';
import { addressLabel, NEW_ADDRESS } from '../data/address';
import type { UserClinicalStore } from '../data/types';
import { CopyDataButton } from './BackupPanel';

/** Na tela inicial do endereço antigo. Não aparece dentro das fichas, para não atrapalhar o atendimento. */
export function AddressNotice({ onOpen }: { onOpen: () => void }) {
  if (!NEW_ADDRESS) return null;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="mb-6 flex w-full items-center gap-3 rounded-2xl border border-cyan-600/50 bg-cyan-500/10 px-4 py-3 text-left text-sm text-slate-800 transition active:scale-[0.98] dark:border-cyan-400/50 dark:text-slate-100"
    >
      <MapPin className="h-5 w-5 shrink-0 text-cyan-700 dark:text-cyan-300" />
      <span className="min-w-0 flex-1">
        <span className="block font-bold">O Veterano Med mudou de endereço</span>
        <span className="block break-words text-[13px]">
          Agora é {addressLabel(NEW_ADDRESS)}. Veja como levar suas notas.
        </span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0" />
    </button>
  );
}

/** Passo a passo, no topo da página de atualizações do endereço antigo. */
export function AddressSteps({ store }: { store: UserClinicalStore }) {
  if (!NEW_ADDRESS) return null;
  const label = addressLabel(NEW_ADDRESS);
  const titleClass = 'font-bold text-slate-900 dark:text-white';
  return (
    <section aria-labelledby="address-title" className="rounded-2xl border border-cyan-600/50 bg-cyan-500/10 p-4">
      <h2 id="address-title" className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
        <MapPin className="h-5 w-5 shrink-0 text-cyan-700 dark:text-cyan-300" />
        Novo endereço: {label}
      </h2>
      <p className="mt-1">
        Este endereço continua funcionando. Notas e favoritos não passam sozinhos para o novo: siga a ordem abaixo.
      </p>
      <ol className="mt-3 list-decimal space-y-3 pl-5 marker:font-bold">
        <li>
          <p className={titleClass}>Abra o endereço novo</p>
          <p>Se você usa o app pelo ícone, adicione o novo à tela inicial e abra por ele.</p>
          <a
            href={NEW_ADDRESS}
            target="_blank"
            rel="noopener"
            className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-800 dark:border-slate-700 dark:text-slate-100"
          >
            <ExternalLink className="h-4 w-4" />
            Abrir {label}
          </a>
        </li>
        <li>
          <p className={`${titleClass} mb-2`}>Volte aqui e copie seus dados</p>
          <CopyDataButton store={store} />
        </li>
        <li>
          <p className={titleClass}>Cole no app novo</p>
          <p>Lá, abra Atualizações, desça até "Trazer dados", cole e toque no botão.</p>
        </li>
        <li>
          <p className={titleClass}>Confira antes de remover o ícone antigo</p>
          <p>
            Veja se suas notas apareceram no app novo. Se tiver um registro de PCR guardado, copie o resumo dele antes:
            ele não vai junto.
          </p>
        </li>
      </ol>
    </section>
  );
}
