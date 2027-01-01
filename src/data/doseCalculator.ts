import type { ControversyKey } from './controversies';
import type { ClinicalReference } from './types';

const BOOK = 'Medicina de Emergência: Abordagem Prática (FMUSP, 13ª ed., Manole)';
const INCOR: ClinicalReference = {
  source: 'InCor, HC-FMUSP: Manual para prescrição, preparo e administração de medicamentos',
  detail: 'Versão 3.0, p. 22–25.',
  year: '2021',
};
const MS_SEDATION: ClinicalReference = {
  source: 'Ministério da Saúde: Diretrizes Brasileiras, paciente com COVID-19, cap. 3 (dor e sedação)',
  detail: 'Apêndice I: diluições e doses em ventilação mecânica, p. 18 e 22.',
  year: '2022',
};
const SBP_FEVER: ClinicalReference = {
  source: 'Sociedade Brasileira de Pediatria: Manejo da Febre Aguda',
  detail: 'Doses de antitérmicos, p. 10.',
  year: '2021',
};
const ANVISA: ClinicalReference = {
  source: 'Anvisa: Antimicrobianos na Prática Clínica, guia para a atenção primária',
  detail: 'Doses para crianças.',
};
const leaflet = (detail: string, year?: string): ClinicalReference => ({ source: 'Bula', detail, year });

/* ---------- Criança ---------- */

export interface PediatricPresentation {
  label: string;
  mgPerMl: number;
  /** Só para frascos em gotas, conforme a bula de cada produto */
  dropsPerMl?: number;
}

export interface PediatricDose {
  id: string;
  name: string;
  /** Como a dose está escrita na fonte */
  doseLabel: string;
  /** mg/kg por tomada, mínimo e máximo; iguais quando a dose é única */
  mgPerKg?: [number, number];
  /** Dose fixa por faixa de peso: a partir de `fromKg` */
  bands?: { fromKg: number; mg: number; label: string }[];
  /** Máximo por tomada, em mg */
  maxMg: number;
  /** Quando o máximo muda com a idade: a tela pede a idade */
  maxByAge?: { label: string; maxMg: number }[];
  minKg: number;
  interval: string;
  /** Quem não pode usar: aparece junto do resultado */
  limit: string;
  notes: string[];
  presentations: PediatricPresentation[];
  controversy?: ControversyKey;
  references: ClinicalReference[];
}

/** A partir daqui, a bula manda usar a dose de adulto */
export const PEDIATRIC_MAX_KG = 50;

export const PEDIATRIC_DOSES: PediatricDose[] = [
  {
    id: 'amoxicilina',
    name: 'Amoxicilina',
    doseLabel: '50 mg/kg/dia, dividida de 8/8h',
    mgPerKg: [50 / 3, 50 / 3],
    maxMg: 500,
    minKg: 3,
    interval: 'De 8/8h',
    limit: 'Não usar em alergia a penicilina.',
    notes: ['Não calcula a dose alta, usada em otite e pneumonia.'],
    presentations: [{ label: 'Suspensão 250 mg/5 mL', mgPerMl: 50 }],
    references: [ANVISA],
  },
  {
    id: 'amoxicilina-clavulanato-8h',
    name: 'Amoxicilina + clavulanato 8/8h',
    doseLabel: '50 mg/kg/dia de amoxicilina, dividida de 8/8h',
    mgPerKg: [50 / 3, 50 / 3],
    maxMg: 500,
    minKg: 3,
    interval: 'De 8/8h',
    limit: 'Não usar em alergia a penicilina nem se já causou icterícia ou lesão hepática.',
    notes: ['Os mg são de amoxicilina.'],
    presentations: [{ label: 'Suspensão 250 + 62,5 mg/5 mL', mgPerMl: 50 }],
    references: [ANVISA],
  },
  {
    id: 'amoxicilina-clavulanato-12h',
    name: 'Amoxicilina + clavulanato 12/12h',
    doseLabel: '45 mg/kg/dia de amoxicilina, dividida de 12/12h',
    mgPerKg: [22.5, 22.5],
    maxMg: 800,
    minKg: 3,
    interval: 'De 12/12h',
    limit: 'Só a partir de 2 meses. Não usar em alergia a penicilina nem se já causou icterícia ou lesão hepática.',
    notes: ['Os mg são de amoxicilina.', 'A bula aceita de 25 a 45 mg/kg/dia em infecção leve a moderada e de 45 a 70 em infecção grave.'],
    presentations: [{ label: 'Suspensão 400 + 57 mg/5 mL', mgPerMl: 80 }],
    references: [leaflet('Emyclam 400 + 57 mg/5 mL, bula profissional, p. 14.', '2020')],
  },
  {
    id: 'azitromicina',
    name: 'Azitromicina',
    doseLabel: '10 mg/kg/dia, 1 vez ao dia, por 3 dias',
    mgPerKg: [10, 10],
    maxMg: 500,
    minKg: 3,
    interval: '1 vez ao dia, por 3 dias',
    limit: 'Cuidado com QT longo e com outros remédios que prolongam o QT.',
    notes: ['Máximo do tratamento: 30 mg/kg, até 1.500 mg.'],
    presentations: [{ label: 'Suspensão 200 mg/5 mL', mgPerMl: 40 }],
    references: [leaflet('Azitromicina suspensão oral, Eurofarma.')],
  },
  {
    id: 'cefalexina',
    name: 'Cefalexina',
    doseLabel: '25 a 50 mg/kg/dia, dividida de 6/6h',
    mgPerKg: [6.25, 12.5],
    maxMg: 500,
    minKg: 3,
    interval: 'De 6/6h',
    limit: 'Cuidado se houve alergia imediata a penicilina.',
    notes: ['Não usar sozinha em mordedura.'],
    presentations: [{ label: 'Suspensão 250 mg/5 mL', mgPerMl: 50 }],
    references: [ANVISA, leaflet('Cefalexina suspensão oral.')],
  },
  {
    id: 'ceftriaxona',
    name: 'Ceftriaxona EV',
    doseLabel: '50 mg/kg, 1 vez ao dia',
    mgPerKg: [50, 50],
    maxMg: 2000,
    minKg: 3,
    interval: '1 vez ao dia, em pelo menos 30 minutos',
    limit: 'Não usar até 28 dias de vida se houver cálcio EV, nem em recém-nascido com icterícia ou prematuro.',
    notes: ['A bula aceita 20 a 80 mg/kg por dia.', 'Não diluir em Ringer nem em outro soro com cálcio.', 'O preparo com lidocaína é só para uso IM: nunca fazer na veia.'],
    presentations: [{ label: '1 g em 10 mL de água (95 mg/mL)', mgPerMl: 1000 / 10.5 }],
    references: [leaflet('Ceftriona (Fresenius Kabi), bula profissional, p. 11–12.')],
  },
  {
    id: 'ceftriaxona-meningite',
    name: 'Ceftriaxona EV na meningite',
    doseLabel: '100 mg/kg, 1 vez ao dia',
    mgPerKg: [100, 100],
    maxMg: 4000,
    minKg: 3,
    interval: '1 vez ao dia, em pelo menos 30 minutos',
    limit: 'Não usar até 28 dias de vida se houver cálcio EV, nem em recém-nascido com icterícia ou prematuro.',
    notes: ['Dose inicial. Reavaliar quando sair a cultura.', 'Não diluir em Ringer nem em outro soro com cálcio.', 'O preparo com lidocaína é só para uso IM: nunca fazer na veia.'],
    presentations: [{ label: '1 g em 10 mL de água (95 mg/mL)', mgPerMl: 1000 / 10.5 }],
    references: [leaflet('Ceftriona (Fresenius Kabi), bula profissional, p. 12.')],
  },
  {
    id: 'dipirona',
    name: 'Dipirona',
    doseLabel: '10 mg/kg por dose',
    mgPerKg: [10, 10],
    maxMg: 500,
    minKg: 5,
    interval: 'De 6/6h, se dor ou febre',
    limit: 'Não usar abaixo de 3 meses ou de 5 kg.',
    notes: ['Não usar a regra de 1 gota por kg: dá 25 mg/kg, acima do indicado pela SBP.'],
    presentations: [
      { label: 'Gotas 500 mg/mL (20 gotas = 1 mL)', mgPerMl: 500, dropsPerMl: 20 },
      { label: 'Solução oral 50 mg/mL', mgPerMl: 50 },
    ],
    references: [SBP_FEVER, leaflet('Novalgina: 1 mL = 20 gotas.')],
  },
  {
    id: 'ibuprofeno',
    name: 'Ibuprofeno',
    doseLabel: '5 a 10 mg/kg por dose',
    mgPerKg: [5, 10],
    maxMg: 200,
    minKg: 5,
    interval: 'De 6/6h a 8/8h, no máximo 800 mg por dia',
    limit: 'Só a partir de 6 meses. Não usar com suspeita de dengue, desidratação ou doença renal.',
    notes: ['Conferir o frasco: a gota de 100 mg/mL tem o dobro da dose da de 50 mg/mL.'],
    presentations: [
      { label: 'Gotas 50 mg/mL (10 gotas = 1 mL)', mgPerMl: 50, dropsPerMl: 10 },
      { label: 'Gotas 100 mg/mL (10 gotas = 1 mL)', mgPerMl: 100, dropsPerMl: 10 },
    ],
    references: [leaflet('Alivium gotas: 1 gota = 10 mg no frasco de 100 mg/mL.', '2025'), SBP_FEVER],
  },
  {
    id: 'ondansetrona',
    name: 'Ondansetrona VO',
    doseLabel: 'Dose única por faixa de peso, na gastroenterite',
    bands: [
      { fromKg: 8, mg: 2, label: 'meio comprimido de 4 mg' },
      { fromKg: 15, mg: 4, label: '1 comprimido de 4 mg' },
      { fromKg: 30, mg: 8, label: '2 comprimidos de 4 mg' },
    ],
    maxMg: 8,
    minKg: 8,
    interval: 'Dose única',
    limit: 'Só a partir de 6 meses. Não usar em QT longo congênito.',
    notes: ['Não calcula a dose EV.'],
    presentations: [{ label: 'Comprimido 4 mg', mgPerMl: 0 }],
    references: [{ source: 'Secretaria da Saúde de SP: Farmácia Dose Certa, ondansetrona', detail: 'Vômitos por gastroenterite, p. 1.', year: '2025' }],
  },
  {
    id: 'paracetamol',
    name: 'Paracetamol',
    doseLabel: '10 a 15 mg/kg por dose',
    mgPerKg: [10, 15],
    // 35 gotas, o máximo da bula até 12 anos
    maxMg: (35 * 200) / 15,
    minKg: 3,
    interval: 'A cada 4–6 horas, no máximo 5 doses por dia',
    limit: 'Não passar de 75 mg/kg por dia. Não somar com outro produto que tenha paracetamol.',
    notes: ['A bula aceita de 14 a 16 gotas por mL; o cálculo usa 15.'],
    presentations: [{ label: 'Gotas 200 mg/mL (15 gotas = 1 mL)', mgPerMl: 200, dropsPerMl: 15 }],
    references: [leaflet('Paracetamol gotas, Cimed: 1 gota = 13,3 mg, máximo de 35 gotas por dose.', '2020'), SBP_FEVER],
  },
  {
    id: 'prednisolona',
    name: 'Prednisolona na crise de asma',
    doseLabel: '1 a 2 mg/kg/dia, 1 vez ao dia, por 3 a 5 dias',
    mgPerKg: [1, 2],
    maxMg: 40,
    maxByAge: [
      { label: 'Menos de 2 anos', maxMg: 20 },
      { label: '2 a 5 anos', maxMg: 30 },
      { label: '6 anos ou mais', maxMg: 40 },
    ],
    minKg: 3,
    interval: '1 vez ao dia, por 3 a 5 dias',
    limit: 'Para crise moderada ou grave.',
    notes: ['Adolescente: 5 a 7 dias. O PCDT do Ministério da Saúde (2026) aceita 40–50 mg por dia na crise grave.'],
    presentations: [
      { label: 'Solução oral 3 mg/mL', mgPerMl: 3 },
      { label: 'Solução oral 1 mg/mL', mgPerMl: 1 },
    ],
    references: [
      { source: 'ASBAI e SBP: Guia Prático, exacerbação de asma na criança e no adolescente', detail: 'Dose, duração e máximo por idade, p. 330, 332–333 e 339.', year: '2021' },
      { source: 'Ministério da Saúde: PCDT resumido da Asma', detail: 'Portaria Conjunta nº 43, p. 5.', year: '2026' },
    ],
  },
];

/* ---------- Bomba de infusão, adulto ---------- */

export type PumpUnit = 'mcg/kg/min' | 'mcg/min' | 'U/min' | 'mcg/kg/h' | 'mg/kg/h';

export interface PumpDilution {
  label: string;
  /** Por mL, na mesma unidade de massa da dose (mcg, U ou mg) */
  perMl: number;
  concentration: string;
}

export interface PumpDrug {
  id: string;
  name: string;
  unit: PumpUnit;
  min: number;
  max: number;
  /** Acima disto o resultado vem com aviso */
  usualMax?: { value: number; warning: string };
  dilutions: PumpDilution[];
  notes: string[];
  controversy?: ControversyKey;
  references: ClinicalReference[];
}

export const PUMP_DRUGS: PumpDrug[] = [
  {
    id: 'adrenalina',
    name: 'Adrenalina *',
    unit: 'mcg/min',
    min: 1,
    max: 20,
    dilutions: [
      { label: '6 ampolas de 1 mg + 94 mL de SF 0,9%', perMl: 60, concentration: '60 mcg/mL' },
      { label: '4 ampolas de 1 mg + 246 mL de SF 0,9% ou SG 5%', perMl: 16, concentration: '16 mcg/mL' },
    ],
    notes: ['Segunda ou terceira linha no choque. Evitar no choque cardiogênico.', 'Anafilaxia sem resposta à IM: 5 a 15 mcg/min.', 'Bradicardia: 2 a 10 mcg/min.'],
    controversy: 'dose-adrenalina',
    references: [{ source: BOOK, detail: 'Dose e diluição de 60 mcg/mL, p. 130 e 1255.', year: '2019' }, INCOR],
  },
  {
    id: 'dobutamina',
    name: 'Dobutamina',
    unit: 'mcg/kg/min',
    min: 2,
    max: 20,
    dilutions: [
      { label: '1 ampola de 250 mg + 230 mL de SG 5%', perMl: 1000, concentration: '1 mg/mL' },
      { label: '4 ampolas de 250 mg + 170 mL de SF 0,9%', perMl: 4000, concentration: '4 mg/mL' },
    ],
    notes: ['Pode causar hipotensão e arritmia.'],
    references: [{ source: BOOK, detail: 'Dose e diluições, p. 130 e 1256.', year: '2019' }, INCOR],
  },
  {
    id: 'fentanil',
    name: 'Fentanil',
    unit: 'mcg/kg/h',
    min: 0.7,
    max: 7,
    usualMax: { value: 2, warning: 'Acima da faixa de 0,7 a 2 mcg/kg/h. Rever a dose e a analgesia associada.' },
    dilutions: [{ label: '2 frascos de 500 mcg (20 mL) + 80 mL de SF 0,9%', perMl: 10, concentration: '10 mcg/mL' }],
    notes: ['Para paciente em ventilação mecânica.', 'Clearance de 10–50: 75% da dose. Abaixo de 10: metade.'],
    references: [MS_SEDATION, { source: 'HC-UFU/Ebserh: Protocolo de Analgesia e Sedação', detail: 'Opioides, quadro 9.', year: '2026' }, INCOR],
  },
  {
    id: 'midazolam',
    name: 'Midazolam',
    unit: 'mg/kg/h',
    min: 0.02,
    max: 0.2,
    usualMax: { value: 0.1, warning: 'Acima da manutenção usual, de 0,02 a 0,1 mg/kg/h.' },
    dilutions: [{ label: '2 ampolas de 50 mg (20 mL) + 80 mL de SF 0,9% ou SG 5%', perMl: 1, concentration: '1 mg/mL' }],
    notes: ['Para paciente em ventilação mecânica.', 'Acumula em obesos e na doença renal ou hepática.', 'No estado de mal epiléptico a dose é outra: ver a ficha em Emergência.'],
    references: [MS_SEDATION, INCOR],
  },
  {
    id: 'nitroglicerina',
    name: 'Nitroglicerina',
    unit: 'mcg/min',
    min: 5,
    max: 200,
    usualMax: { value: 100, warning: 'Na emergência hipertensiva, a faixa vai até 100 mcg/min. Até 200, só no edema agudo de pulmão.' },
    dilutions: [{ label: '50 mg (10 mL) + 240 mL de SG 5% ou SF 0,9%', perMl: 200, concentration: '200 mcg/mL' }],
    notes: ['Não usar na hipotensão, no infarto de ventrículo direito ou com sildenafila ou tadalafila nas últimas 48 horas.'],
    references: [{ source: BOOK, detail: 'Dose e diluição, p. 409 e 421.', year: '2019' }, { source: 'SBC: Diretriz Brasileira de Hipertensão Arterial', detail: 'Emergências hipertensivas, cap. 11.', year: '2025' }],
  },
  {
    id: 'nitroprussiato',
    name: 'Nitroprussiato',
    unit: 'mcg/kg/min',
    min: 0.25,
    max: 10,
    usualMax: { value: 5, warning: 'No edema agudo de pulmão, o máximo é 5 mcg/kg/min. Dose alta ou prolongada aumenta o risco de intoxicação por cianeto.' },
    dilutions: [{ label: '50 mg (2 mL) + 248 mL de SG 5%, protegido da luz', perMl: 200, concentration: '200 mcg/mL' }],
    notes: ['Não usar em infarto.', 'Na dissecção de aorta, só depois do betabloqueador.'],
    references: [{ source: BOOK, detail: 'Dose e diluição, p. 421.', year: '2019' }, { source: 'SBC: Diretriz Brasileira de Hipertensão Arterial', detail: 'Emergências hipertensivas, cap. 10.', year: '2025' }],
  },
  {
    id: 'noradrenalina',
    name: 'Noradrenalina',
    unit: 'mcg/kg/min',
    min: 0.05,
    max: 2,
    dilutions: [{ label: '4 ampolas de 4 mL + 234 mL de SG 5%', perMl: 64, concentration: '64 mcg/mL' }],
    notes: ['Ampola de 4 mL = 4 mg de noradrenalina base, ou 8 mg se o rótulo trouxer o hemitartarato.', 'Preferir SG 5%: o SF 0,9% não consta na bula e pode reduzir o efeito.'],
    references: [{ source: BOOK, detail: 'Dose e diluição, p. 130 e 1255.', year: '2019' }, { source: 'InCor, HC-FMUSP: Nota Técnica de Farmácia nº 231', detail: 'Norepinefrina: sal, base e diluente.', year: '2023' }],
  },
  {
    id: 'vasopressina',
    name: 'Vasopressina',
    unit: 'U/min',
    min: 0.01,
    max: 0.04,
    dilutions: [{ label: '1 ampola de 20 U + 100 mL de SF 0,9%', perMl: 0.2, concentration: '0,2 U/mL' }],
    notes: ['A dose não depende do peso. Nunca passar de 0,04 U/min.', 'Associar à noradrenalina. Só com débito cardíaco normal ou alto.'],
    references: [{ source: BOOK, detail: 'Dose e diluição, p. 130 e 1255.', year: '2019' }, INCOR],
  },
];

export const pumpNeedsWeight = (drug: PumpDrug) => drug.unit.includes('/kg/');
export const PUMP_WEIGHT = { min: 30, max: 250 };

/* ---------- Contas ---------- */

// Folga para erro de ponto flutuante (0,1 + 0,2)
const EPS = 1e-6;
const floorAt = (value: number, decimals: number) => Math.floor(value * 10 ** decimals + EPS) / 10 ** decimals;
const ceilAt = (value: number, decimals: number) => Math.ceil(value * 10 ** decimals - EPS) / 10 ** decimals;

/** Arredonda para dentro da faixa: o valor mostrado nunca passa da dose máxima. */
function measurable(low: number, high: number, decimals: number): [number, number] {
  const top = floorAt(high, decimals);
  return [Math.min(ceilAt(low, decimals), top), top];
}

export interface PediatricResult {
  mg: [number, number];
  ml: [number, number] | null;
  drops: [number, number] | null;
  /** Texto da faixa fixa (comprimidos) */
  band: string | null;
  capped: boolean;
}

export function calculatePediatric(dose: PediatricDose, presentation: PediatricPresentation, kg: number, maxMg = dose.maxMg): PediatricResult | null {
  if (kg < dose.minKg || kg > PEDIATRIC_MAX_KG) return null;
  if (dose.bands) {
    const band = dose.bands.filter((item) => kg >= item.fromKg).at(-1);
    return band ? { mg: [band.mg, band.mg], ml: null, drops: null, band: band.label, capped: false } : null;
  }
  const [low, high] = dose.mgPerKg!.map((value) => Math.min(value * kg, maxMg));
  const maxMl = high / presentation.mgPerMl;
  return {
    mg: measurable(low, high, high < 20 ? 1 : 0),
    ml: measurable(low / presentation.mgPerMl, maxMl, maxMl < 2 ? 2 : 1),
    drops: presentation.dropsPerMl
      ? measurable((low / presentation.mgPerMl) * presentation.dropsPerMl, maxMl * presentation.dropsPerMl, 0)
      : null,
    band: null,
    capped: dose.mgPerKg![1] * kg > maxMg + EPS,
  };
}

/** mL/h na bomba */
export function calculatePump(drug: PumpDrug, dilution: PumpDilution, dose: number, kg: number): number {
  const perHour = dose * (drug.unit.endsWith('/min') ? 60 : 1) * (pumpNeedsWeight(drug) ? kg : 1);
  return Math.round((perHour / dilution.perMl) * 10 + EPS) / 10;
}
