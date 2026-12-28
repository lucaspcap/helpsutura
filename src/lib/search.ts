import { ANATOMICAL_SUTURES } from '../data/sutures';
import { SURGICAL_THREADS } from '../data/threads';
import { ANESTHETIC_DRUGS } from '../data/protocols';
import type { ModuleTab } from '../data/types';

export interface GlobalSearchResult {
  id: string;
  category: 'Sutura' | 'Fio' | 'Conduta' | 'Calculadora';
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

const PROTOCOL_SEARCH_ITEMS = [
  {
    id: 'fechamento-ferimentos',
    title: 'Fechamento de Ferimentos',
    subtitle: 'Tempo (<8h, 8-24h, >24h), contaminação, mordedura, fechamento primário vs 2ª intenção e ATB',
    highlightTag: 'Árvore de Decisão',
    keywords: [
      'ferimento',
      'ferida',
      'laceracao',
      'fechamento',
      'primario',
      'retardado',
      'segunda intencao',
      'mordedura',
      'cachorro',
      'cao',
      'gato',
      'humana',
      'fight bite',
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
];

const CALCULATOR_SEARCH_ITEMS = [
  {
    id: 'anesthetic',
    title: 'Dose Máxima de Anestésico Local',
    subtitle: 'Lidocaína (4,5 / 7 mg/kg) e Bupivacaína (2 / 3 mg/kg) — mg e mL máximos',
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
      'epinedrina',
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
    ],
  },
];

export function runGlobalSearch(rawQuery: string): GlobalSearchResult[] {
  const query = normalizeText(rawQuery);
  if (!query) return [];

  const tokens = query.split(/\s+/).filter(Boolean);
  const results: GlobalSearchResult[] = [];

  const scoreText = (primary: string, secondary: string, keywords: string[]): number => {
    const p = normalizeText(primary);
    const s = normalizeText(secondary);
    const k = keywords.map(normalizeText).join(' ');
    const full = `${p} ${s} ${k}`;

    // Todos os tokens precisam bater em algum campo
    if (!tokens.every((t) => full.includes(t))) return 0;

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
        ? ANESTHETIC_DRUGS.map((d) => `${d.name} ${d.maxMgPerKg}`).join(' ')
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

  return results.sort((a, b) => b.score - a.score).slice(0, 12);
}
