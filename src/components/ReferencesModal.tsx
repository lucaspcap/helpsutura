import { useEffect } from 'react';
import { BookOpen, CheckCircle2, X } from 'lucide-react';

interface ReferencesModalProps {
  open: boolean;
  onClose: () => void;
}

const MASTER_REFERENCES = [
  {
    category: 'Suturas & Procedimentos de Pronto-Socorro',
    items: [
      {
        title: 'UpToDate — Skin laceration repair with sutures / Minor wound evaluation & closure',
        detail: 'Calibres por região anatômica, tempo de retirada de pontos, janela de fechamento e reparo oral/couro cabeludo (2024).',
      },
      {
        title: "Tintinalli's Emergency Medicine: A Comprehensive Study Guide (9ª ed., 2020)",
        detail: 'Caps. 40–45: preparo de feridas, lacerações de face, boca, mão, membros inferiores e pé.',
      },
      {
        title: "Roberts and Hedges' Clinical Procedures in Emergency Medicine (7ª ed., 2019)",
        detail: 'Técnicas de sutura, exploração de gálea, pele pré-tibial e drenagem de abscessos.',
      },
      {
        title: 'ATLS — Advanced Trauma Life Support (10ª ed., American College of Surgeons)',
        detail: 'Critérios de trauma cervical penetrante (violação do platisma e sinais duros).',
      },
    ],
  },
  {
    category: 'Fios Cirúrgicos & Cirurgia Geral',
    items: [
      {
        title: 'Sabiston Textbook of Surgery (21ª ed., 2021) & Schwartz’s Principles of Surgery (11ª ed., 2019)',
        detail: 'Princípios de cicatrização, seleção de fios por plano cirúrgico e reatividade tecidual.',
      },
      {
        title: 'Ethicon Wound Closure Manual',
        detail: 'Curvas de retenção de força tênsil e tempos de absorção total (Nylon, Prolene, Vicryl, Monocryl, PDS, Seda).',
      },
      {
        title: 'EHS Guidelines on Closure of Abdominal Wall Incisions (Deerenberg et al., BJS, 2022)',
        detail: 'Recomendação de monofilamentar de absorção lenta (PDS) e técnica small-bites para aponeurose.',
      },
    ],
  },
  {
    category: 'Infecções de Pele, Abscessos & Mordeduras',
    items: [
      {
        title: 'IDSA Practice Guidelines — Diagnosis and Management of Skin and Soft Tissue Infections',
        detail: 'Conduta em abscessos cutâneos (I&D, critérios de ATB anti-MRSA) e mordeduras animais/humanas.',
      },
      {
        title: 'Talan et al. — New England Journal of Medicine (NEJM, 2016)',
        detail: 'Evidência de antibioticoterapia adjuvante (SMX-TMP) após drenagem de abscessos cutâneos > 2 cm.',
      },
    ],
  },
  {
    category: 'Anestésicos Locais & Profilaxia Antitetânica',
    items: [
      {
        title: 'ASRA Practice Advisory on Local Anesthetic Systemic Toxicity (LAST, 2020)',
        detail: 'Doses máximas (mg/kg), tetos absolutos de segurança e sinais precoces de toxicidade sistêmica.',
      },
      {
        title: 'Ministério da Saúde (Brasil) — Guia de Vigilância em Saúde (6ª ed., 2023/2024) & PNI',
        detail: 'Protocolo oficial brasileiro de profilaxia do tétano acidental (dT, SAT 5.000 UI e IGHAT 250 UI) e profilaxia da raiva.',
      },
    ],
  },
];

export function ReferencesModal({ open, onClose }: ReferencesModalProps) {
  useEffect(() => {
    if (!open) return;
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="refs-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
              <BookOpen className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2
                id="refs-modal-title"
                className="text-base font-bold text-slate-900 dark:text-slate-50"
              >
                Referências Médicas do Veterano Med
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Cada card do app também exibe sua fonte específica logo abaixo da conduta.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar referências"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto p-4 pb-6">
          {MASTER_REFERENCES.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {group.category}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.title} className="text-xs leading-relaxed">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
