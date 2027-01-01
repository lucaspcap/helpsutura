import type { ClinicalReference } from './types';

export type PcrRhythm = 'fv' | 'tvsp' | 'aesp' | 'assistolia';

export interface ReversibleCause {
  id: string;
  group: '5H' | '5T';
  name: string;
  clue: string;
  action: string;
}

export const REVERSIBLE_CAUSES: ReversibleCause[] = [
  {
    id: 'hipovolemia',
    group: '5H',
    name: 'Hipovolemia',
    clue: 'Sangramento, trauma, desidratação grave, AESP com QRS estreito e taquicardia prévia.',
    action: 'Expansão rápida com cristaloide aquecido / hemotransfusão maciça (1:1:1 se trauma hemorrágico) + controle de sangramento.',
  },
  {
    id: 'hipoxia',
    group: '5H',
    name: 'Hipóxia',
    clue: 'Obstrução de via aérea, insuficiência respiratória, broncoespasmo, afogamento.',
    action: 'Assegurar via aérea pérvia, O₂ 100%, checar posição do tubo (DOPE: Deslocamento, Obstrução, Pneumotórax, Equipamento).',
  },
  {
    id: 'hidrogenio',
    group: '5H',
    name: 'H⁺ (Acidose Metabólica Grave)',
    clue: 'CAD, sepse avançada, insuficiência renal, intoxicação por metanol/salicilato.',
    action: 'Ventilação adequada + considerar Bicarbonato de Sódio 8,4% 1 mEq/kg EV se acidose grave prévia conhecida (não usar rotineiramente).',
  },
  {
    id: 'potassio',
    group: '5H',
    name: 'Hipo / Hipercalemia',
    clue: 'DRC dialítica, rabdomiólise, ECG com T apiculada/QRS largo (HiperK) ou onda U/QT longo (HipoK).',
    action: 'HiperK: Gluconato de Cálcio 10% 10–30 mL EV + Bicarbonato 50 mEq EV + Polarizante. HipoK: KCl EV em infusão rápida controlada + Sulfato de Magnésio 2 g EV.',
  },
  {
    id: 'hipotermia',
    group: '5H',
    name: 'Hipotermia (< 30–32 °C)',
    clue: 'Exposição ambiental, afogamento em água fria, idoso encontrado caído.',
    action: 'Reaquecimento ativo interno/externo (SF aquecido 40 °C, manta térmica). Evitar excesso de drogas se T < 30 °C; "ninguém está morto até estar aquecido e morto".',
  },
  {
    id: 'tensao',
    group: '5T',
    name: 'Tensão (Pneumotórax Hipertensivo)',
    clue: 'Turgência jugular, desvio de traqueia, murmúrio vesicular abolido unilateral, trauma torácico ou pós-acesso central.',
    action: 'Toracocentese de alívio IMEDIATA (4º–5º EIC linha axilar anterior/média em adultos — ATLS 10ª ed. — ou 2º EIC LHC) seguida de drenagem torácica.',
  },
  {
    id: 'tamponamento',
    group: '5T',
    name: 'Tamponamento Cardíaco',
    clue: 'Tríade de Beck (hipotensão, turgência jugular, bulhas abafadas), trauma penetrante torácico, derrame pericárdico ao POCUS.',
    action: 'Pericardiocentese de alívio (preferencialmente guiada por USG) ou toracotomia de reanimação se trauma penetrante.',
  },
  {
    id: 'toxinas',
    group: '5T',
    name: 'Toxinas (Intoxicações)',
    clue: 'Opioides, betabloqueadores, bloqueadores de canal de cálcio, antidepressivos tricíclicos, anestésicos locais (LAST).',
    action: 'Antídotos: Naloxona (opioides), Bicarbonato 1–2 mEq/kg (tricíclicos/QRS > 100 ms), Glucagon/Insulina alta dose (BB/BCC), Emulsão Lipídica 20% (LAST).',
  },
  {
    id: 'tep',
    group: '5T',
    name: 'Trombose Pulmonar (TEP Maciço)',
    clue: 'Imobilização, neoplasia, cirurgia recente, TVP, VD dilatado ao POCUS.',
    action: 'Considerar trombólise sistêmica na PCR (Alteplase 50 mg EV bolus, repetir em 15 min se necessário) — manter RCP por pelo menos 60–90 min após trombolítico!',
  },
  {
    id: 'iam',
    group: '5T',
    name: 'Trombose Coronariana (IAM)',
    clue: 'Dor torácica prévia, fatores de risco CV, FV/TV recorrente, supra de ST no ECG pós-RCE.',
    action: 'RCP de alta qualidade; após RCE, ECG 12 derivações imediato e hemodinâmica (angioplastia de urgência) se IAMCSST ou choque cardiogênico.',
  },
];

export const POST_ROSC_CHECKLIST = [
  {
    id: 'airway',
    title: 'Via Aérea & Ventilação',
    detail: 'Manter SatO₂ entre 92% e 98% (evitar hiperóxia!). Titular ventilação para PaCO₂ 35–45 mmHg (ETCO₂ 35–40 mmHg).',
  },
  {
    id: 'hemo',
    title: 'Hemodinâmica',
    detail: 'Alvo PAS ≥ 90 mmHg e PAM ≥ 65 mmHg. Iniciar Noradrenalina se hipotensão persistente após volume.',
  },
  {
    id: 'ecg',
    title: 'ECG 12 Derivações Imediato',
    detail: 'Realizar ECG logo após RCE. Se IAM com supra de ST (ou alta suspeita de oclusão coronariana), acionar Hemodinâmica imediatamente.',
  },
  {
    id: 'temp',
    title: 'Controle Direcionado de Temperatura (CDT)',
    detail: 'Se paciente comatoso (não obedece comandos): prevenir febre rigorosamente (manter temperatura < 37,5 °C por ≥ 72h; ou alvo 32–36 °C conforme protocolo institucional — AHA 2023/2024).',
  },
  {
    id: 'metab',
    title: 'Glicemia, Eletrólitos & Etiologia',
    detail: 'Manter glicemia 140–180 mg/dL (evitar hipoglicemia!), corrigir K⁺/Mg²⁺, solicitar gasometria, lactato, troponina e TC de crânio se suspeita neurológica.',
  },
];

export const PCR_REFERENCES: ClinicalReference[] = [
  {
    source: 'Medicina de Emergência: Abordagem Prática — FMUSP / HC-FMUSP (13ª ed., Manole)',
    detail: 'Cap. 3: Atendimento à parada cardiorrespiratória (p. 27–53) e Cap. 4: Cuidados pós-parada cardiorrespiratória (p. 54–63).',
    year: '2019',
  },
  {
    source: 'AHA Guidelines for CPR and Emergency Cardiovascular Care (Circulation)',
    detail: 'Algoritmo ACLS adulto, RCP de alta qualidade (100–120/min, 5–6 cm), adrenalina precoce em AESP/Assistolia e atualização 2023/2024 de cuidados pós-PCR (SatO₂ 92–98%, prevenção de febre < 37,5 °C).',
    year: '2020 / 2024',
  },
  {
    source: 'Sociedade Brasileira de Cardiologia (SBC) — Diretriz de RCP e Emergências Cardiovasculares',
    detail: 'Padronização brasileira de atendimento à PCR, doses de antiarrítmicos e 5Hs/5Ts.',
    year: '2019 / rev.',
  },
];
