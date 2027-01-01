import type { AnestheticDrug, ClinicalReference, ProtocolConduct } from './types';

/* ============================================================================
 * MÓDULO C — PROTOCOLO 1: FECHAMENTO DE FERIMENTOS
 * ========================================================================== */

// Mordeduras têm fluxo próprio (evaluateAnimalBite): uma única fonte de conduta evita contradições.
export type WoundContamination = 'limpo' | 'contaminado';
export type WoundLocation = 'face-couro' | 'outras-areas';
export type WoundTime = 'lt-8h' | '8-12h' | '12-24h' | 'gt-24h';

export interface WoundDecisionInput {
  contamination: WoundContamination;
  location: WoundLocation;
  time: WoundTime;
}

export const VASOCONSTRICTOR_WARNING =
  'Anestésico COM vasoconstritor: evitar em ferida contaminada, esmagada ou mal perfundida. A isquemia local favorece infecção.';

const WOUND_REFS_BASE: ClinicalReference[] = [
  {
    source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
    detail: 'Fechamento primário até 6–8h como orientação geral, relativa ao caso; retardado no 3º ou 4º dia.',
    year: '2011',
  },
  {
    source: 'UpToDate — Minor wound evaluation and preparation for closure',
    detail: 'Ferida limpa: fechamento até 12–18h; cabeça e pescoço, até 24h. Depois de 12h, evitar fechar feridas contaminadas, maiores que 5 cm ou em pacientes de risco.',
    year: '2025',
  },
  {
    source: 'Sabiston Textbook of Surgery (22ª ed.)',
    detail: 'Leitura de apoio: cap. 23, Wound Healing.',
    year: '2025',
  },
  {
    source: "Tintinalli's Emergency Medicine (9ª ed.)",
    detail: 'Cap. 40: Wound Preparation and Closure — critérios de contaminação e segunda intenção.',
    year: '2020',
  },
];

export function evaluateWoundClosure(input: WoundDecisionInput): ProtocolConduct {
  const { contamination, location, time } = input;
  const isFace = location === 'face-couro';

  // 1. FERIMENTO LIMPO
  if (contamination === 'limpo') {
    if (time === 'lt-8h') {
      return {
        title: 'Fechamento Primário Imediato',
        severity: 'routine',
        primaryAction:
          'Indicação clássica de Fechamento Primário após antissepsia, exploração e irrigação com SF 0,9%.',
        antibioticRecommendation:
          'ATB profilático NÃO indicado de rotina em pacientes imunocompetentes. Considerar apenas se prótese valvar/articular de alto risco, imunossupressão grave ou envolvimento de cartilagem/tendão.',
        steps: [
          'Avaliar neurovascular e função tendínea antes da anestesia local.',
          'Irrigar com SF 0,9% (seringa 20 mL + agulha 18G/Jelco para boa pressão).',
          'Escolher fio e ponto conforme a região anatômica (aba Suturas).',
          'Verificar situação vacinal contra tétano (aba Calculadoras).',
        ],
        redFlags: [
          'Suspeita de corpo estranho (vidro/metal): radiografia antes de fechar.',
          'Envolvimento de tendão, nervo ou cápsula articular exige reparo especializado.',
        ],
        followUp: 'Curativo limpo e seco por 24–48h. Retirar pontos no prazo da região anatômica.',
        references: WOUND_REFS_BASE,
      };
    }

    if (time === '8-12h' || time === '12-24h') {
      if (isFace) {
        return {
          title: 'Fechamento Primário (Janela Estendida Facial)',
          severity: 'routine',
          primaryAction:
            'Face e couro cabeludo têm vascularização rica: Fechamento Primário é seguro até 24h em ferimentos limpos sem sinais de infecção.',
          antibioticRecommendation:
            'ATB NÃO necessário de rotina se ferimento verdadeiramente limpo e sem sinais inflamatórios.',
          steps: [
            'Avaliar minuciosamente ausência de edema purulento ou eritema infeccioso.',
            'Irrigar abundantemente com SF 0,9% e reavivar/desbridar bordas secas se necessário.',
            'Realizar sutura delicada (Nylon 5-0/6-0 na face; 3-0/4-0 no couro cabeludo).',
            'Checar profilaxia antitetânica.',
          ],
          redFlags: [
            'Se houver qualquer secreção purulenta ou celulite estabelecida, abandonar fechamento primário.',
          ],
          followUp: 'Reavaliação em 48h se dúvida; retirada de pontos em 3–5d (face) ou 7–10d (couro cabeludo).',
          references: WOUND_REFS_BASE,
        };
      }

      return {
        title: 'Fechamento Primário Criterioso ou Primário Retardado',
        severity: 'attention',
        primaryAction:
          'Entre 8–18h em tronco/membros sem contaminação ou comorbidades: fechamento primário pode ser considerado após limpeza vigorosa. Se próximo de 18–24h, em mão/pé ou paciente diabético/vasculopata: preferir Fechamento Primário Retardado.',
        antibioticRecommendation:
          'Sem ATB de rotina se limpo e imunocompetente; considerar Cefalexina 500 mg 6/6h por 5 dias se paciente de alto risco (DM, imunodeprimido, extremidade) e optar por fechar.',
        steps: [
          'Irrigação exaustiva com SF 0,9% e desbridamento de bordas desvitalizadas.',
          'Se optar por fechamento primário: pontos simples frouxos (evitar pontos absorvíveis profundos).',
          'Se optar por fechamento retardado: curativo úmido/estéril e reavaliar em 3–5 dias para sutura segura.',
          'Checar profilaxia antitetânica.',
        ],
        redFlags: [
          'Orientar sinais de alarme (calor, rubor progressivo, dor pulsátil, secreção): retornar imediatamente para retirada de pontos.',
        ],
        followUp: 'Reavaliação obrigatória em 48h.',
        references: WOUND_REFS_BASE,
      };
    }

    // Limpo > 24h
    return {
      title: 'Segunda Intenção ou Fechamento Primário Retardado',
      severity: 'attention',
      primaryAction:
        'Com > 24h de evolução, a colonização bacteriana contraindica fechamento primário de rotina. Preferir cicatrização por Segunda Intenção (ou fechamento primário retardado em 3–5 dias se ferida extensa e limpa, especialmente em face com avaliação criteriosa).',
      antibioticRecommendation:
        'ATB NÃO indicado se ausência de sinais de infecção. Iniciar Cefalexina ou Amoxicilina-Clavulanato se celulite/secreção.',
      steps: [
        'Limpeza com SF 0,9% e desbridamento suave de fibrina/necrose.',
        'Curativo estéril diário com cobertura adequada (gaze não aderente / SF 0,9%).',
        'Checar profilaxia antitetânica.',
      ],
      redFlags: [
        'Surgimento de celulite ascendente, febre ou secreção purulenta exige ATB sistêmico.',
      ],
      followUp: 'Reavaliação em 48–72h em UBS ou ambulatório de curativos.',
      references: WOUND_REFS_BASE,
    };
  }

  // 2. FERIMENTO CONTAMINADO
  if (time === 'lt-8h') {
    if (isFace) {
      return {
        title: 'Limpeza Exaustiva + Fechamento Primário Criterioso (ou Retardado)',
        severity: 'attention',
        primaryAction:
          'Na face/couro cabeludo < 8h: após irrigação abundante e remoção completa de detritos/corpos estranhos, fechamento primário com pontos simples é frequentemente viável pela alta vascularização. Se contaminação grosseira persistente, deixar para fechamento retardado.',
        antibioticRecommendation:
          'Considerar ATB profilático por 5 dias se contaminação pesada (terra/fezes/cavidade oral) ou comorbidades: Amoxicilina-Clavulanato 500/125 mg 8/8h (alternativa: 875/125 mg 12/12h) ou Cefalexina 500 mg 6/6h.',
        steps: [
          'Irrigação de alto volume com SF 0,9% (mínimo 500 mL) + remoção cuidadosa de resíduos (evitar tatuagem traumática por asfalto!).',
          'Desbridar tecidos claramente inviáveis preservando ao máximo estruturas nobres.',
          'Fechar sem tensão excessiva, evitando múltiplos fios absorvíveis profundos.',
          'Profilaxia antitetânica obrigatória (ferimento de ALTO RISCO).',
        ],
        redFlags: [
          VASOCONSTRICTOR_WARNING,
          'Atenção a corpos estranhos retidos (vidro, madeira, asfalto).',
          'Vigilância precoce de sinais flogísticos em 24–48h.',
        ],
        followUp: 'Retorno em 24–48h para inspeção da ferida.',
        references: WOUND_REFS_BASE,
      };
    }

    return {
      title: 'Fechamento Primário Retardado (ou Segunda Intenção)',
      severity: 'urgent',
      primaryAction:
        'Evitar fechamento hermético em ferida contaminada fora da face. Realizar lavagem exaustiva + desbridamento e manter aberta para Fechamento Primário Retardado (em 3–5 dias) ou Segunda Intenção.',
      antibioticRecommendation:
        'Indicar ATB conforme mecanismo: contaminação comum -> Cefalexina 500 mg 6/6h ou Amoxicilina-Clavulanato 500/125 mg 8/8h (alternativa: 875/125 mg 12/12h) por 5–7 dias. Água doce/salobra ou solo pesado -> ampliar cobertura conforme protocolo institucional.',
      steps: [
        'Irrigação abundante com SF 0,9% sob pressão + remoção de todos os detritos.',
        'Desbridar bordas esmagadas/desvitalizadas.',
        'Curativo estéril absorvente; reavaliar em 3–5 dias para possível fechamento secundário se tecido de granulação limpo.',
        'Profilaxia antitetânica OBRIGATÓRIA (ferimento de ALTO RISCO — checar dT + SAT/IGHAT).',
      ],
      redFlags: [
        VASOCONSTRICTOR_WARNING,
        'Fratura exposta, exposição tendínea/articular ou esmagamento grave: ortopedia/cirurgia + ATB EV imediato.',
        'Dor desproporcional, crepitação ou necrose rápida: suspeitar infecção necrosante!',
      ],
      followUp: 'Reavaliação em 48h e programação de fechamento retardado no 3º–5º dia se limpa.',
      references: WOUND_REFS_BASE,
    };
  }

  // Contaminado 8–12h em face/couro cabeludo: decisão individualizada
  if (isFace && time === '8-12h') {
    return {
      title: 'Individualizar: Fechamento Criterioso ou Primário Retardado',
      severity: 'attention',
      primaryAction:
        'Na face/couro cabeludo entre 8–12h, a contaminação aumenta o risco, mas a vascularização rica permite individualizar. Considerar fechamento SOMENTE se, após irrigação e desbridamento, a ferida ficar limpa, viável e sem sinais de infecção. Caso contrário, manter aberta e programar fechamento primário retardado. Na dúvida, discutir com Cirurgia Plástica/Geral.',
      antibioticRecommendation:
        'Considerar ATB por 5 dias se contaminação pesada (terra/fezes/cavidade oral) ou comorbidades: Amoxicilina-Clavulanato 500/125 mg 8/8h (alternativa: 875/125 mg 12/12h) ou Cefalexina 500 mg 6/6h.',
      steps: [
        'Irrigação de alto volume com SF 0,9% (mínimo 500 mL) + remoção de todos os detritos.',
        'Desbridamento econômico de tecido inviável e nova avaliação da ferida antes de decidir.',
        'Se fechar: pontos simples, sem tensão, evitando múltiplos fios profundos.',
        'Se não fechar: curativo estéril e reavaliação em 3–5 dias para fechamento retardado.',
        'Checar profilaxia antitetânica (ferimento de ALTO RISCO).',
      ],
      redFlags: [
        VASOCONSTRICTOR_WARNING,
        'Secreção purulenta, celulite, tecido desvitalizado ou detrito residual: NÃO fechar.',
        'Paciente diabético, imunossuprimido ou sem garantia de retorno: preferir não fechar.',
      ],
      followUp: 'Reavaliação obrigatória em 24–48h, com ou sem sutura.',
      references: WOUND_REFS_BASE,
    };
  }

  // Contaminado 12–24h em face/couro cabeludo: não fechar agora
  if (isFace && time === '12-24h') {
    return {
      title: 'Evitar Fechar Agora — Manter Aberta e Programar Fechamento Retardado',
      severity: 'urgent',
      primaryAction:
        'Ferida contaminada com mais de 12h, mesmo na face/couro cabeludo: evitar o fechamento primário. Irrigar, desbridar, manter aberta e reavaliar em 3–5 dias para fechamento primário retardado. Se houver prejuízo estético ou funcional importante, discutir com Cirurgia Plástica/Geral.',
      antibioticRecommendation:
        'Considerar ATB por 5 dias se contaminação pesada (terra/fezes/cavidade oral) ou comorbidades: Amoxicilina-Clavulanato 500/125 mg 8/8h (alternativa: 875/125 mg 12/12h) ou Cefalexina 500 mg 6/6h.',
      steps: [
        'Irrigação de alto volume com SF 0,9% (mínimo 500 mL) + remoção de todos os detritos.',
        'Desbridamento econômico de tecido inviável.',
        'Curativo estéril e reavaliação em 3–5 dias para fechamento retardado, se a ferida estiver limpa.',
        'Checar profilaxia antitetânica (ferimento de ALTO RISCO).',
      ],
      redFlags: [VASOCONSTRICTOR_WARNING, 'Secreção purulenta, celulite, febre ou dor crescente: tratar infecção e NÃO fechar.'],
      followUp: 'Reavaliação obrigatória em 24–48h.',
      references: WOUND_REFS_BASE,
    };
  }

  // Contaminado: demais áreas > 8h, ou qualquer área > 24h
  return {
    title: 'NÃO Suturar — Segunda Intenção + Desbridamento + Avaliar ATB',
    severity: 'urgent',
    primaryAction:
      'Não realizar fechamento primário. Ferimento contaminado com evolução prolongada (> 8h; na face/couro cabeludo, > 12h) apresenta alto risco de abscesso, deiscência e celulite se fechado.',
    antibioticRecommendation:
      'ATB altamente recomendado se sinais flogísticos, contaminação grosseira, extremidades (mão/pé) ou comorbidades: Amoxicilina-Clavulanato 500/125 mg 8/8h (alternativa: 875/125 mg 12/12h) (ou Cefalexina + Metronidazol se anaeróbios) por 5–7 dias.',
    steps: [
      'Irrigação copiosa com SF 0,9% e desbridamento de tecido desvitalizado.',
      'Manter ferida aberta com curativo diário (cicatrização por segunda intenção).',
      'Profilaxia antitetânica OBRIGATÓRIA (ferimento de ALTO RISCO).',
    ],
    redFlags: [
      VASOCONSTRICTOR_WARNING,
      'Febre, linfangite, dor intensa progressiva ou flutuação -> drenagem cirúrgica / ATB EV.',
    ],
    followUp: 'Reavaliação em 24–48h para vigiar progressão de celulite.',
    references: WOUND_REFS_BASE,
  };
}

/* ============================================================================
 * MÓDULO C — PROTOCOLO 2: ABSCESSOS CUTÂNEOS
 * ========================================================================== */

export type AbscessPresentation = 'flutuacao' | 'sem-flutuacao' | 'local-alto-risco';
export type AbscessSize = 'pequeno' | 'grande';
export type AbscessSystemicRisk = 'ausente' | 'presente';

export interface AbscessDecisionInput {
  presentation: AbscessPresentation;
  size: AbscessSize;
  systemicRisk: AbscessSystemicRisk;
}

const ABSCESS_REFS: ClinicalReference[] = [
  {
    source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
    detail: 'Drenagem isolada é adequada no abscesso subcutâneo simples; face e região perianal exigem atenção especial.',
    year: '2011',
  },
  {
    source: 'Anvisa — Antimicrobianos na Prática Clínica: guia para profissionais da atenção primária',
    detail: 'Doses para celulite no adulto e na criança.',
  },
  {
    source: 'IDSA Practice Guidelines — Skin and Soft Tissue Infections (Stevens et al., CID)',
    detail: 'I&D como terapia primária, critérios de ATB sistêmico (SIRS, imunossupressão, celulite extensa) e cobertura CA-MRSA.',
    year: '2014',
  },
  {
    source: 'UpToDate — Techniques for skin abscess drainage',
    detail: 'Técnica de drenagem, ultrassom à beira do leito e uso de mecha ou dreno.',
    year: '2026',
  },
  {
    source: 'UpToDate — Skin abscesses in adults: Treatment',
    detail: 'Sugere antibiótico após a drenagem; aceita não usar em pessoa saudável com abscesso < 2 cm.',
    year: '2026',
  },
  {
    source: 'Sabiston Textbook of Surgery (22ª ed.)',
    detail: 'Leitura de apoio: cap. 35, Primary Soft Tissue Infections.',
    year: '2025',
  },
  {
    source: 'NEJM — Talan et al. (SMX-TMP vs Placebo for Uncomplicated Skin Abscess)',
    detail: 'Benefício adicional de SMX-TMP após drenagem em abscessos > 2 cm em cenários de CA-MRSA.',
    year: '2016',
  },
];

export function evaluateAbscess(input: AbscessDecisionInput): ProtocolConduct {
  const { presentation, size, systemicRisk } = input;

  if (presentation === 'local-alto-risco') {
    return {
      title: 'Avaliação Cirúrgica / Especializada — Alto Risco Anatômico',
      severity: 'urgent',
      primaryAction:
        'Abscessos em áreas críticas (perianal profundo/isquiorretal, triângulo perigoso da face, mão/bainha flexora, pescoço profundo ou peri-implantar/prótese) NÃO devem sofrer drenagem improvisada no consultório sem avaliação especializada.',
      antibioticRecommendation:
        'Iniciar ATB empírico de amplo espectro (incluindo cobertura anti-MRSA e anaeróbios conforme topografia — ex: Clindamicina ou Amoxicilina-Clavulanato; se sepse/internação: Vancomicina + Piperacilina-Tazobactam ou Ceftriaxona + Metronidazol).',
      drainOrPacking: 'Procedimento preferencialmente em centro cirúrgico com analgesia/sedação adequada e controle anatômico.',
      steps: [
        'Avaliar estabilidade hemodinâmica (qSOFA / SIRS) e glicemia capilar.',
        'Coletar exames laboratoriais (hemograma, PCR, creatinina, lactato) se sinais sistêmicos.',
        'Solicitar USG ou TC com contraste se suspeita de extensão profunda ou fístula complexa.',
        'Acionar Cirurgia Geral / Cirurgia da Mão / Proctologia conforme o sítio.',
      ],
      redFlags: [
        'Crepitação, dor desproporcional ao exame, bolhas hemorrágicas ou choque: Fasciíte Necrosante / Síndrome de Fournier — centro cirúrgico IMEDIATO!',
        'Sinais de Kanavel na mão: tenossinovite flexora piogênica = urgência cirúrgica.',
      ],
      followUp: 'Conduta imediata sob supervisão cirúrgica / internação hospitalar.',
      references: ABSCESS_REFS,
    };
  }

  if (presentation === 'sem-flutuacao') {
    return {
      title: 'NÃO Incisar Agora — Tratar como Celulite / Flegmão Inicial',
      controversies: systemicRisk === 'presente' ? ['clindamicina'] : undefined,
      severity: 'attention',
      primaryAction:
        'Sem flutuação palpável ou coleção ao USG POCUS, a incisão não drena pus e aumenta trauma/dor. Iniciar tratamento clínico com calor local + antibiótico e reavaliar.',
      antibioticRecommendation:
        systemicRisk === 'presente'
          ? 'ATB sistêmico imediato com cobertura para S. aureus (incluindo CA-MRSA se purulência/fatores de risco): Sulfametoxazol-Trimetoprima (800/160 mg 12/12h) ou Clindamicina* (300–600 mg 8/8h) ou Cefalexina + SMX-TMP por 5–7 dias. Avaliar via EV se sinais sistêmicos.'
          : 'Cefalexina 500 mg VO 6/6h por 5–7 dias (para celulite não purulenta típica; o guia da Anvisa indica 1 g 6/6h). Associar cobertura anti-MRSA (SMX-TMP ou Clindamicina) se área purulenta ou falha prévia.',
      drainOrPacking: 'Sem indicação de incisão ou dreno neste momento.',
      steps: [
        'Se disponível, realizar USG à beira-leito (POCUS) — detecta coleções profundas não palpáveis e evita drenagem às cegas.',
        'Orientar compressas mornas 3–4x/dia para maturação caso evolua para abscesso.',
        'Demarcar com caneta os limites do eritema para monitorar progressão.',
        'Analgesia adequada e elevação do membro se aplicável.',
      ],
      redFlags: [
        'Progressão rápida além da marcação, febre persistente ou flutuação franca: retornar para drenagem ou ATB EV.',
      ],
      followUp: 'Reavaliação clínica em 24–48 horas.',
      references: ABSCESS_REFS,
    };
  }

  const isLarge = size === 'grande';
  const hasRisk = systemicRisk === 'presente';

  return {
    title: hasRisk
      ? 'Incisão e Drenagem (I&D) + ATB Sistêmico Obrigatório'
      : isLarge
        ? 'Incisão e Drenagem (I&D) + Avaliar ATB e Dreno/Mecha'
        : 'Incisão e Drenagem (I&D) Simples (Padrão-Ouro)',
    severity: hasRisk ? 'urgent' : 'routine',
    controversies: hasRisk ? ['clindamicina'] : undefined,
    primaryAction:
      'Tratamento definitivo é INCISÃO E DRENAGEM (I&D) ampla no ponto de maior flutuação, com quebra de todas as loculações internas.',
    drainOrPacking: isLarge
      ? 'Cavidade > 3–5 cm ou profunda: indicar DRENO DE PENROSE (fixado com ponto na borda da pele) ou MECHA FROUXA de gaze estéril apenas para impedir fechamento precoce do óstio cutâneo (não socar com pressão excessiva). Retirar/reavaliar em 24–48h. Cavidade menor e rasa: sem necessidade rotineira de tamponar.'
      : 'Abscesso pequeno (< 2 cm) bem drenado: NÃO há necessidade rotineira de tamponar com gaze (mais dor sem reduzir recidiva). Manter curativo absorvente e banhos/lavagem local.',
    antibioticRecommendation: hasRisk
      ? 'ATB OBRIGATÓRIO (5–7 dias) cobrindo CA-MRSA: Sulfametoxazol-Trimetoprima 800/160 mg VO 12/12h OU Clindamicina* 300–600 mg VO 8/8h OU Doxiciclina 100 mg VO 12/12h. Se febre alta/taquicardia/SIRS ou celulite muito extensa: internar para ATB EV.'
      : isLarge
        ? 'Em imunocompetente sem sinais sistêmicos, drenagem eficaz é a base; porém em abscessos a partir de 2 cm (especialmente em alta prevalência de CA-MRSA), muitos protocolos associam curso curto (5 dias) de SMX-TMP 800/160 mg 12/12h ou Clindamicina 300 mg 8/8h para reduzir recidiva.'
        : 'Pessoa saudável, com abscesso simples pequeno (< 2 cm), sem celulite extensa nem febre: geralmente NÃO necessita antibiótico sistêmico após drenagem adequada.',
    steps: [
      'Anestesia local em "bloqueio de campo" ao redor do abscesso + infiltração suave no teto (meio ácido reduz ação da lidocaína — respeitar dose máxima).',
      'Incisão linear ou elíptica generosa (lâmina 11 ou 15) seguindo as linhas de tensão da pele (evitar punção minúscula que fecha em horas).',
      'Explorar suavemente e romper septos/loculações com pinça hemostática (Kelly) ou dedo enluvado.',
      'Irrigar copiosamente com SF 0,9% até retorno claro e aplicar curativo absorvente.',
      hasRisk ? 'Considerar coleta de cultura da secreção (swab/aspirado profundo) antes do ATB.' : 'Cultura não obrigatória em abscesso simples de comunidade sem fatores de risco.',
    ],
    redFlags: [
      'Febre persistente > 48h após drenagem, piora do eritema ou dor intensa: reavaliar loja residual não drenada ou resistência bacteriana.',
      'Suspeita de pseudoaneurisma (massa pulsátil em região inguinal/cervical ou usuário de droga EV): JAMAIS incisar sem USG Doppler!',
    ],
    followUp: isLarge
      ? 'Retorno obrigatório em 24–48h para revisar a cavidade e o dreno/mecha, se usados.'
      : 'Reavaliação em 48–72h (ou antes se piora). Orientar higiene local com água e sabonete neutro.',
    references: ABSCESS_REFS,
  };
}

/* ============================================================================
 * MÓDULO C — PROTOCOLO 3: MORDEDURAS DE ANIMAIS & HUMANA (IDSA + MS RAIVA 2022)
 * ========================================================================== */

export type BiteAnimalType = 'cao-observavel' | 'cao-nao-observavel' | 'gato' | 'morcego-silvestre' | 'humana';
export type BiteLocation = 'face' | 'pescoco-mao-pe' | 'tronco-membros';
export type BiteDepth = 'superficial' | 'profunda-multipla';

export interface AnimalBiteInput {
  animal: BiteAnimalType;
  location: BiteLocation;
  depth: BiteDepth;
}

const ANIMAL_BITE_REFS: ClinicalReference[] = [
  {
    source: 'Ministério da Saúde — Guia de Vigilância em Saúde (6ª ed. revisada), vol. 3: Raiva',
    detail: 'Animal silvestre é sempre acidente grave. Não recomenda suturar; se indispensável, pontos isolados e soro 1 hora antes.',
    year: '2024',
  },
  {
    source: 'Revista do Colégio Brasileiro de Cirurgiões — Mordeduras caninas de face e couro cabeludo em crianças (Macedo et al.)',
    detail: '146 crianças operadas em Brasília: fechamento imediato, sem infecção.',
    year: '2016',
  },
  {
    source: 'Revista do Colégio Brasileiro de Cirurgiões — Fechamento primário das mordeduras na face (Macedo e Silva)',
    detail: '42 pacientes, em média 16 horas após a lesão: sem infecção.',
    year: '2000',
  },
  {
    source: 'Ministério da Saúde (Brasil) — Nota Técnica nº 8/2022 (Profilaxia da Raiva Humana)',
    detail: 'Esquema atualizado de 4 doses de vacina antirrábica (dias 0, 3, 7 e 14), observação por 10 dias, indicação e dose máxima de SAR/IGHAR.',
    year: '2022',
  },
  {
    source: 'American Family Physician — Primary Closure of Animal Bites',
    detail: 'Metanálise de ensaios em mordedura de cão: fechamento primário sem aumento claro de infecção em relação a não fechar.',
    year: '2018',
  },
  {
    source: 'Anvisa — Antimicrobianos na Prática Clínica: guia para profissionais da atenção primária',
    detail: 'Mordedura: 3 dias na profilaxia e 5–7 no tratamento; doses e opções na alergia.',
  },
  {
    source: 'IDSA Guidelines — Skin and Soft Tissue Infections (Animal & Human Bites)',
    detail: 'Amoxicilina-Clavulanato de 1ª linha (Pasteurella, Capnocytophaga, Eikenella, anaeróbios) e critérios de não fechamento.',
    year: '2014',
  },
  {
    source: 'UpToDate — Animal bites (dogs, cats, and other mammals): Evaluation and management',
    detail: 'Avaliação, antibiótico e fechamento em mordeduras de mamíferos.',
    year: '2026',
  },
  {
    source: 'UpToDate — Human bites: Evaluation and management',
    detail: 'Avaliação e tratamento das mordeduras humanas.',
    year: '2026',
  },
];

// Mordedura de cão em face: mesma regra para cão observável e não observável
const DOG_FACE_CLOSURE =
  'Em FACE/couro cabeludo (até 8–12h, sem sinais de infecção): após irrigação exaustiva e desbridamento cuidadoso, o fechamento primário pode ser considerado, inclusive em lacerações profundas. Laceração extensa, perda de tecido, lesão de pálpebra, nariz, orelha, lábio, nervo facial ou ducto parotídeo: avaliação da Cirurgia Plástica/Bucomaxilofacial. Perfuração puntiforme, tecido esmagado, infecção ou evolução mais longa: não fechar sem avaliação especializada. ATENÇÃO: o Ministério da Saúde não recomenda suturar mordeduras; se for indispensável, apenas aproximar as bordas com pontos isolados.';

export function evaluateAnimalBite(input: AnimalBiteInput): ProtocolConduct {
  const { animal, location, depth } = input;
  const isFace = location === 'face';
  const isCriticalSite = isFace || location === 'pescoco-mao-pe';
  const isSevereAccident = isCriticalSite || depth === 'profunda-multipla' || animal === 'morcego-silvestre';

  // 1. MORCEGO OU ANIMAL SILVESTRE
  if (animal === 'morcego-silvestre') {
    return {
      title: 'Acidente GRAVE — Vacina Antirrábica + SAR/IGHAR + NÃO Suturar',
      controversies: ['soro-antirrabico'],
      severity: 'urgent',
      primaryAction:
        'Qualquer mordedura, arranhadura ou lambedura por MORCEGO (ou animal silvestre: macaco, raposa, sagui, guaxinim) é SEMPRE acidente GRAVE. Lavar exaustivamente com água e sabão, NÃO fechar primariamente e iniciar profilaxia antirrábica completa imediata.',
      drainOrPacking:
        'PROFILAXIA ANTIRRÁBICA (MS 2022): Vacina antirrábica 4 doses (dias 0, 3, 7 e 14) + Soro Antirrábico (SAR 40 UI/kg, máx. 3.000 UI*) ou Imunoglobulina Humana Antirrábica (IGHAR 20 UI/kg, máx. 1.500 UI*) — infiltrar o máximo possível ao redor da ferida! Notificação compulsória SINAN.',
      antibioticRecommendation:
        'Amoxicilina-Clavulanato 500/125 mg VO 8/8h (alternativa: 875/125 mg 12/12h) por 3–5 dias se ainda não houver infecção, ou 5–7 dias se houver (alergia: Doxiciclina 100 mg 12/12h + Metronidazol 400 mg 8/8h). Checar Profilaxia Antitetânica (ferimento de alto risco).',
      steps: [
        'Lavar imediatamente e exaustivamente com água corrente e sabão/detergente neutro por vários minutos (medida mais eficaz contra o vírus rábico).',
        'Irrigar com SF 0,9% e deixar ferida aberta (segunda intenção).',
        'Infiltrar SAR ou IGHAR na região da ferida; se restar volume, aplicar IM em grupo muscular diferente da vacina.',
        'Preencher ficha de notificação compulsória (SINAN) e orientar retorno nos dias 3, 7 e 14.',
      ],
      redFlags: [
        'Não atrasar início do soro/vacina aguardando captura do animal silvestre.',
        'Sinais de infecção local em 24–48h exigem reavaliação imediata.',
      ],
      followUp: 'Retorno obrigatório em 24–48h para revisão da ferida e adesão às doses dos dias 3, 7 e 14.',
      references: ANIMAL_BITE_REFS,
    };
  }

  // 2. MORDEDURA HUMANA
  if (animal === 'humana') {
    return {
      title: 'Mordedura Humana — NÃO Suturar + ATB Obrigatório + Checar Sorologias',
      severity: 'urgent',
      primaryAction:
        'Altíssima carga polimicrobiana (Eikenella corrodens, S. aureus, anaeróbios). NÃO suturar primariamente (especialmente em mão / "fight bite" sobre articulação MCF).',
      drainOrPacking:
        'RAIVA: Não há indicação de profilaxia antirrábica em mordedura humana. AVALIAR risco de Hepatite B (vacina/IGHAHB se não imunizado) e HIV (PEP se exposição a sangue visível) + Profilaxia Antitetânica.',
      antibioticRecommendation:
        'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 500/125 mg VO 8/8h (alternativa: 875/125 mg 12/12h) por 3–5 dias se ainda não houver infecção, ou 5–7 dias se houver (alérgicos: Clindamicina + Ciprofloxacino ou Doxiciclina + Metronidazol).',
      steps: [
        'Irrigação copiosa com SF 0,9% sob pressão e desbridamento de tecido desvitalizado.',
        'Em "fight bite" (dorso da mão/MCF): solicitar RX para descartar fratura ou fragmento dentário e avaliar lesão de cápsula articular/tendão extensor.',
        'Manter ferida aberta com curativo estéril e elevar o membro.',
        'Checar profilaxia antitetânica (alto risco).',
      ],
      redFlags: [
        'Dor à mobilização passiva do dedo, edema fusiforme ou secreção purulenta: artrite séptica / tenossinovite = internação + Ampicilina-Sulbactam EV + Cirurgia da Mão.',
      ],
      followUp: 'Reavaliação obrigatória em 24–48 horas.',
      references: ANIMAL_BITE_REFS,
    };
  }

  // 3. GATO (alto risco de Pasteurella multocida + puntiforme profunda)
  if (animal === 'gato') {
    return {
      title: 'Mordedura de Gato — NÃO Suturar + ATB Obrigatório + Avaliar Raiva',
      severity: 'urgent',
      primaryAction:
        'Dentes finos e longos do gato inoculam Pasteurella multocida profundamente (taxa de infecção > 50% se fechada). NÃO suturar feridas puntiformes! Lavar exaustivamente e iniciar ATB precoce.',
      drainOrPacking: isSevereAccident
        ? 'RAIVA (MS 2022 — Acidente GRAVE): Se gato passível de observação por 10 dias (sadio, domiciliado) → observar 10 dias (se adoecer/morrer/sumir, iniciar vacina 4 doses + SAR/IGHAR). Se gato NÃO observável/desconhecido → iniciar IMEDIATAMENTE Vacina (dias 0, 3, 7 e 14) + SAR/IGHAR!'
        : 'RAIVA (MS 2022 — Acidente LEVE): Se gato observável por 10 dias → apenas observar 10 dias. Se gato desaparecido/morto/não observável → Vacina antirrábica 4 doses (dias 0, 3, 7 e 14), sem necessidade de soro.',
      antibioticRecommendation:
        'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 500/125 mg VO 8/8h (alternativa: 875/125 mg 12/12h) por 3–5 dias se ainda não houver infecção, ou 5–7 dias se houver (cobre Pasteurella multocida; NUNCA usar Cefalexina ou Clindamicina isoladas pois NÃO cobrem Pasteurella!). Alergia: Doxiciclina 100 mg 12/12h.',
      steps: [
        'Lavar exaustivamente com água e sabão + irrigação sob pressão com SF 0,9%.',
        'Manter ferida aberta (segunda intenção) e elevar o membro se mão/braço.',
        'Checar Profilaxia Antitetânica (ferimento de alto risco) e notificar SINAN.',
      ],
      redFlags: [
        'Infecção por Pasteurella evolui muito rápido (eritema, dor intensa e calor em < 12–24h!).',
        'Mordedura próxima à articulação ou bainha tendínea na mão: vigilância rigorosa para tenossinovite.',
      ],
      followUp: 'Reavaliação obrigatória em 24 horas.',
      references: ANIMAL_BITE_REFS,
    };
  }

  // 4. CÃO OBSERVÁVEL (sadio, domiciliado, passível de observação por 10 dias)
  if (animal === 'cao-observavel') {
    return {
      title: isFace
        ? 'Cão Observável (Face) — Observar 10 Dias + Avaliar Fechamento Primário + ATB'
        : 'Cão Observável — Observar 10 Dias + Segunda Intenção' + (isSevereAccident ? ' + ATB' : ''),
      severity: isSevereAccident ? 'attention' : 'routine',
      primaryAction: isFace
        ? DOG_FACE_CLOSURE
        : 'Realizar lavagem exaustiva com água/sabão + SF 0,9%, desbridar tecido desvitalizado e manter aberto (segunda intenção) — especialmente em mãos, pés ou ferimentos profundos.',
      drainOrPacking:
        'RAIVA (MS 2022): Cão sadio e passível de observação por 10 dias → NÃO iniciar vacina/soro agora; observar o animal por 10 dias. Se o animal morrer, desaparecer ou apresentar sinais de raiva, iniciar imediatamente esquema antirrábico (vacina + SAR/IGHAR se acidente grave). Notificar SINAN.',
      antibioticRecommendation: isSevereAccident
        ? 'ATB RECOMENDADO (face, mão, pé ou ferimento profundo/esmagado): Amoxicilina-Clavulanato 500/125 mg VO 8/8h (alternativa: 875/125 mg 12/12h) por 3–5 dias se ainda não houver infecção, ou 5–7 dias se houver (alergia: Doxiciclina + Metronidazol).'
        : 'Ferimento superficial em tronco/membros em paciente imunocompetente: ATB profilático não é obrigatório de rotina; indicar Amoxicilina-Clavulanato se DM, imunossupressão, edema ou sinais inflamatórios.',
      steps: [
        'Lavar imediatamente com água e sabão + irrigação com SF 0,9% sob pressão (mínimo 250–500 mL).',
        'Desbridar bordas esmagadas/desvitalizadas e remover corpos estranhos.',
        'Atualizar Profilaxia Antitetânica (aba Calculadoras).',
        'Orientar o paciente sobre a observação do cão por 10 dias e preencher ficha SINAN.',
      ],
      redFlags: [
        'Em paciente asplênico, cirrótico ou imunodeprimido: risco de sepse fulminante por Capnocytophaga canimorsus — ATB obrigatório sempre!',
      ],
      followUp: 'Reavaliação em 24–48h para inspecionar sinais de infecção.',
      references: ANIMAL_BITE_REFS,
    };
  }

  // 5. CÃO NÃO OBSERVÁVEL / DESCONHECIDO / MORTO / SUSPEITO DE RAIVA
  return {
    title: isSevereAccident
      ? 'Cão Não Observável (GRAVE) — Vacina (4 Doses) + SAR/IGHAR + ATB'
      : 'Cão Não Observável (LEVE) — Vacina Antirrábica (4 Doses) + Limpeza',
    controversies: isSevereAccident ? ['soro-antirrabico'] : undefined,
    severity: 'urgent',
    primaryAction: isFace
      ? 'Lavar imediatamente com água e sabão. Se a sutura for indispensável, infiltrar SAR/IGHAR na ferida 1 HORA ANTES de suturar. ' + DOG_FACE_CLOSURE
      : 'Lavar imediatamente com água e sabão + irrigação copiosa com SF 0,9%. Evitar fechamento primário.',
    drainOrPacking: isSevereAccident
      ? 'RAIVA (MS 2022 — Acidente GRAVE): Iniciar IMEDIATAMENTE Vacina antirrábica 4 doses (dias 0, 3, 7 e 14) + SAR (40 UI/kg, máx. 3.000 UI*) ou IGHAR (20 UI/kg, máx. 1.500 UI*) infiltrado dentro e ao redor da ferida. Notificação compulsória SINAN.'
      : 'RAIVA (MS 2022 — Acidente LEVE): Iniciar Vacina antirrábica 4 doses (dias 0, 3, 7 e 14), sem necessidade de soro. Notificação compulsória SINAN.',
    antibioticRecommendation: isSevereAccident
      ? 'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 500/125 mg VO 8/8h (alternativa: 875/125 mg 12/12h) por 3–5 dias se ainda não houver infecção, ou 5–7 dias se houver (alergia: Doxiciclina + Metronidazol).'
      : 'Considerar Amoxicilina-Clavulanato 500/125 mg 8/8h (alternativa: 875/125 mg 12/12h) por 3–5 dias se comorbidades (DM, imunossupressão) ou contaminação moderada.',
    steps: [
      'Lavagem exaustiva com água e sabão + irrigação sob pressão com SF 0,9%.',
      isSevereAccident
        ? 'Infiltrar SAR/IGHAR nas bordas da ferida, 1 hora antes de qualquer sutura; aplicar vacina em grupo muscular diferente.'
        : 'Aplicar 1ª dose da vacina antirrábica (dia 0) e agendar dias 3, 7 e 14.',
      'Checar Profilaxia Antitetânica (ferimento de alto risco).',
      'Preencher ficha de notificação compulsória (SINAN).',
    ],
    redFlags: [
      'Nunca aplicar vacina e soro/imunoglobulina na mesma seringa ou no mesmo membro.',
      'Sinais de celulite, febre ou pus em 24–48h: retornar imediatamente.',
    ],
    followUp: 'Retorno em 24–48h para revisão local e acompanhamento das doses nos dias 3, 7 e 14.',
    references: ANIMAL_BITE_REFS,
  };
}

/* ============================================================================
 * MÓDULO D — CALCULADORA 1: ANESTÉSICOS LOCAIS
 * ========================================================================== */

const ANESTHETIC_REFS: ClinicalReference[] = [
  {
    source: 'Bula do Xylestesin (lidocaína, Cristália)',
    detail: 'Adultos: 4,5 mg/kg (até 300 mg) sem epinefrina e 7 mg/kg (até 500 mg) com epinefrina.',
    year: 'consulta 2026',
  },
  {
    source: 'Bula da Neocaína (bupivacaína, Cristália)',
    detail: 'Com ou sem vasoconstritor: 2 mg/kg em 4 horas, até 150 mg em adultos. Limite usado nesta calculadora.',
    year: 'consulta 2026',
  },
  {
    source: 'ABCD Arquivos Brasileiros de Cirurgia Digestiva — Lipídeos nas intoxicações por anestésicos locais (Udelsmann et al.)',
    detail: 'Emulsão lipídica 20%: bolus de 1,5 mL/kg e infusão de 0,25 mL/kg/min.',
    year: '2012',
  },
  {
    source: 'ASRA Practice Advisory on Local Anesthetic Systemic Toxicity (LAST)',
    detail: 'Reconhecimento precoce e tratamento da toxicidade sistêmica.',
    year: '2020',
  },
  {
    source: 'CMAJ — Local anesthetic systemic toxicity',
    detail: 'Emulsão lipídica 20%: bolus de 1,5 mL/kg seguido de infusão de 0,25 mL/kg/min na intoxicação grave.',
    year: '2022',
  },
  {
    source: 'Bula da lidocaína (Xylocaine, FDA)',
    detail: 'Dose máxima em adultos: 4,5 mg/kg (até 300 mg) sem epinefrina e 7 mg/kg (até 500 mg) com epinefrina.',
    year: '2026',
  },
  {
    source: 'UpToDate — Subcutaneous infiltration of local anesthetics',
    detail: 'Comparação dos anestésicos infiltrados e técnica de infiltração.',
    year: '2026',
  },
  {
    source: 'UpToDate — Local anesthetic systemic toxicity',
    detail: 'Prevenção, quadro clínico e resgate lipídico.',
    year: '2026',
  },
  {
    source: 'Sabiston Textbook of Surgery (22ª ed.)',
    detail: 'Leitura de apoio: cap. 20, Anesthesiology Principles, Pain Management, and Sedation.',
    year: '2025',
  },
];

/** Arredonda SEMPRE para baixo: dose máxima nunca pode ser exibida acima do limite. */
export function floorTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.floor(value * factor + 1e-6) / factor;
}

export const ANESTHETIC_DRUGS: AnestheticDrug[] = [
  {
    id: 'lido-sem-vaso',
    name: 'Lidocaína s/ Vasoconstritor',
    shortName: 'Lidocaína s/ vaso',
    hasVasoconstrictor: false,
    maxMgPerKg: 4.5,
    absoluteMaxMg: 300,
    concentrations: [
      { label: '0,5% (5 mg/mL)', percent: 0.5, mgPerMl: 5 },
      { label: '1% (10 mg/mL)', percent: 1, mgPerMl: 10 },
      { label: '2% (20 mg/mL)', percent: 2, mgPerMl: 20 },
    ],
    defaultConcentrationPercent: 2,
    onsetMinutes: '2–5 min',
    durationHours: '0,5–2 h',
    clinicalNote: 'Preferir quando houver dúvida vascular em extremidades, fenômeno de Raynaud ou contraindicação à adrenalina.',
    references: ANESTHETIC_REFS,
  },
  {
    id: 'lido-com-vaso',
    name: 'Lidocaína c/ Vasoconstritor',
    shortName: 'Lidocaína c/ vaso',
    hasVasoconstrictor: true,
    maxMgPerKg: 7.0,
    absoluteMaxMg: 500,
    concentrations: [
      { label: '0,5% (5 mg/mL)', percent: 0.5, mgPerMl: 5 },
      { label: '1% (10 mg/mL)', percent: 1, mgPerMl: 10 },
      { label: '2% (20 mg/mL)', percent: 2, mgPerMl: 20 },
    ],
    defaultConcentrationPercent: 2,
    onsetMinutes: '2–5 min',
    durationHours: '2–4 h',
    clinicalNote: 'Excelente hemostasia em couro cabeludo, face e tronco; reduz absorção sistêmica e prolonga analgesia.',
    references: ANESTHETIC_REFS,
  },
  {
    id: 'bupi-sem-vaso',
    name: 'Bupivacaína s/ Vasoconstritor',
    shortName: 'Bupivacaína s/ vaso',
    hasVasoconstrictor: false,
    maxMgPerKg: 2.0,
    absoluteMaxMg: 150,
    concentrations: [
      { label: '0,25% (2,5 mg/mL)', percent: 0.25, mgPerMl: 2.5 },
      { label: '0,5% (5 mg/mL)', percent: 0.5, mgPerMl: 5 },
    ],
    defaultConcentrationPercent: 0.5,
    onsetMinutes: '5–10 min',
    durationHours: '2–4 h',
    clinicalNote: 'Limite para um período de 4 horas (bula brasileira). Maior cardiotoxicidade em injeção intravascular acidental — aspirar SEMPRE antes de injetar.',
    references: ANESTHETIC_REFS,
  },
  {
    id: 'bupi-com-vaso',
    name: 'Bupivacaína c/ Vasoconstritor',
    shortName: 'Bupivacaína c/ vaso',
    hasVasoconstrictor: true,
    maxMgPerKg: 2.0,
    absoluteMaxMg: 150,
    concentrations: [
      { label: '0,25% (2,5 mg/mL)', percent: 0.25, mgPerMl: 2.5 },
      { label: '0,5% (5 mg/mL)', percent: 0.5, mgPerMl: 5 },
    ],
    defaultConcentrationPercent: 0.5,
    onsetMinutes: '5–10 min',
    durationHours: '4–8 h',
    clinicalNote: 'Limite para um período de 4 horas (bula brasileira): o vasoconstritor NÃO aumenta a dose máxima. Analgesia prolongada ideal para procedimentos mais longos e bloqueios regionais. Aspirar sempre antes de injetar.',
    references: ANESTHETIC_REFS,
  },
];

/* ============================================================================
 * MÓDULO D — CALCULADORA 2: PROFILAXIA ANTITETÂNICA (MS / PNI BRASIL)
 * ========================================================================== */

export type TetanusVaccinationHistory = 'lt-3-or-unknown' | 'gte-3';
export type TetanusLastDose = 'lt-5y' | '5-10y' | 'gt-10y';
export type TetanusWoundRisk = 'low' | 'high';

export interface TetanusResult {
  vaccineNeeded: boolean;
  vaccineAction: string;
  immunoglobulinNeeded: boolean;
  immunoglobulinAction: string;
  severity: 'routine' | 'attention' | 'urgent';
  clinicalNotes: string[];
  references: ClinicalReference[];
}

const TETANUS_REFS: ClinicalReference[] = [
  {
    source: 'Ministério da Saúde — Guia de Vigilância em Saúde (6ª ed. revisada), vol. 1: Tétano',
    detail: 'Quadro 4: vacina e soro conforme o ferimento e as doses prévias. Dose profilática: SAT 5.000 UI ou IGHAT 250 UI.',
    year: '2024',
  },
  {
    source: 'Programa Nacional de Imunizações (PNI / MS)',
    detail: 'Manual de Normas e Procedimentos para Vacinação — intervalos de reforço (5 anos alto risco / 10 anos rotina).',
    year: '2024',
  },
  {
    source: 'UpToDate — Tetanus-diphtheria toxoid vaccination in adults',
    detail: 'Vacina conforme doses prévias; imunoglobulina 250 UI em ferida de risco com menos de 3 doses. Referência dos EUA: no Brasil, seguir o PNI.',
    year: '2025',
  },
];

export function evaluateTetanusProphylaxis(
  history: TetanusVaccinationHistory,
  lastDose: TetanusLastDose,
  woundRisk: TetanusWoundRisk
): TetanusResult {
  if (history === 'lt-3-or-unknown') {
    if (woundRisk === 'low') {
      return {
        vaccineNeeded: true,
        vaccineAction: 'SIM — Aplicar 1 dose de dT (ou dTpa em gestantes) e orientar completar esquema de 3 doses (0, 2 e 6 meses).',
        immunoglobulinNeeded: false,
        immunoglobulinAction: 'NÃO indicado para ferimentos limpos/superficiais de baixo risco.',
        severity: 'attention',
        clinicalNotes: [
          'Limpeza cuidadosa da ferida com água/SF 0,9% e remoção de eventuais corpos estranhos.',
          'Registrar vacina no cartão e orientar retorno à UBS para completar as 3 doses.',
        ],
        references: TETANUS_REFS,
      };
    }

    return {
      vaccineNeeded: true,
      vaccineAction: 'SIM — Aplicar 1 dose de dT (iniciar/completar esquema de 3 doses na UBS).',
      immunoglobulinNeeded: true,
      immunoglobulinAction:
        'SIM — Aplicar IGHAT 250 UI IM (preferencial) OU SAT 5.000 UI IM (após avaliação de hipersensibilidade) em GRUPO MUSCULAR DIFERENTE da vacina!',
      severity: 'urgent',
      clinicalNotes: [
        'NUNCA aplicar a vacina e a IGHAT/SAT na mesma seringa ou no mesmo membro (neutralização cruzada).',
        'Ferimentos de alto risco: profundos, sujos/terra/fezes, necrose, queimaduras, fraturas expostas, mordeduras ou armas.',
        'Desbridamento cirúrgico adequado é parte essencial da profilaxia antitetânica.',
      ],
      references: TETANUS_REFS,
    };
  }

  if (lastDose === 'lt-5y') {
    return {
      vaccineNeeded: false,
      vaccineAction: 'NÃO necessária — paciente imunizado (< 5 anos da última dose).',
      immunoglobulinNeeded: false,
      immunoglobulinAction: 'NÃO indicada.',
      severity: 'routine',
      clinicalNotes: [
        'Realizar limpeza rigorosa e cuidados locais com a ferida.',
        'Somente reavaliar IGHAT em situações excepcionais de imunodepressão grave (ex: HIV avançado/quimioterapia) em ferimento de altíssimo risco.',
      ],
      references: TETANUS_REFS,
    };
  }

  if (lastDose === '5-10y') {
    if (woundRisk === 'low') {
      return {
        vaccineNeeded: false,
        vaccineAction: 'NÃO necessária — em ferimento de baixo risco, reforço é indicado apenas após 10 anos.',
        immunoglobulinNeeded: false,
        immunoglobulinAction: 'NÃO indicada.',
        severity: 'routine',
        clinicalNotes: [
          'Orientar que o próximo reforço de rotina da dT ocorrerá ao completar 10 anos da última dose.',
        ],
        references: TETANUS_REFS,
      };
    }

    return {
      vaccineNeeded: true,
      vaccineAction: 'SIM — Aplicar 1 dose de reforço de dT (em ferimento de alto risco, antecipa-se o reforço se > 5 anos).',
      immunoglobulinNeeded: false,
      immunoglobulinAction: 'NÃO indicada de rotina (exceto se paciente gravemente imunodeprimido, desnutrido grave ou idoso frágil sem certeza vacinal -> avaliar IGHAT 250 UI IM).',
      severity: 'attention',
      clinicalNotes: [
        'Protocolo Ministério da Saúde (PNI): reforço vacinal antecipa-se para 5 anos em ferimentos de alto risco.',
        'Em gestantes com ≥ 20 semanas, preferir dTpa se ainda não recebeu nesta gestação.',
      ],
      references: TETANUS_REFS,
    };
  }

  if (woundRisk === 'low') {
    return {
      vaccineNeeded: true,
      vaccineAction: 'SIM — Aplicar 1 dose de reforço de dT (intervalo > 10 anos vencido).',
      immunoglobulinNeeded: false,
      immunoglobulinAction: 'NÃO indicada.',
      severity: 'attention',
      clinicalNotes: [
        'Reforço vacinal atualiza a proteção por mais 10 anos (ou 5 anos para ferimentos de alto risco).',
      ],
      references: TETANUS_REFS,
    };
  }

  return {
    vaccineNeeded: true,
    vaccineAction: 'SIM — Aplicar 1 dose de reforço de dT imediatamente.',
    immunoglobulinNeeded: false,
    immunoglobulinAction:
      'NÃO de rotina se ≥ 3 doses forem COMPROVADAS. ATENÇÃO: se paciente imunodeprimido, idoso frágil, desnutrido grave OU dúvida sobre o comprovante das 3 doses, associar IGHAT 250 UI IM (ou SAT 5.000 UI IM) em membro oposto.',
    severity: 'attention',
    clinicalNotes: [
      'Pelo Guia de Vigilância em Saúde (MS), pacientes com esquema básico completo (≥ 3 doses) respondem rapidamente ao reforço da vacina.',
      'Na dúvida sobre a veracidade do histórico vacinal em ferimento muito contaminado, trate como esquema incompleto (dT + IGHAT/SAT).',
    ],
    references: TETANUS_REFS,
  };
}
