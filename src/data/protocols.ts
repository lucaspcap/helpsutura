import type { AnestheticDrug, ClinicalReference, ProtocolConduct } from './types';

/* ============================================================================
 * MÓDULO C — PROTOCOLO 1: FECHAMENTO DE FERIMENTOS
 * ========================================================================== */

export type WoundContamination = 'limpo' | 'contaminado' | 'mordedura';
export type WoundLocation = 'face-couro' | 'outras-areas';
export type WoundTime = 'lt-8h' | '8-24h' | 'gt-24h';

export interface WoundDecisionInput {
  contamination: WoundContamination;
  location: WoundLocation;
  time: WoundTime;
}

const WOUND_REFS_BASE: ClinicalReference[] = [
  {
    source: 'UpToDate — Minor wound evaluation and preparation for closure',
    detail: 'Janela de fechamento primário (face até 24h vs. demais áreas), irrigação com SF 0,9% e fechamento retardado.',
    year: '2024',
  },
  {
    source: "Tintinalli's Emergency Medicine (9ª ed.)",
    detail: 'Cap. 40: Wound Preparation and Closure — critérios de contaminação e segunda intenção.',
    year: '2020',
  },
];

const BITE_REFS: ClinicalReference[] = [
  {
    source: 'IDSA Guidelines — Diagnosis and Management of Skin and Soft Tissue Infections',
    detail: 'Mordeduras animais e humanas: contraindicação ao fechamento em mãos/gato/humana e Amoxicilina-Clavulanato de 1ª linha.',
    year: '2014 / rev. 2024',
  },
  {
    source: 'Ministério da Saúde (Brasil) — Nota Técnica Profilaxia da Raiva Humana',
    detail: 'Avaliação obrigatória de profilaxia antirrábica e antitetânica em mordeduras.',
    year: '2022',
  },
];

export function evaluateWoundClosure(input: WoundDecisionInput): ProtocolConduct {
  const { contamination, location, time } = input;
  const isFace = location === 'face-couro';

  // 1. MORDEDURAS (cão, gato ou humana)
  if (contamination === 'mordedura') {
    if (isFace && time === 'lt-8h') {
      return {
        title: 'Avaliar Fechamento Primário Criterioso + ATB Profilático',
        severity: 'attention',
        primaryAction:
          'Em FACE (mordedura de cão limpa, < 8–12h, sem sinais de infecção): fechamento primário pode ser realizado após irrigação exaustiva e desbridamento cuidadoso. Se mordedura HUMANA ou de GATO puntiforme: evitar fechamento hermético (ou discutir com Cirurgia Plástica).',
        antibioticRecommendation:
          'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 875/125 mg VO 12/12h por 5–7 dias (alergia à penicilina: Doxiciclina 100 mg 12/12h + Metronidazol 400 mg 8/8h ou Clindamicina + Ciprofloxacino).',
        steps: [
          'Irrigação copiosa com SF 0,9% sob pressão (mínimo 250–500 mL) — reduz drasticamente a carga bacteriana.',
          'Desbridamento econômico de tecidos desvitalizados.',
          'Evitar pontos profundos absorvíveis em excesso (atuam como corpo estranho).',
          'Checar obrigatoriamente Profilaxia Antitetânica e Antirrábica (protocolo MS).',
        ],
        redFlags: [
          'Ferimento puntiforme profundo (especialmente gato): NÃO suturar.',
          'Qualquer sinal flogístico já instalado (eritema, secreção purulenta, calor): deixar aberto.',
          'Reavaliação obrigatória em 24–48 horas.',
        ],
        followUp: 'Retorno obrigatório em 24–48h para vigilância precoce de infecção.',
        references: BITE_REFS,
      };
    }

    return {
      title: 'Fechamento por Segunda Intenção (NÃO Suturar) + ATB',
      severity: 'urgent',
      primaryAction:
        'NÃO realizar fechamento primário. Mordeduras em extremidades/mãos/pés, mordedura humana ("fight bite"), mordedura de gato ou evolução > 8h possuem altíssima taxa de infecção.',
      antibioticRecommendation:
        'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 875/125 mg VO 12/12h por 5–7 dias (estender para 7–10 dias se sinais iniciais de infecção).',
      steps: [
        'Irrigação vigorosa sob pressão com SF 0,9% e limpeza mecânica cuidadosa.',
        'Desbridar bordas necróticas/desvitalizadas; manter ferida aberta com curativo estéril.',
        'Elevar o membro afetado e imobilizar se envolver mão/articulação.',
        'Atualizar Profilaxia Antitetânica e avaliar Profilaxia Antirrábica (notificação SINAN).',
      ],
      redFlags: [
        'Mordedura sobre articulação MCF ("fight bite"): solicitar RX (dente/fratura) e descartar artrite séptica/tenossinovite.',
        'Sinais sistêmicos, linfangite ou comprometimento articular: internação + ATB EV (Ampicilina-Sulbactam) + Cirurgia.',
      ],
      followUp: 'Reavaliação em 24–48h. Se evolução limpa após 3–5 dias, pode-se considerar fechamento primário retardado.',
      references: BITE_REFS,
    };
  }

  // 2. FERIMENTO LIMPO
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

    if (time === '8-24h') {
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

  // 3. FERIMENTO CONTAMINADO
  if (time === 'lt-8h') {
    if (isFace) {
      return {
        title: 'Limpeza Exaustiva + Fechamento Primário Criterioso (ou Retardado)',
        severity: 'attention',
        primaryAction:
          'Na face/couro cabeludo < 8h: após irrigação abundante e remoção completa de detritos/corpos estranhos, fechamento primário com pontos simples é frequentemente viável pela alta vascularização. Se contaminação grosseira persistente, deixar para fechamento retardado.',
        antibioticRecommendation:
          'Considerar ATB profilático por 5 dias se contaminação pesada (terra/fezes/cavidade oral) ou comorbidades: Amoxicilina-Clavulanato 875/125 mg 12/12h ou Cefalexina 500 mg 6/6h.',
        steps: [
          'Irrigação de alto volume com SF 0,9% (mínimo 500 mL) + remoção cuidadosa de resíduos (evitar tatuagem traumática por asfalto!).',
          'Desbridar tecidos claramente inviáveis preservando ao máximo estruturas nobres.',
          'Fechar sem tensão excessiva, evitando múltiplos fios absorvíveis profundos.',
          'Profilaxia antitetânica obrigatória (ferimento de ALTO RISCO).',
        ],
        redFlags: [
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
        'Indicar ATB conforme mecanismo: contaminação comum -> Cefalexina 500 mg 6/6h ou Amoxicilina-Clavulanato 875/125 mg 12/12h por 5–7 dias. Água doce/salobra ou solo pesado -> ampliar cobertura conforme protocolo institucional.',
      steps: [
        'Irrigação abundante com SF 0,9% sob pressão + remoção de todos os detritos.',
        'Desbridar bordas esmagadas/desvitalizadas.',
        'Curativo estéril absorvente; reavaliar em 3–5 dias para possível fechamento secundário se tecido de granulação limpo.',
        'Profilaxia antitetânica OBRIGATÓRIA (ferimento de ALTO RISCO — checar dT + SAT/IGHAT).',
      ],
      redFlags: [
        'Fratura exposta, exposição tendínea/articular ou esmagamento grave: ortopedia/cirurgia + ATB EV imediato.',
        'Dor desproporcional, crepitação ou necrose rápida: suspeitar infecção necrosante!',
      ],
      followUp: 'Reavaliação em 48h e programação de fechamento retardado no 3º–5º dia se limpa.',
      references: WOUND_REFS_BASE,
    };
  }

  // Contaminado 8–24h ou > 24h
  return {
    title: 'NÃO Suturar — Segunda Intenção + Desbridamento + Avaliar ATB',
    severity: 'urgent',
    primaryAction:
      'Contraindicação formal ao fechamento primário. Ferimento contaminado com > 8h apresenta altíssimo risco de abscesso, deiscência e celulite se fechado.',
    antibioticRecommendation:
      'ATB altamente recomendado se sinais flogísticos, contaminação grosseira, extremidades (mão/pé) ou comorbidades: Amoxicilina-Clavulanato 875/125 mg 12/12h (ou Cefalexina + Metronidazol se anaeróbios) por 5–7 dias.',
    steps: [
      'Irrigação copiosa com SF 0,9% e desbridamento de tecido desvitalizado.',
      'Manter ferida aberta com curativo diário (cicatrização por segunda intenção).',
      'Profilaxia antitetânica OBRIGATÓRIA (ferimento de ALTO RISCO).',
    ],
    redFlags: [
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
    source: 'IDSA Practice Guidelines — Skin and Soft Tissue Infections (Stevens et al., CID)',
    detail: 'I&D como terapia primária, critérios de ATB sistêmico (SIRS, imunossupressão, celulite extensa) e cobertura CA-MRSA.',
    year: '2014 / rev. 2024',
  },
  {
    source: 'UpToDate — Techniques for skin abscess drainage',
    detail: 'Evidência contra tamponamento rotineiro com gaze em abscessos pequenos/simples e uso de USG POCUS.',
    year: '2024',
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
      severity: 'attention',
      primaryAction:
        'Sem flutuação palpável ou coleção ao USG POCUS, a incisão não drena pus e aumenta trauma/dor. Iniciar tratamento clínico com calor local + antibiótico e reavaliar.',
      antibioticRecommendation:
        systemicRisk === 'presente'
          ? 'ATB sistêmico imediato com cobertura para S. aureus (incluindo CA-MRSA se purulência/fatores de risco): Sulfametoxazol-Trimetoprima (800/160 mg 12/12h) ou Clindamicina (300–600 mg 8/8h) ou Cefalexina + SMX-TMP por 5–7 dias. Avaliar via EV se sinais sistêmicos.'
          : 'Cefalexina 500 mg VO 6/6h por 5–7 dias (para celulite não purulenta típica). Associar cobertura anti-MRSA (SMX-TMP ou Clindamicina) se área purulenta ou falha prévia.',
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
        ? 'Incisão e Drenagem (I&D) + Dreno/Mecha + Avaliar ATB'
        : 'Incisão e Drenagem (I&D) Simples (Padrão-Ouro)',
    severity: hasRisk ? 'urgent' : 'routine',
    primaryAction:
      'Tratamento definitivo é INCISÃO E DRENAGEM (I&D) ampla no ponto de maior flutuação, com quebra de todas as loculações internas.',
    drainOrPacking: isLarge
      ? 'Cavidade > 3–5 cm ou profunda: indicar DRENO DE PENROSE (fixado com ponto na borda da pele) ou MECHA FROUXA de gaze estéril apenas para impedir fechamento precoce do óstio cutâneo (não socar com pressão excessiva). Retirar/reavaliar em 24–48h.'
      : 'Abscesso pequeno (< 2–3 cm) bem drenado: NÃO há necessidade rotineira de tamponar com gaze (mais dor sem reduzir recidiva). Manter curativo absorvente e banhos/lavagem local.',
    antibioticRecommendation: hasRisk
      ? 'ATB OBRIGATÓRIO (5–7 dias) cobrindo CA-MRSA: Sulfametoxazol-Trimetoprima 800/160 mg VO 12/12h OU Clindamicina 300–600 mg VO 8/8h OU Doxiciclina 100 mg VO 12/12h. Se febre alta/taquicardia/SIRS ou celulite muito extensa: internar para ATB EV.'
      : isLarge
        ? 'Em imunocompetente sem sinais sistêmicos, drenagem eficaz é a base; porém em abscessos > 2–3 cm (especialmente em alta prevalência de CA-MRSA), muitos protocolos associam curso curto (5 dias) de SMX-TMP 800/160 mg 12/12h ou Clindamicina 300 mg 8/8h para reduzir recidiva.'
        : 'Imunocompetente, abscesso simples pequeno (< 2–3 cm), sem celulite extensa nem febre: geralmente NÃO necessita antibiótico sistêmico após drenagem adequada.',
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
      ? 'Retorno obrigatório em 24–48h para revisão do dreno de Penrose / retirada de mecha.'
      : 'Reavaliação em 48–72h (ou antes se piora). Orientar higiene local com água e sabonete neutro.',
    references: ABSCESS_REFS,
  };
}

/* ============================================================================
 * MÓDULO C — PROTOCOLO 3: MORDEDURAS DE ANIMAIS & HUMANA (IDSA + MS RAIVA 2022)
 * ========================================================================== */

export type BiteAnimalType = 'cao-observavel' | 'cao-nao-observavel' | 'gato' | 'morcego-silvestre' | 'humana';
export type BiteLocation = 'face-mao-pe' | 'tronco-membros';
export type BiteDepth = 'superficial' | 'profunda-multipla';

export interface AnimalBiteInput {
  animal: BiteAnimalType;
  location: BiteLocation;
  depth: BiteDepth;
}

const ANIMAL_BITE_REFS: ClinicalReference[] = [
  {
    source: 'Ministério da Saúde (Brasil) — Nota Técnica nº 8/2022 (Profilaxia da Raiva Humana)',
    detail: 'Esquema atualizado de 4 doses de vacina antirrábica (dias 0, 3, 7 e 14), observação por 10 dias e indicação de SAR/IGHAR.',
    year: '2022',
  },
  {
    source: 'IDSA Guidelines — Skin and Soft Tissue Infections (Animal & Human Bites)',
    detail: 'Amoxicilina-Clavulanato de 1ª linha (Pasteurella, Capnocytophaga, Eikenella, anaeróbios) e critérios de não fechamento.',
    year: '2014 / rev. 2024',
  },
];

export function evaluateAnimalBite(input: AnimalBiteInput): ProtocolConduct {
  const { animal, location, depth } = input;
  const isCriticalSite = location === 'face-mao-pe';
  const isSevereAccident = isCriticalSite || depth === 'profunda-multipla' || animal === 'morcego-silvestre';

  // 1. MORCEGO OU ANIMAL SILVESTRE
  if (animal === 'morcego-silvestre') {
    return {
      title: 'Acidente GRAVE — Vacina Antirrábica + SAR/IGHAR + NÃO Suturar',
      severity: 'urgent',
      primaryAction:
        'Qualquer mordedura, arranhadura ou lambedura por MORCEGO (ou animal silvestre: macaco, raposa, sagui, guaxinim) é SEMPRE acidente GRAVE. Lavar exaustivamente com água e sabão, NÃO fechar primariamente e iniciar profilaxia antirrábica completa imediata.',
      drainOrPacking:
        'PROFILAXIA ANTIRRÁBICA (MS 2022): Vacina antirrábica 4 doses (dias 0, 3, 7 e 14) + Soro Antirrábico (SAR 40 UI/kg) ou Imunoglobulina Humana Antirrábica (IGHAR 20 UI/kg) — infiltrar o máximo possível ao redor da ferida! Notificação compulsória SINAN.',
      antibioticRecommendation:
        'Amoxicilina-Clavulanato 875/125 mg VO 12/12h por 5–7 dias (alergia: Doxiciclina 100 mg 12/12h + Metronidazol 400 mg 8/8h). Checar Profilaxia Antitetânica (ferimento de alto risco).',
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
        'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 875/125 mg VO 12/12h por 5–7 dias (alérgicos: Clindamicina + Ciprofloxacino ou Doxiciclina + Metronidazol).',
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
        'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 875/125 mg VO 12/12h por 5–7 dias (cobre Pasteurella multocida; NUNCA usar Cefalexina ou Clindamicina isoladas pois NÃO cobrem Pasteurella!). Alergia: Doxiciclina 100 mg 12/12h.',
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
    const canConsiderFaceClosure = isCriticalSite && depth === 'superficial';
    return {
      title: canConsiderFaceClosure
        ? 'Cão Observável — Observar 10 Dias + Avaliar Fechamento Apenas em Face'
        : 'Cão Observável — Observar 10 Dias + Segunda Intenção + ATB',
      severity: isSevereAccident ? 'attention' : 'routine',
      primaryAction: canConsiderFaceClosure
        ? 'Em FACE (< 8–12h, ferida limpa sem esmagamento): fechamento primário criterioso pode ser considerado após irrigação copiosa. Em MÃO ou PÉ: NÃO fechar primariamente!'
        : 'Realizar lavagem exaustiva com água/sabão + SF 0,9%, desbridar tecido desvitalizado e manter aberto (segunda intenção) — especialmente em mãos, pés ou ferimentos profundos.',
      drainOrPacking:
        'RAIVA (MS 2022): Cão sadio e passível de observação por 10 dias → NÃO iniciar vacina/soro agora; observar o animal por 10 dias. Se o animal morrer, desaparecer ou apresentar sinais de raiva, iniciar imediatamente esquema antirrábico (vacina + SAR/IGHAR se acidente grave). Notificar SINAN.',
      antibioticRecommendation: isSevereAccident
        ? 'ATB RECOMENDADO (face, mão, pé ou ferimento profundo/esmagado): Amoxicilina-Clavulanato 875/125 mg VO 12/12h por 5–7 dias (alergia: Doxiciclina + Metronidazol).'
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
    severity: 'urgent',
    primaryAction:
      'Lavar imediatamente com água e sabão + irrigação copiosa com SF 0,9%. Evitar fechamento primário (em face muito limpa < 8h, discutir fechamento criterioso após infiltração do soro/lavagem).',
    drainOrPacking: isSevereAccident
      ? 'RAIVA (MS 2022 — Acidente GRAVE): Iniciar IMEDIATAMENTE Vacina antirrábica 4 doses (dias 0, 3, 7 e 14) + SAR (40 UI/kg) ou IGHAR (20 UI/kg) infiltrado ao redor da ferida. Notificação compulsória SINAN.'
      : 'RAIVA (MS 2022 — Acidente LEVE): Iniciar Vacina antirrábica 4 doses (dias 0, 3, 7 e 14), sem necessidade de soro. Notificação compulsória SINAN.',
    antibioticRecommendation: isSevereAccident
      ? 'ATB OBRIGATÓRIO: Amoxicilina-Clavulanato 875/125 mg VO 12/12h por 5–7 dias (alergia: Doxiciclina + Metronidazol).'
      : 'Considerar Amoxicilina-Clavulanato 875/125 mg 12/12h por 5 dias se comorbidades (DM, imunossupressão) ou contaminação moderada.',
    steps: [
      'Lavagem exaustiva com água e sabão + irrigação sob pressão com SF 0,9%.',
      isSevereAccident
        ? 'Infiltrar SAR/IGHAR nas bordas da ferida antes de qualquer aproximação; aplicar vacina em grupo muscular diferente.'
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
    source: 'ASRA Practice Advisory on Local Anesthetic Systemic Toxicity (LAST)',
    detail: 'Doses máximas recomendadas, teto absoluto e reconhecimento precoce de toxicidade sistêmica.',
    year: '2020',
  },
  {
    source: 'UpToDate — Subcutaneous infiltration of local anesthetics',
    detail: 'Lidocaína (4,5 / 7 mg/kg; teto 300 / 500 mg) e Bupivacaína (2 / 3 mg/kg; teto 175 / 225 mg).',
    year: '2024',
  },
];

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
    absoluteMaxMg: 175,
    concentrations: [
      { label: '0,25% (2,5 mg/mL)', percent: 0.25, mgPerMl: 2.5 },
      { label: '0,5% (5 mg/mL)', percent: 0.5, mgPerMl: 5 },
    ],
    defaultConcentrationPercent: 0.5,
    onsetMinutes: '5–10 min',
    durationHours: '2–4 h',
    clinicalNote: 'Maior cardiotoxicidade em injeção intravascular acidental — aspirar SEMPRE antes de injetar.',
    references: ANESTHETIC_REFS,
  },
  {
    id: 'bupi-com-vaso',
    name: 'Bupivacaína c/ Vasoconstritor',
    shortName: 'Bupivacaína c/ vaso',
    hasVasoconstrictor: true,
    maxMgPerKg: 3.0,
    absoluteMaxMg: 225,
    concentrations: [
      { label: '0,25% (2,5 mg/mL)', percent: 0.25, mgPerMl: 2.5 },
      { label: '0,5% (5 mg/mL)', percent: 0.5, mgPerMl: 5 },
    ],
    defaultConcentrationPercent: 0.5,
    onsetMinutes: '5–10 min',
    durationHours: '4–8 h',
    clinicalNote: 'Analgesia prolongada ideal para procedimentos mais longos e bloqueios regionais. Aspirar sempre antes de injetar.',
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
    source: 'Ministério da Saúde (Brasil) — Guia de Vigilância em Saúde (6ª ed.)',
    detail: 'Capítulo Tétano Acidental: quadro de conduta para profilaxia com vacina dT, SAT (5.000 UI) e IGHAT (250 UI).',
    year: '2023/2024',
  },
  {
    source: 'Programa Nacional de Imunizações (PNI / MS)',
    detail: 'Manual de Normas e Procedimentos para Vacinação — intervalos de reforço (5 anos alto risco / 10 anos rotina).',
    year: '2024',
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
