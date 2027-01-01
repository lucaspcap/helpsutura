import { useRef, useState } from 'react';
import { ClipboardCopy, ClipboardPaste, Download, FolderOpen } from 'lucide-react';
import { createBackup, readBackup, type BackupData, type ImportSummary } from '../lib/backup';

export interface BackupPanelProps {
  backup: BackupData;
  /** Junta a cópia ao que já existe. Devolve null se o aparelho não deixou salvar. */
  onImport: (incoming: BackupData) => ImportSummary | null;
}

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const buttonClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition active:scale-95 disabled:opacity-50';
const primaryClass = `${buttonClass} bg-cyan-700 text-white dark:bg-cyan-400 dark:text-slate-950`;
const secondaryClass = `${buttonClass} border border-slate-300 text-slate-800 dark:border-slate-700 dark:text-slate-100`;
const statusClass = 'mt-2 font-semibold text-slate-900 empty:hidden dark:text-white';

function describeImport({ notes, favorites, joined, personalNotes }: ImportSummary): string {
  if (notes + favorites + joined + personalNotes === 0) return 'Tudo isso já estava neste app. Nada mudou.';
  const parts = [
    personalNotes > 0 && count(personalNotes, 'anotação', 'anotações'),
    notes > 0 && count(notes, 'nota de ficha', 'notas de fichas'),
    favorites > 0 && count(favorites, 'favorito', 'favoritos'),
    joined > 0 && count(joined, 'nota de ficha juntada à que já existia', 'notas de fichas juntadas às que já existiam'),
  ].filter(Boolean);
  return `Pronto. Trazido: ${parts.join(', ')}.`;
}

const isEmptyBackup = ({ store, personalNotes }: BackupData) =>
  Object.keys(store.notes).length + Object.keys(store.favorites).length + personalNotes.length === 0;

/** Botão "Copiar meus dados", usado aqui e no aviso de mudança de endereço. */
export function CopyDataButton({ backup }: { backup: BackupData }) {
  const [message, setMessage] = useState('');
  const [manual, setManual] = useState(false);
  const empty = isEmptyBackup(backup);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(createBackup(backup));
      setManual(false);
      setMessage('Copiado. Agora cole no outro app, em "Trazer dados".');
    } catch {
      setManual(true);
      setMessage('O aparelho não deixou copiar sozinho. Selecione todo o texto abaixo e copie.');
    }
  };

  return (
    <div>
      <button type="button" onClick={copy} disabled={empty} className={primaryClass}>
        <ClipboardCopy className="h-4 w-4" />
        Copiar meus dados
      </button>
      {empty && <p className="mt-2">Ainda não há notas nem favoritos neste app.</p>}
      <p role="status" className={statusClass}>{message}</p>
      {manual && (
        <textarea
          readOnly
          rows={3}
          aria-label="Seus dados para copiar"
          value={createBackup(backup)}
          onFocus={(e) => e.target.select()}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-2.5 text-base dark:border-slate-700 dark:bg-slate-950"
        />
      )}
    </div>
  );
}

export function BackupPanel({ backup, onImport }: BackupPanelProps) {
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const [fileMessage, setFileMessage] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const noteCount = Object.keys(backup.store.notes).length;
  const favoriteCount = Object.keys(backup.store.favorites).length;

  const saveFile = async () => {
    setFileMessage('');
    const name = `veterano-med-notas-${new Date().toLocaleDateString('sv-SE')}.txt`;
    const file = new File([createBackup(backup)], name, { type: 'text/plain' });
    // No celular, a folha de compartilhar é o caminho confiável para salvar em Arquivos
    if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
      } catch (error) {
        if ((error as Error).name !== 'AbortError') setFileMessage('Não foi possível salvar. Use "Copiar meus dados".');
      }
      return;
    }
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    setFileMessage('Arquivo salvo nos downloads deste aparelho.');
  };

  const bring = (content: string) => {
    const incoming = readBackup(content);
    if (!incoming) {
      setMessage('Não reconheci esses dados. Copie de novo no outro app, com "Copiar meus dados", e cole tudo.');
      return;
    }
    const summary = onImport(incoming);
    if (!summary) {
      setMessage('O aparelho não deixou salvar. Libere espaço ou saia do modo privado e tente de novo.');
      return;
    }
    setMessage(describeImport(summary));
    setText('');
  };

  const openFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      bring(await file.text());
    } catch {
      setMessage('Não foi possível abrir o arquivo.');
    }
  };

  return (
    <div className="mt-4 space-y-5 border-t border-slate-200 pt-4 dark:border-slate-800">
      <div>
        <h3 className="font-bold text-slate-900 dark:text-slate-100">Levar para outro endereço ou aparelho</h3>
        <p className="mb-3 mt-1">
          Neste app: {count(backup.personalNotes.length, 'anotação', 'anotações')},{' '}
          {count(noteCount, 'nota de ficha', 'notas de fichas')} e {count(favoriteCount, 'favorito', 'favoritos')}. A
          cópia não inclui o registro da PCR.
        </p>
        <div className="flex flex-wrap items-start gap-2">
          <CopyDataButton backup={backup} />
          <button type="button" onClick={saveFile} disabled={isEmptyBackup(backup)} className={secondaryClass}>
            <Download className="h-4 w-4" />
            Salvar em arquivo
          </button>
        </div>
        <p role="status" className={statusClass}>{fileMessage}</p>
      </div>

      <div>
        <h3 className="font-bold text-slate-900 dark:text-slate-100">Trazer dados</h3>
        <label htmlFor="backup-text" className="mb-2 mt-1 block">
          Cole aqui o que você copiou no outro app. Nada do que já está neste é apagado.
        </label>
        <textarea
          id="backup-text"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-base text-slate-900 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" onClick={() => bring(text)} disabled={!text.trim()} className={primaryClass}>
            <ClipboardPaste className="h-4 w-4" />
            Trazer dados
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className={secondaryClass}>
            <FolderOpen className="h-4 w-4" />
            Abrir arquivo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,text/plain"
            aria-label="Arquivo com seus dados"
            className="hidden"
            onChange={(e) => {
              void openFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </div>
        <p role="status" className={statusClass}>{message}</p>
      </div>
    </div>
  );
}
