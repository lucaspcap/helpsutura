import type { ClinicalReference, ProtocolConduct } from './types';

export type BurnAgent = 'termica' | 'quimica' | 'eletrica';
export type BurnThreat = 'nao' | 'sim';
export type BurnDepth = 'primeiro' | 'segundo-superficial' | 'profunda';
export type BurnExtent = 'lt-10' | '10-20' | 'gt-20';
export type BurnRisk = 'ausente' | 'presente';

export interface BurnInput {
  agent: BurnAgent | null;
  threat: BurnThreat | null;
  depth: BurnDepth | null;
  extent: BurnExtent | null;
  risk: BurnRisk | null;
}

export const BURN_REFS: ClinicalReference[] = [
  {
    source: 'Sociedade Brasileira de Queimaduras — Recomendações para o tratamento de queimaduras',
    detail: 'Resfriamento por 20 minutos, bolhas íntegras no primeiro atendimento, Ringer lactato ajustado pela diurese e sem antibiótico sistêmico de rotina.',
    year: '2026',
  },
  {
    source: 'Ministério da Saúde e CFM — Cartilha para tratamento de emergência das queimaduras',
    detail: 'Profundidade, regra dos nove, hidratação, trauma elétrico, queimadura química e critérios de transferência.',
    year: '2012',
  },
  {
    source: 'American Burn Association — Guidelines for Burn Patient Referral',
    detail: 'Critérios de contato e transferência para centro de queimados.',
    year: 'consulta 2026',
  },
  {
    source: 'American Family Physician (AAFP) — Outpatient Burn Care',
    detail: 'Tratamento ambulatorial, curativos e reavaliação em 24 a 72 horas.',
    year: '2020',
  },
  {
    source: 'Sociedade Brasileira de Queimaduras e ESCS — Manual de Queimaduras para Estudantes',
    detail: 'Curativo por profundidade e cuidados com produtos químicos específicos.',
    year: '2021',
  },
];

const FLUID_REFS: ClinicalReference[] = [
  ...BURN_REFS.slice(0, 2),
  {
    source: 'American Burn Association — Burn Shock Resuscitation (resumo da AAFP)',
    detail: 'Adultos com 20% ou mais de SCQ: iniciar com 2 mL/kg/% e ajustar pela diurese.',
    year: '2025',
  },
];

const NO_ROUTINE_ATB =
  'NÃO usar antibiótico sistêmico profilático de rotina. Reservar para sinais de infecção local ou sistêmica.';

const TETANUS_STEP =
  'Checar a Profilaxia Antitetânica (aba Calculadoras). Queimadura conta como ferimento de alto risco.';

const COOLING_STEP =
  'Resfriar só a área queimada com água corrente em temperatura ambiente por 20 minutos, de preferência nas primeiras 3 horas. Não usar gelo. Evitar hipotermia, sobretudo em crianças e queimaduras extensas.';

const base = { noAntibioticDose: true, antibioticRecommendation: NO_ROUTINE_ATB, references: BURN_REFS };

/** Retorna null enquanto faltarem respostas para o caminho escolhido. */
export function evaluateBurn({ agent, threat, depth, extent, risk }: BurnInput): ProtocolConduct | null {
  if (agent === 'eletrica') {
    return {
      ...base,
      title: 'Queimadura Elétrica — Monitorizar + Internar + Contatar Centro de Queimados',
      severity: 'urgent',
      primaryAction:
        'A lesão da pele NÃO mostra a gravidade: pode haver dano muscular e cardíaco profundo. Atender como trauma (ABCDE), fazer ECG e manter monitorização cardíaca contínua.',
      specificLabel: 'Hidratação e diurese',
      drainOrPacking:
        'Manter diurese em torno de 1,5 mL/kg/h, ou até a urina clarear, pelo risco de mioglobinúria. O cálculo pela área queimada pode subestimar a necessidade de volume.',
      steps: [
        'Garantir que a fonte de energia foi desligada antes de tocar o paciente.',
        'Investigar perda de consciência, parada cardiorrespiratória, queda e outros traumas.',
        'Identificar alta (≥ 1.000 V) ou baixa tensão e os pontos de entrada e saída.',
        'Monitorizar por 24 a 48 horas e dosar CPK e CK-MB.',
        'Examinar compartimentos e perfusão dos membros repetidamente.',
        TETANUS_STEP,
      ],
      redFlags: [
        'Dor desproporcional, membro tenso ou perda de perfusão: síndrome compartimental. Acionar cirurgia para fasciotomia.',
        'Urina escura: suspeitar de mioglobinúria.',
        'Alta tensão ou raio: transferir para centro de queimados.',
      ],
      followUp:
        'A cartilha do MS orienta sempre buscar a internação. Baixa tensão também exige contato com o centro e seguimento, pelo risco de sintomas tardios e alterações visuais.',
    };
  }

  if (agent === 'quimica') {
    return {
      ...base,
      title: 'Queimadura Química — Irrigar por 30 Minutos ou Mais + Internar',
      severity: 'urgent',
      primaryAction:
        'Proteger a equipe (EPI), retirar as roupas e irrigar com água corrente por NO MÍNIMO 30 minutos. A lesão continua progredindo enquanto houver produto na pele.',
      specificLabel: 'Ácido fluorídrico',
      drainOrPacking:
        'Risco de hipocalcemia grave. Aplicar gluconato de cálcio gel 2,5% e friccionar por 20 minutos, monitorizar o ECG e o cálcio iônico, e acionar o centro de toxicologia e o centro de queimados com urgência.',
      steps: [
        'Produto em pó: remover o excesso com escova ou pano ANTES de molhar.',
        'Fenol, cal (hidróxido de cálcio), ácido sulfúrico concentrado ou ácido muriático: a água pode gerar calor ou não remover bem o produto. Ligar para o centro de toxicologia SEM atrasar a irrigação.',
        'NÃO tentar neutralizar ácido com base, ou o contrário.',
        'Olhos: irrigar exaustivamente e pedir avaliação oftalmológica urgente.',
        'Identificar o produto, a concentração e o tempo de contato. Na dúvida, ligar para o centro de toxicologia.',
        TETANUS_STEP,
      ],
      redFlags: [
        'Dor intensa com pouca lesão visível: pensar em ácido fluorídrico.',
        'Dispneia, rouquidão ou estridor: avaliar via aérea imediatamente.',
      ],
      followUp: 'Toda queimadura química exige contato com centro de queimados. A cartilha do MS orienta internar.',
    };
  }

  if (agent !== 'termica' || !threat) return null;

  if (threat === 'sim') {
    return {
      ...base,
      title: 'Queimadura com Ameaça Imediata — ABCDE + Transferir para Centro de Queimados',
      severity: 'urgent',
      primaryAction:
        'Tratar primeiro o que mata: via aérea, respiração e circulação. Suspeita de inalação: oxigênio a 100% e avaliar intubação precoce, antes que o edema feche a via aérea.',
      specificLabel: 'Queimadura circunferencial',
      drainOrPacking:
        'Queimadura profunda circular que limita a expansão do tórax ou a circulação do membro: indicação de escarotomia. Acionar cirurgia imediatamente.',
      steps: [
        'Remover roupas, anéis, joias e próteses. Expor e depois aquecer o paciente.',
        'Procurar rouquidão, estridor, escarro com fuligem, dispneia, vibrissas queimadas e queimadura de face em ambiente fechado.',
        'Suspeita de monóxido de carbono: manter O₂ a 100%. A oximetria de pulso comum pode parecer normal.',
        'Obter acesso venoso periférico calibroso e sondar a bexiga para medir a diurese se a queimadura for extensa.',
        'Calcular a SCQ e usar a calculadora de hidratação abaixo.',
        'Analgesia endovenosa titulada e cobertura com pano limpo ou curativo estéril.',
        TETANUS_STEP,
      ],
      redFlags: [
        'Rouquidão, estridor ou edema de face em progressão: risco de perda súbita da via aérea.',
        'Pulso ausente ou má perfusão distal a uma queimadura circular.',
        'Hipotensão logo após a queimadura: procurar outro trauma ou sangramento.',
      ],
      followUp:
        'Solicitar a transferência depois da estabilização, com médico, UTI móvel e relatório. Se houver risco de obstrução da via aérea, intubar antes do transporte.',
    };
  }

  if (!depth) return null;

  if (depth === 'primeiro') {
    return {
      ...base,
      title: 'Queimadura de 1º Grau — Resfriar + Analgesia + Alta com Orientação',
      severity: 'routine',
      primaryAction:
        'Lesão só da epiderme: vermelha, seca, dolorosa e sem bolhas. Costuma cicatrizar em 3 a 6 dias. NÃO entra no cálculo da superfície queimada.',
      steps: [
        COOLING_STEP,
        'Analgésico simples por via oral e hidratante. Curativo não é obrigatório.',
        'Evitar sol na área.',
      ],
      redFlags: [
        'Bolhas que aparecem depois: reclassificar como 2º grau.',
        'Criança pequena, idoso, área extensa ou suspeita de maus-tratos: avaliar com mais cuidado antes da alta.',
      ],
      followUp: 'Retornar se surgirem bolhas, piora da dor ou sinais de infecção.',
    };
  }

  if (!extent) return null;

  if (extent === 'gt-20') {
    return {
      ...base,
      title: 'Grande Queimado (> 20% da SCQ) — Hidratação EV + Centro de Queimados',
      severity: 'urgent',
      primaryAction:
        'Iniciar Ringer lactato EV e ajustar a cada hora pela diurese. Contar as horas a partir do momento da QUEIMADURA, não da chegada.',
      specificLabel: 'Meta de diurese',
      drainOrPacking:
        'Adulto: 0,5 a 1 mL/kg/h. Criança (< 30 kg): 1 mL/kg/h. Abaixo da meta, aumentar a infusão em 10 a 20%. Acima, reduzir 10%. Volume em excesso também causa dano.',
      steps: [
        'ABCDE e busca de outros traumas.',
        'Acesso venoso periférico calibroso, mesmo em área queimada se necessário.',
        'Sonda vesical para medir a diurese a cada hora.',
        'Interromper a queimadura sem provocar hipotermia: cobrir e aquecer o paciente.',
        'Analgesia endovenosa titulada.',
        TETANUS_STEP,
      ],
      redFlags: [
        'Hipotensão precoce: procurar outro trauma ou sangramento.',
        'Queimadura circunferencial, rouquidão ou estridor: tratar como ameaça imediata.',
      ],
      followUp: 'Solicitar transferência para centro de queimados após a estabilização, com relatório completo.',
    };
  }

  if (!risk) return null;

  if (depth === 'profunda' || extent === '10-20' || risk === 'presente') {
    const reasons = [
      depth === 'profunda' && 'lesão profunda',
      extent === '10-20' && 'área de 10 a 20%',
      risk === 'presente' && 'local ou paciente de risco',
    ].filter(Boolean);
    return {
      ...base,
      title: 'Contatar Centro de Queimados — Avaliar Transferência',
      severity: 'attention',
      primaryAction: `Motivo: ${reasons.join(' + ')}. Fazer os cuidados iniciais e discutir o caso com o centro de queimados de referência antes de dar alta.`,
      specificLabel: 'Critérios que indicam transferência (MS)',
      drainOrPacking:
        '3º grau em qualquer extensão; 2º grau > 20% em adultos ou > 10% em crianças e maiores de 50 anos; face, olhos, mãos, pés, períneo ou grandes articulações; doença associada, politrauma ou suspeita de maus-tratos.',
      steps: [
        COOLING_STEP,
        'Remover anéis e adornos antes do edema.',
        'Limpar com água e sabão neutro ou clorexidina degermante a 2% (evitar clorexidina em olhos e ouvidos).',
        'Não romper bolhas no primeiro atendimento. Cobrir com curativo estéril não aderente, sem compressão.',
        'Criança com 10% ou mais da SCQ: iniciar hidratação EV (calculadora abaixo).',
        'Analgesia adequada à dor.',
        TETANUS_STEP,
      ],
      redFlags: [
        'Lesão branca ou acinzentada, seca e pouco dolorosa sugere queimadura profunda.',
        'História incompatível com a lesão, principalmente em criança ou idoso: suspeitar de violência e notificar.',
      ],
      followUp:
        'Se o centro orientar tratamento ambulatorial, reavaliar em 24 a 48 horas: a queimadura pode se aprofundar.',
    };
  }

  return {
    ...base,
    title: '2º Grau Superficial < 10% — Curativo + Tratamento Ambulatorial',
    severity: 'routine',
    primaryAction:
      'Base rósea, úmida e dolorosa, com bolhas. Pode ser tratada em casa se a dor estiver controlada e houver retorno garantido.',
    specificLabel: 'Curativo',
    drainOrPacking:
      'Opção simples: gaze não aderente com vaselina, coberta por gaze seca. Curativo com prata permite trocas menos frequentes. Sulfadiazina de prata a 1% é alternativa quando não houver esses: exige troca a cada 12 a 24 horas e pode atrasar a cicatrização. NÃO usar em gestante, lactante, recém-nascido ou alérgico a sulfa.',
    steps: [
      COOLING_STEP,
      'Remover anéis e adornos antes do edema.',
      'Limpar com água e sabão neutro ou clorexidina degermante a 2% (evitar clorexidina em olhos e ouvidos).',
      'Não romper bolhas no primeiro atendimento.',
      'Analgesia por via oral, inclusive antes das trocas de curativo.',
      TETANUS_STEP,
    ],
    redFlags: [
      'Febre, vermelhidão que se espalha, pus, mau cheiro ou dor crescente: suspeitar de infecção.',
      'Sem cicatrização em 14 dias: encaminhar ao especialista pelo risco de cicatriz hipertrófica.',
    ],
    followUp: 'Reavaliar em 24 a 72 horas. Depois de cicatrizar, proteger do sol.',
  };
}

export type BurnPatient = 'adulto' | 'crianca';

export interface BurnFluidRow {
  mlPerKg: 2 | 4;
  totalMl: number;
  first8hMl: number;
  first8hRate: number;
  next16hRate: number;
}

/** SCQ mínima para hidratação EV por fórmula. */
export const BURN_FLUID_THRESHOLD: Record<BurnPatient, number> = { adulto: 20, crianca: 10 };

export function calculateBurnFluids(weightKg: number, tbsa: number): BurnFluidRow[] {
  return ([2, 4] as const).map((mlPerKg) => {
    const totalMl = mlPerKg * weightKg * tbsa;
    return {
      mlPerKg,
      totalMl: Math.round(totalMl),
      first8hMl: Math.round(totalMl / 2),
      first8hRate: Math.round(totalMl / 16),
      next16hRate: Math.round(totalMl / 32),
    };
  });
}

export const BURN_FLUID_REFS = FLUID_REFS;
