import { getControversy } from '../data/controversies';

/** Nota do asterisco: o que o app adota e o que as outras fontes dizem. Sem dúvida aberta, não mostra nada. */
export function ControversyBox({ ids }: { ids: string[] }) {
  const items = ids.map(getControversy).filter((item) => item !== undefined);
  if (!items.length) return null;

  return (
    <section
      aria-label="Pontos em discussão"
      className="rounded-xl border border-violet-500/40 bg-violet-500/10 p-3 text-[13px] leading-relaxed text-slate-800 dark:text-slate-200"
    >
      <h3 className="font-bold text-violet-800 dark:text-violet-300">* Ponto em discussão</h3>
      {items.map((item) => (
        <div key={item.topic} className="mt-1.5">
          <p className="font-bold text-slate-900 dark:text-white">{item.topic}</p>
          <p>
            <strong>Neste app:</strong> {item.inApp}
          </p>
          <p>
            <strong>Controvérsia:</strong> {item.debate}
          </p>
        </div>
      ))}
    </section>
  );
}
