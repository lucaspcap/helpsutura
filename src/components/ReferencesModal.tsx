import { useEffect } from 'react';
import { BookOpen, CheckCircle2, X } from 'lucide-react';

interface ReferencesModalProps {
  open: boolean;
  onClose: () => void;
}

const MASTER_REFERENCES = [
  {
    category: 'Fontes Brasileiras',
    items: [
      {
        title: 'Medicina de Emergência: Abordagem Prática — FMUSP / HC-FMUSP (13ª ed., Editora Manole, 2019)',
        detail:
          'Velasco IT, Brandão Neto RA, Souza HP, Marino LO, Marchini JFM, Alencar JCG. Caps. 2 (Via Aérea/SRI), 3 (PCR), 4 (Pós-parada), 10 (Choque/DVA), 11 (Sepse), 13 (Anafilaxia), 34 (IAMCSST), 89 (Hipercalemia) e 94 (Hiperglicemias), e anexo de drogas.',
      },
      {
        title: 'Sociedade Brasileira de Cardiologia — Atualização da Diretriz de Ressuscitação Cardiopulmonar (2019)',
        detail: 'Parada, anafilaxia e síndromes coronarianas, na Emergência e no app PCR.',
      },
      {
        title: 'Sociedade Brasileira de Cardiologia — V Diretriz de Infarto com Supradesnível do Segmento ST (2015)',
        detail: 'Tempos de reperfusão, nitrato e antiagregantes.',
      },
      {
        title: 'Instituto Latino Americano de Sepse (ILAS) — Protocolo de tratamento da sepse, adulto (julho de 2026)',
        detail: 'Antibiótico, volume, vasopressor, corticoide e enchimento capilar.',
      },
      {
        title: 'AMIB e SBPT — Orientações Práticas em Ventilação Mecânica (arquivo de 2026)',
        detail: 'Pré-oxigenação, via aérea difícil, via aérea falha e doses da intubação.',
      },
      {
        title: 'Sociedade Brasileira de Diabetes — Diretriz, edição 2026',
        detail: 'Cetoacidose diabética e síndrome hiperglicêmica hiperosmolar.',
      },
      {
        title: 'Sociedade Brasileira de Pediatria — Anafilaxia (2021) e Corticosteroides sistêmicos em doenças alérgicas (2025)',
        detail: 'Doses, volume, tempo de observação e papel do corticoide.',
      },
      {
        title: 'Ministério da Saúde — Guia de Vigilância em Saúde (6ª ed. revisada, 2024)',
        detail: 'Profilaxia do tétano (vol. 1) e da raiva (vol. 3).',
      },
      {
        title: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos (2011)',
        detail: 'Sutura, retirada de pontos, fechamento de feridas e drenagem de abscesso.',
      },
      {
        title: 'Revista do Colégio Brasileiro de Cirurgiões (2000 e 2016)',
        detail: 'Duas séries de casos de Brasília sobre fechamento imediato de mordeduras na face.',
      },
      {
        title: 'Bulas brasileiras: Xylestesin (lidocaína) e Neocaína (bupivacaína), Cristália',
        detail: 'Doses máximas em adultos.',
      },
      {
        title: 'ABCD Arquivos Brasileiros de Cirurgia Digestiva (Udelsmann et al., 2012)',
        detail: 'Emulsão lipídica na intoxicação por anestésico local.',
      },
      {
        title: 'Sociedade Brasileira de Queimaduras — Recomendações para o tratamento de queimaduras (2026)',
        detail: 'Primeiras 72 horas: resfriamento, hidratação, antibiótico e via aérea.',
      },
      {
        title: 'Sociedade Brasileira de Queimaduras e ESCS — Manual de Queimaduras para Estudantes (2021)',
        detail: 'Curativo conforme a profundidade e cuidados na queimadura química.',
      },
      {
        title: 'Ministério da Saúde e CFM — Cartilha para tratamento de emergência das queimaduras (2012)',
        detail: 'Classificação, hidratação e critérios de transferência.',
      },
      {
        title: 'Anvisa — Antimicrobianos na Prática Clínica: um guia para profissionais da atenção primária',
        detail: 'Doses de antibiótico no adulto e na criança, mordeduras, celulite e ajuste renal.',
      },
      {
        title: 'Ministério da Saúde — Relação Nacional de Medicamentos Essenciais, RENAME 2024 (2ª ed., 2025)',
        detail: 'Lista de medicações do SUS e apresentações. Bulas: Bulário Eletrônico da Anvisa.',
      },
      {
        title: 'Medicina, Ribeirão Preto (USP, 2011) e Vittalle (FURG, 2021)',
        detail: 'Fios, materiais e técnicas de sutura.',
      },
    ],
  },
  {
    category: 'Exames',
    items: [
      {
        title: 'American Board of Internal Medicine (ABIM) — Laboratory Test Reference Ranges (janeiro de 2026)',
        detail: 'Faixa de referência principal das fichas de exames.',
      },
      {
        title: 'Rosenfeld LG et al. — Valores de referência de hemograma da população adulta brasileira, Pesquisa Nacional de Saúde (Rev Bras Epidemiol, 2019)',
        detail: 'Faixa brasileira de hemoglobina, hematócrito, leucócitos e plaquetas.',
      },
      {
        title: 'Manual MSD, versão para profissionais & MedlinePlus Medical Tests',
        detail: 'Uso de cada exame e causas de alteração. Consultados em dezembro de 2026.',
      },
    ],
  },
  {
    category: 'Suturas & Procedimentos de Pronto-Socorro',
    items: [
      {
        title: 'UpToDate — tópicos de lacerações, feridas, mordeduras, abscessos e anestésicos',
        detail: 'Tópicos consultados em 28/12/2026. Cada ficha mostra o título e o ano da última atualização.',
      },
      {
        title: 'American Family Physician — Laceration Repair: A Practical Approach (2017)',
        detail: 'Prazos de retirada de pontos por região.',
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
        title: 'Sabiston Textbook of Surgery (22ª ed., Tyler, 2025) & Schwartz’s Principles of Surgery (11ª ed., 2019)',
        detail: 'Sabiston, leitura de apoio: caps. 20 (anestesia), 23 (cicatrização), 35 (infecções de partes moles), 36 (trauma) e 37 (parede abdominal).',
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
        detail: 'Reconhecimento precoce e tratamento da toxicidade sistêmica.',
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
        className="flex max-h-[90dvh] w-full max-w-2xl lg:max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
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
              <p className="text-xs text-slate-500 dark:text-slate-400">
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
                  <li key={item.title} className="text-[13px] leading-relaxed">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{item.detail}</p>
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
