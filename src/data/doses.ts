import type { ControversyKey } from './controversies';

/** Doses aprovadas pelo Dr. Lucas em 30/12/2026. As chaves são os nomes em SUS_MEDICATIONS. */
export interface DoseCard {
  use: string;
  adult: string[];
  child: string[];
  care: string[];
  renal?: string;
  sources: string;
  /** Ponto em discussão marcado com asterisco */
  controversy?: ControversyKey;
}
const ANVISA = 'Guia de antimicrobianos da Anvisa (atenção primária)';
export const DOSES: Record<string, DoseCard> = {
  dipirona: {
    use: 'Dor · via oral',
    adult: ['500 mg a 1 g, até 4 vezes ao dia', 'Máximo: 4 g/dia'],
    child: ['10 mg/kg por dose, de 6/6h', 'Gotas: 500 mg = 1 mL'],
    care: ['Não usar abaixo de 3 meses ou de 5 kg.', 'Comprimido: só acima de 15 anos.', 'Evitar dose alta em insuficiência renal ou hepática.'],
    sources: 'Bulas (Medley, Anador); MS, manual de dengue (2024)',
  },
  paracetamol: {
    use: 'Dor · via oral',
    adult: ['500 mg a 1 g, de 6/6h', 'Máximo: 4 g/dia'],
    child: ['10 a 15 mg/kg por dose, a cada 4–6h', 'Máximo: 5 doses/dia e 75 mg/kg/dia, sem passar de 4 g', 'Gotas: 200 mg = 1 mL'],
    care: ['Evitar em doença hepática grave e com álcool.', 'Não somar com outro produto que tenha paracetamol.'],
    sources: 'Bulas; MS, manual de dengue (2024)',
  },
  ibuprofeno: {
    use: 'Dor · via oral',
    adult: ['600 mg, de 8/8h ou 6/6h', 'Máximo: 3.200 mg/dia'],
    child: ['A partir de 6 meses: 5 a 10 mg/kg por dose, a cada 6–8h', 'Máximo: 200 mg/dose e 800 mg/dia', 'Suspensão: 50 mg = 1 mL'],
    care: ['Evitar em úlcera, doença renal e gravidez.', 'Não usar com suspeita de dengue.'],
    sources: 'Bulas; MS, manual de dengue (2024)',
  },
  cefalexina: {
    use: 'Pele e ferida · via oral',
    adult: ['500 mg, de 6/6h', 'Celulite: o guia da Anvisa indica 1 g, de 6/6h', 'Máximo: 4 g/dia'],
    child: ['25 a 50 mg/kg/dia, dividida de 6/6h', 'Máximo: 500 mg/dose'],
    care: ['Não usar sozinha em mordedura.', 'Cuidado se houve alergia imediata a penicilina.'],
    renal: 'Clearance 10–50: 500 mg a 1 g de 8/8h ou 12/12h. Abaixo de 10: 1 vez ao dia.',
    sources: `${ANVISA}; IDSA 2014; bula`,
  },
  'amoxicilina + clavulanato de potássio': {
    use: 'Mordedura e ferida contaminada · via oral',
    adult: ['500/125 mg, de 8/8h (disponível no SUS)', 'Alternativa: 875/125 mg, de 12/12h', 'Mordedura: 3–5 dias na profilaxia; 5–7 dias no tratamento'],
    child: ['50 mg/kg/dia de amoxicilina, dividida de 8/8h', 'Máximo: 500 mg de amoxicilina por dose'],
    care: ['Não usar em alergia a penicilina.', 'Não usar se já causou icterícia ou lesão hepática.'],
    renal: 'Clearance 10–30: 500/125 mg de 12/12h. Abaixo de 10: 1 vez ao dia (Anvisa); a bula não recomenda.',
    sources: `${ANVISA}; IDSA 2014; bula do Clavulin`,
  },
  'cloridrato de clindamicina': {
    use: 'Pele e alergia a penicilina · via oral',
    adult: ['300 a 450 mg, de 8/8h ou 6/6h *', 'Máximo: 1.800 mg/dia'],
    child: ['30 a 40 mg/kg/dia, dividida de 8/8h ou 6/6h', 'Máximo: 1.800 mg/dia', 'No SUS há só cápsula'],
    controversy: 'clindamicina',
    care: ['Não cobre Pasteurella: não usar sozinha em mordedura.'],
    renal: 'Sem ajuste.',
    sources: `${ANVISA}; IDSA 2014; bula`,
  },
  'sulfametoxazol + trimetoprima': {
    use: 'Pele com suspeita de MRSA · via oral',
    adult: ['800/160 mg, de 12/12h (2 comprimidos de 400/80 mg)'],
    child: ['8 a 12 mg/kg/dia de trimetoprima, dividida de 12/12h', 'Máximo: 160 mg de trimetoprima por dose', 'Segue Anvisa e IDSA; passa da bula (6 mg/kg/dia, até 9 em caso grave)'],
    care: ['Não usar abaixo de 6 semanas nem em alergia a sulfa.', 'Sozinha, cobre mal anaeróbios.'],
    renal: 'Clearance 10–30: 400/80 mg de 12/12h (Anvisa). A bula contraindica abaixo de 15.',
    sources: `${ANVISA}; IDSA 2014; bula do Bactrim`,
  },
  doxiciclina: {
    use: 'Pele e mordedura com alergia a penicilina · via oral',
    adult: ['100 mg, de 12/12h'],
    child: ['Só a partir de 8 anos: 2 a 4 mg/kg/dia, dividida de 12/12h', 'Máximo: 100 mg/dose'],
    care: ['Não usar abaixo de 8 anos, na gravidez ou na amamentação.'],
    renal: 'Sem ajuste.',
    sources: `${ANVISA}; IDSA 2014; bula da Vibramicina`,
  },
  metronidazol: {
    use: 'Anaeróbios, sempre associado · via oral',
    adult: ['400 mg, de 8/8h'],
    child: ['30 mg/kg/dia, dividida de 8/8h', 'Máximo: 400 mg/dose'],
    care: ['Não cobre bactérias aeróbias: não usar sozinho.', 'A bula do comprimido é para maiores de 12 anos.'],
    renal: 'Clearance abaixo de 10: de 12/12h (Anvisa).',
    sources: `${ANVISA}; IDSA 2014; bula do Flagyl`,
  },
};
