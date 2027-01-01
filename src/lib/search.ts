import { ANATOMICAL_SUTURES } from '../data/sutures';
import { SURGICAL_THREADS } from '../data/threads';
import { EMERGENCY_PROTOCOLS } from '../data/emergency';
import { PEDIATRIC_DOSES, PUMP_DRUGS } from '../data/doseCalculator';
import { EXAMS } from '../data/exams';
import { ANESTHETIC_DRUGS } from '../data/protocols';
import { SUS_COMPONENTS, SUS_MEDICATIONS } from '../data/medications';
import type { ModuleTab } from '../data/types';

export interface GlobalSearchResult {
  id: string;
  category: 'Sutura' | 'Fio' | 'Conduta' | 'Calculadora' | 'Emergência' | 'Exame' | 'Medicação' | 'Notas';
  targetTab: ModuleTab;
  targetEntityId: string;
  title: string;
  subtitle: string;
  highlightTag?: string;
  score: number;
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

// Palavras de ligação que não ajudam a encontrar conteúdo ("dose de lidocaína")
const STOP_WORDS = new Set([
  'a', 'as', 'o', 'os', 'e', 'de', 'da', 'das', 'do', 'dos', 'em', 'na', 'nas', 'no', 'nos',
  'com', 'sem', 'para', 'por', 'um', 'uma', 'ao', 'ou',
]);

const SYNONYMS: string[][] = [
  ['antibiotico', 'atb'],
  ['adrenalina', 'epinefrina'],
  ['cachorro', 'cao', 'caes'],
  ['grampo', 'grampeador', 'stapler'],
  ['anestesico', 'anestesia'],
  ['mordedura', 'mordida'],
];

const trimPunctuation = (word: string) => word.replace(/^[^a-z0-9]+|[^a-z0-9%]+$/g, '');

/** Quebra em palavras preservando calibres (4-0) e concentrações (0,5%). */
function splitWords(normalized: string): string[] {
  const words = normalized
    .split(/[\s/()·;:"]+/)
    .map(trimPunctuation)
    .filter(Boolean);
  return words.flatMap((w) => (/[a-z]-[a-z]/.test(w) ? [w, ...w.split('-')] : [w]));
}

function expandToken(token: string): string[] {
  const singular = token.length > 4 && token.endsWith('s') ? token.slice(0, -1) : token;
  const group = SYNONYMS.find((g) => g.includes(token) || g.includes(singular)) ?? [];
  return [...new Set([token, singular, ...group])];
}

/** Um erro de digitação: letra trocada, faltando, sobrando ou invertida. */
function isOneTypoAway(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const restA = a.slice(i);
  const restB = b.slice(i);
  return (
    restA.slice(1) === restB.slice(1) ||
    restA.slice(1) === restB ||
    restA === restB.slice(1) ||
    (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2))
  );
}

function wordMatches(word: string, token: string, allowTypo: boolean): boolean {
  if (word.startsWith(token)) return true;
  return allowTypo && token.length >= 5 && isOneTypoAway(word, token);
}

const PROTOCOL_SEARCH_ITEMS = [
  {
    id: 'fechamento-ferimentos',
    title: 'Fechamento de Ferimentos',
    subtitle: 'Tempo (<8h, 8-12h, 12-24h, >24h), contaminação, fechamento primário vs 2ª intenção e ATB',
    highlightTag: 'Árvore de Decisão',
    keywords: [
      'ferimento',
      'ferida',
      'laceracao',
      'fechamento',
      'primario',
      'retardado',
      'segunda intencao',
      'contaminado',
      'limpo',
      'atb',
      'antibiotico',
      'amoxicilina',
      'clavulanato',
      'tempo',
      'suturar',
    ],
  },
  {
    id: 'abscessos-cutaneos',
    title: 'Abscessos Cutâneos',
    subtitle: 'Incisão e drenagem (I&D), critério de dreno de Penrose/gaze e ATB sistêmico (CA-MRSA)',
    highlightTag: 'Árvore de Decisão',
    keywords: [
      'abscesso',
      'drenagem',
      'incisao',
      'penrose',
      'dreno',
      'gaze',
      'mecha',
      'packing',
      'flutuacao',
      'celulite',
      'mrsa',
      'bactrim',
      'clindamicina',
      'cefalexina',
      'pus',
      'furunculo',
    ],
  },
  {
    id: 'mordeduras-animais',
    title: 'Mordeduras de Animais & Raiva (MS)',
    subtitle: 'Cão, gato, morcego/silvestre e humana — fechamento, ATB (Pasteurella) e profilaxia antirrábica (vacina + SAR/IGHAR)',
    highlightTag: 'Árvore de Decisão',
    keywords: [
      'mordedura',
      'mordida',
      'fight bite',
      'animal',
      'animais',
      'cao',
      'cão',
      'cachorro',
      'gato',
      'morcego',
      'silvestre',
      'humana',
      'raiva',
      'antirrabica',
      'antirrábica',
      'sar',
      'ighar',
      'pasteurella',
      'amoxicilina',
      'clavulanato',
      'sinan',
    ],
  },
  {
    id: 'queimaduras',
    title: 'Queimaduras',
    subtitle: 'Térmica, química e elétrica — profundidade, SCQ, curativo, hidratação e transferência',
    highlightTag: 'Árvore de Decisão',
    keywords: [
      'queimadura',
      'queimado',
      'escaldadura',
      'fogo',
      'bolha',
      'flictena',
      'scq',
      'regra dos nove',
      'parkland',
      'brooke',
      'hidratacao',
      'ringer',
      'sulfadiazina',
      'prata',
      'choque eletrico',
      'raio',
      'acido fluoridrico',
      'inalacao',
      'fumaca',
      'escarotomia',
      'primeiro grau',
      'segundo grau',
      'terceiro grau',
    ],
  },
];

const CALCULATOR_SEARCH_ITEMS = [
  {
    id: 'anesthetic',
    title: 'Dose Máxima de Anestésico Local',
    subtitle: 'Lidocaína (4,5 / 7 mg/kg) e Bupivacaína (2 mg/kg) — mg e mL máximos',
    highlightTag: 'Calculadora',
    keywords: [
      'anestesico',
      'anestesia',
      'dose',
      'maxima',
      'lidocaina',
      'lido',
      'xilocaina',
      'bupivacaina',
      'bupi',
      'vasoconstritor',
      'adrenalina',
      'epinefrina',
      'emulsao lipidica',
      'toxicidade',
      'ampola',
      'ml',
      'mg',
      'last',
      'intoxicacao',
    ],
  },
  {
    id: 'tetanus',
    title: 'Profilaxia Antitetânica (MS/PNI)',
    subtitle: 'Indicação de vacina dT e SAT / IGHAT conforme histórico vacinal e risco do ferimento',
    highlightTag: 'Calculadora',
    keywords: [
      'tetano',
      'antitetanica',
      'vacina',
      'dt',
      'dtpa',
      'sat',
      'ighat',
      'imunoglobulina',
      'soro',
      'profilaxia',
      'prego',
      'ferrugem',
      'queimadura',
    ],
  },
];

export function runGlobalSearch(rawQuery: string): GlobalSearchResult[] {
  // Só tolera erro de digitação quando a busca exata não acha nada
  const exact = searchAll(rawQuery, false);
  return exact.length > 0 ? exact : searchAll(rawQuery, true);
}

function searchAll(rawQuery: string, allowTypo: boolean): GlobalSearchResult[] {
  const query = normalizeText(rawQuery);
  if (!query) return [];

  const allTokens = query.split(/\s+/).map(trimPunctuation).filter(Boolean);
  const meaningful = allTokens.filter((t) => !STOP_WORDS.has(t));
  const tokens = (meaningful.length > 0 ? meaningful : allTokens).map(expandToken);
  if (tokens.length === 0) return [];
  const results: GlobalSearchResult[] = [];

  const scoreText = (primary: string, secondary: string, keywords: string[]): number => {
    const p = normalizeText(primary);
    const s = normalizeText(secondary);
    const k = keywords.map(normalizeText).join(' ');
    const words = splitWords(`${p} ${s} ${k}`);

    // Todos os tokens precisam bater em algum campo
    const matchesAll = tokens.every((options) =>
      options.some((token) => words.some((word) => wordMatches(word, token, allowTypo)))
    );
    if (!matchesAll) return 0;

    let score = 10;
    if (p.startsWith(query)) score += 60;
    else if (p.includes(query)) score += 40;
    if (keywords.some((kw) => normalizeText(kw).startsWith(query))) score += 30;
    if (s.includes(query)) score += 15;
    return score;
  };

  // 1. Suturas anatômicas
  for (const suture of ANATOMICAL_SUTURES) {
    const stitchesText = suture.stitches.map((st) => `${st.name} ${st.whenToUse}`).join(' ');
    const alertsText = suture.alerts.map((a) => `${a.title} ${a.description}`).join(' ');
    const secondary = `${suture.recommendedThread} ${suture.gauge} ${suture.removalDays} ${stitchesText} ${alertsText}`;
    const score = scoreText(suture.region, secondary, suture.keywords);

    if (score > 0) {
      results.push({
        id: `suture-${suture.id}`,
        category: 'Sutura',
        targetTab: 'suturas',
        targetEntityId: suture.id,
        title: suture.region,
        subtitle: `${suture.recommendedThread} ${suture.gauge} · Retirada: ${suture.removalDays}`,
        highlightTag: suture.stitches[0]?.name.replace('Ponto ', ''),
        score,
      });
    }
  }

  // 2. Fios cirúrgicos
  for (const thread of SURGICAL_THREADS) {
    const secondary = `${thread.genericName} ${thread.absorption} ${thread.structure} ${thread.indicatedPlanes.join(' ')} ${thread.clinicalSummary}`;
    const score = scoreText(thread.name, secondary, thread.keywords);

    if (score > 0) {
      results.push({
        id: `thread-${thread.id}`,
        category: 'Fio',
        targetTab: 'fios',
        targetEntityId: thread.id,
        title: thread.name,
        subtitle: `${thread.absorption === 'absorvivel' ? 'Absorvível' : 'Inabsorvível'} · ${thread.structure === 'monofilamentar' ? 'Monofilamentar' : 'Multifilamentar'} · ${thread.indicatedPlanes.slice(0, 2).join(', ')}`,
        highlightTag: thread.absorption === 'absorvivel' ? 'Absorvível' : 'Inabsorvível',
        score,
      });
    }
  }

  // 3. Protocolos / Condutas
  for (const proto of PROTOCOL_SEARCH_ITEMS) {
    const score = scoreText(proto.title, proto.subtitle, proto.keywords);
    if (score > 0) {
      results.push({
        id: `protocol-${proto.id}`,
        category: 'Conduta',
        targetTab: 'condutas',
        targetEntityId: proto.id,
        title: proto.title,
        subtitle: proto.subtitle,
        highlightTag: proto.highlightTag,
        score,
      });
    }
  }

  // 4. Calculadoras (e fármacos específicos)
  for (const calc of CALCULATOR_SEARCH_ITEMS) {
    const drugExtra =
      calc.id === 'anesthetic'
        ? ANESTHETIC_DRUGS.map((d) => `${d.name} ${d.maxMgPerKg} ${d.concentrations.map((c) => c.label).join(' ')}`).join(' ')
        : '';
    const score = scoreText(calc.title, `${calc.subtitle} ${drugExtra}`, calc.keywords);
    if (score > 0) {
      results.push({
        id: `calc-${calc.id}`,
        category: 'Calculadora',
        targetTab: 'calculadoras',
        targetEntityId: calc.id,
        title: calc.title,
        subtitle: calc.subtitle,
        highlightTag: calc.highlightTag,
        score,
      });
    }
  }

  // Doses por peso e em bomba
  const doseItems = [
    ...PEDIATRIC_DOSES.map((d) => ({ ...d, mode: 'crianca', label: 'criança', words: ['crianca', 'pediatria', 'pediatrica', 'mg/kg', 'gotas'] })),
    ...PUMP_DRUGS.map((d) => ({ ...d, mode: 'bomba', label: 'bomba', words: ['bomba', 'bic', 'infusao', 'ml/h', 'diluicao'] })),
  ];
  for (const item of doseItems) {
    const name = item.name.replace(' *', '');
    const score = scoreText(`${name}: dose ${item.label}`, '', item.words);
    if (score > 0) {
      results.push({
        id: `dose-${item.mode}-${item.id}`,
        category: 'Calculadora',
        targetTab: 'doses',
        targetEntityId: `${item.mode}:${item.id}`,
        title: `${name} · ${item.label}`,
        subtitle: item.mode === 'bomba' ? 'Cálculo em mL/h' : 'Cálculo pelo peso',
        highlightTag: 'Doses',
        score,
      });
    }
  }

  // 5. Fichas de emergência
  for (const proto of EMERGENCY_PROTOCOLS) {
    const secondary = `${proto.summaryBadge} ${proto.doses.map((d) => d.name).join(' ')}`;
    const score = scoreText(proto.title, secondary, proto.keywords);
    if (score > 0) {
      results.push({
        id: `emergency-${proto.id}`,
        category: 'Emergência',
        targetTab: 'emergencia',
        targetEntityId: proto.id,
        title: proto.title,
        subtitle: proto.summaryBadge,
        highlightTag: 'Emergência',
        score,
      });
    }
  }

  // Condução da PCR, com cronômetro
  const pcrScore = scoreText('Condução da PCR', 'Cronômetro, choques, adrenalina e causas reversíveis', [
    'parada', 'pcr', 'rcp', 'acls', 'cronometro', 'metronomo', 'rce', '5h5t',
  ]);
  if (pcrScore > 0) {
    results.push({
      id: 'pcr',
      category: 'Emergência',
      targetTab: 'pcr',
      targetEntityId: 'pcr',
      title: 'Condução da PCR',
      subtitle: 'Cronômetro, choques, medicações e registro',
      highlightTag: 'PCR',
      score: pcrScore,
    });
  }

  // Só o atalho: o texto das anotações é buscado dentro do próprio app Notas
  const notesScore = scoreText('Notas', 'Suas anotações livres', ['anotacao', 'anotacoes', 'anotar', 'bloco de notas']);
  if (notesScore > 0) {
    results.push({
      id: 'notas',
      category: 'Notas',
      targetTab: 'notas',
      targetEntityId: 'notas',
      title: 'Notas',
      subtitle: 'Suas anotações livres',
      score: notesScore,
    });
  }

  // 6. Exames
  for (const exam of EXAMS) {
    const score = scoreText(exam.name, exam.group, exam.keywords);
    if (score > 0) {
      results.push({
        id: `exam-${exam.id}`,
        category: 'Exame',
        targetTab: 'exames',
        targetEntityId: exam.id,
        title: exam.name,
        subtitle: exam.purpose,
        highlightTag: 'Exame',
        score,
      });
    }
  }

  // 7. Medicações do SUS: sempre depois do conteúdo clínico, e no máximo 5
  const medications: GlobalSearchResult[] = [];
  for (const med of SUS_MEDICATIONS) {
    const score = scoreText(med.sortName ?? med.name, med.name, []);
    if (score > 0) {
      medications.push({
        id: `med-${med.name}`,
        category: 'Medicação',
        targetTab: 'medicacoes',
        targetEntityId: med.name,
        title: med.name,
        subtitle: `Lista do SUS · ${med.groups.map((g) => SUS_COMPONENTS[g.component].label).join(', ')}`,
        score,
      });
    }
  }

  const byScore = (a: GlobalSearchResult, b: GlobalSearchResult) => b.score - a.score;
  return [...results.sort(byScore).slice(0, 12), ...medications.sort(byScore).slice(0, 5)];
}
