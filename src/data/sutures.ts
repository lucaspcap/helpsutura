import type { AnatomicalSutureGuide } from './types';

export const ANATOMICAL_SUTURES: AnatomicalSutureGuide[] = [
  /* ===================== CABEÇA & PESCOÇO ===================== */
  {
    id: 'face-geral',
    region: 'Face (Testa, Bochecha e Mento)',
    shortLabel: 'Face Geral',
    segment: 'cabeca-pescoco',
    subRegions: 'Região frontal · Malar/jugal · Mento · Dorso nasal',
    badgeSummary: 'Nylon 5-0 / 6-0 · 5d',
    iconKey: 'face',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '5-0 (mento/testa) ou 6-0 (bochecha/nariz)',
    deepLayer: 'Subdérmico invertido (se tensão ou profundidade): Monocryl ou Vicryl 5-0.',
    removalDays: '5 dias',
    removalDetails: 'Retirar em 5 dias para evitar marcas permanentes de "trilho de trem".',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Padrão-ouro para lacerações faciais; permite alinhamento milimétrico e discreta eversão.',
      },
      {
        name: 'Intradérmico Contínuo',
        tag: 'Estético',
        whenToUse: 'Incisões lineares limpas e sem tensão (Monocryl 5-0 absorvível ou Nylon 5-0 removível).',
      },
      {
        name: 'Subdérmico Invertido (2º plano)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Feridas profundas sobre o mento ou músculos mímicos para zerar a tensão cutânea.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Testar Nervo Facial (VII) e Ducto Parotídeo (Stensen)',
        description:
          'Antes de anestesiar, teste mímica facial (elevar testa, fechar olhos, sorrir). Em feridas na linha trago–asa nasal/comissura labial, descartar secreção salivar ou lesão do ducto de Stensen.',
      },
      {
        level: 'warning',
        title: 'Ponta e Asa Nasal',
        description:
          'Evite vasoconstritor em ponta/asa nasal se houver dúvida de perfusão. Se houver exposição de cartilagem alar, evitar pontos transfixando a cartilagem sem necessidade.',
      },
    ],
    quickPearl: 'Use agulha cortante reversa (plástica), entre a 2–3 mm da borda e evite apertar demais o nó.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Face: retirada em 5 dias.',
        year: '2011',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Face: fio 5-0 ou 6-0 e retirada em 5 dias.',
        year: '2025',
      },
      {
        source: 'UpToDate — Assessment and management of facial lacerations',
        detail: 'Avaliação, fechamento e cuidados por região da face.',
        year: '2026',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 41: Lacerations of the Face — nervo facial e ducto parotídeo.',
        year: '2020',
      },
    ],
    keywords: ['face', 'rosto', 'testa', 'frontal', 'bochecha', 'malar', 'jugal', 'mento', 'queixo', 'nariz', 'nylon', '5-0', '6-0', 'intradermico'],
  },
  {
    id: 'palpebra-sobrancelha',
    region: 'Pálpebra & Sobrancelha',
    shortLabel: 'Pálpebra / Sobrancelha',
    segment: 'cabeca-pescoco',
    subRegions: 'Supercílio · Pálpebra superior/inferior · Região periorbital',
    badgeSummary: 'Nylon 6-0 · 3–5d',
    iconKey: 'face',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '6-0 (pálpebra) · 5-0 ou 6-0 (sobrancelha)',
    deepLayer: 'Na sobrancelha profunda: Vicryl/Monocryl 5-0. Na pálpebra superficial: apenas pele (nunca suturar septo orbital!).',
    removalDays: '3 a 5 dias',
    removalDetails: 'Pálpebra: 3 a 4 dias · Sobrancelha: 5 dias.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Alinhamento exato das bordas palpebrais superficiais e da linha superior/inferior da sobrancelha.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'NUNCA Raspar a Sobrancelha',
        description:
          'Os pelos da sobrancelha podem não crescer novamente e servem de referência anatômica essencial para alinhar a borda sem degrau estético.',
      },
      {
        level: 'critical',
        title: 'Critérios de Encaminhamento Oftalmológico Imediato',
        description:
          'NÃO suturar no PS se houver: lesão da margem ciliar/tarsal, canto medial (risco de lesão do canalículo lacrimal), ptose (lesão do elevador da pálpebra), exposição de gordura orbital ou suspeita de trauma ocular aberto.',
      },
    ],
    quickPearl: 'Alinhe primeiro a margem superior e inferior da sobrancelha com dois pontos-guia antes de fechar o restante.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Cuidado com o ducto lacrimal na região medial; não raspar supercílios nem cílios.',
        year: '2011',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 41: Eyelid and Eyebrow Lacerations — critérios de encaminhamento oftalmológico.',
        year: '2020',
      },
      {
        source: 'UpToDate — Eyelid lacerations',
        detail: 'Lesão palpebral simples e indicações de encaminhamento ao especialista.',
        year: '2026',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Pálpebra: retirada em 5 dias (3 em baixa tensão, até 7 em alta tensão).',
        year: '2025',
      },
    ],
    keywords: ['palpebra', 'pálpebra', 'sobrancelha', 'supercilio', 'olho', 'periorbital', 'canaliculo', 'nylon', '6-0'],
  },
  {
    id: 'labio-vermelhao',
    region: 'Lábio & Borda do Vermelhão',
    shortLabel: 'Lábio / Vermelhão',
    segment: 'cabeca-pescoco',
    subRegions: 'Lábio superior/inferior · Transição cutaneomucosa · Transfixante',
    badgeSummary: 'Nylon 5-0 / 6-0 · 5d',
    iconKey: 'face',
    recommendedThread: 'Nylon (pele) + Vicryl (músculo/mucosa)',
    gauge: 'Pele: Nylon 5-0 ou 6-0 · Músculo/Mucosa: Vicryl 4-0 ou 5-0',
    deepLayer: 'Se lesão do músculo orbicular da boca: aproximar com Vicryl 4-0 antes da pele para evitar depressão/deiscência.',
    removalDays: '5 dias (pele)',
    removalDetails: 'Pele externa: 5 dias · Mucosa intraoral (Vicryl): absorvível, sem retirada.',
    stitches: [
      {
        name: 'Ponto-Guia na Linha do Vermelhão',
        tag: 'Principal',
        whenToUse: 'SEMPRE o primeiro ponto quando a laceração cruza a borda cutaneomucosa — desalinhamento > 1 mm fica visível à distância.',
      },
      {
        name: 'Fechamento em 3 Planos (Transfixante)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Ordem obrigatória: 1) mucosa oral (Vicryl 4-0/5-0), 2) músculo orbicular (Vicryl 4-0), irrigação copiosa e 3) pele externa (Nylon 5-0/6-0).',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Bloqueio Regional Antes de Infiltrar',
        description:
          'Infiltração direta distorce a linha do vermelhão! Prefira bloqueio do nervo infraorbital (lábio superior) ou mentoniano (lábio inferior), ou marque a borda com caneta antes de anestesiar.',
      },
      {
        level: 'warning',
        title: 'Ferimento Transfixante (Through-and-Through)',
        description:
          'Comunicação com cavidade oral aumenta risco de infecção — irrigação vigorosa e considerar Amoxicilina-Clavulanato 500/125 mg 8/8h (alternativa: 875/125 mg 12/12h) por 5 dias.',
      },
    ],
    quickPearl: 'Se a laceração for apenas no vermelhão seco/úmido (sem pegar pele), Vicryl 5-0 ou Vicryl Rapide 5-0 evita desconforto na retirada.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'O primeiro ponto realinha a linha vermelha do lábio. Face: retirada em 5 dias.',
        year: '2011',
      },
      {
        source: 'UpToDate — Assessment and management of lip lacerations',
        detail: 'Avaliação e reparo das lacerações de lábio.',
        year: '2026',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 42: Lacerations of the Oral Cavity and Lip.',
        year: '2020',
      },
    ],
    keywords: ['labio', 'lábio', 'vermelhao', 'vermelhão', 'boca', 'orbicular', 'transfixante', 'nylon', 'vicryl', '5-0', '6-0'],
  },
  {
    id: 'orelha',
    region: 'Orelha (Pavilhão Auricular)',
    shortLabel: 'Orelha',
    segment: 'cabeca-pescoco',
    subRegions: 'Hélice · Anti-hélice · Lóbulo · Cartilagem auricular',
    badgeSummary: 'Nylon 5-0 / 6-0 · 5d',
    iconKey: 'face',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '5-0 ou 6-0 (pele) · Vicryl 5-0 (pericôndrio se necessário)',
    deepLayer: 'Aproximar pele cobrindo 100% da cartilagem exposta (cartilagem descoberta evolui para condrite/necrose).',
    removalDays: '5 dias',
    removalDetails: 'Retirar em 5 dias e reavaliar precocemente em 24–48h para descartar hematoma auricular.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido (Pele/Pericôndrio)',
        tag: 'Principal',
        whenToUse: 'Aproximar apenas pele e pericôndrio; evitar atravessar a cartilagem com pontos desnecessários.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Risco de Hematoma Auricular ("Orelha em Couve-Flor")',
        description:
          'Sangue entre pericôndrio e cartilagem causa necrose cartilaginosa. Sempre faça curativo compressivo moldado (gaze úmida nos sulcos + faixa) e reavalie em 24h.',
      },
      {
        level: 'warning',
        title: 'Evitar Vasoconstritor & Cobrir Cartilagem',
        description:
          'Evite adrenalina na orelha (perfusão terminal). Se houver exposição de cartilagem contaminada, avaliar ATB com cobertura para Pseudomonas/Staphylococcus (ex: Ciprofloxacino ou Amoxicilina-Clavulanato conforme protocolo).',
      },
    ],
    quickPearl: 'Bloqueio em anel ao redor da base da orelha (lidocaína s/ vaso) anestesia todo o pavilhão sem distorcer as bordas.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Face: retirada em 5 dias.',
        year: '2011',
      },
      {
        source: 'UpToDate — Assessment and management of auricle (ear) lacerations',
        detail: 'Bloqueio auricular, reparo e complicações (hematoma e pericondrite).',
        year: '2025',
      },
      {
        source: "Roberts and Hedges' Clinical Procedures in Emergency Medicine (7ª ed.)",
        detail: 'Reparo de pavilhão auricular e bloqueio de campo auricular.',
        year: '2019',
      },
    ],
    keywords: ['orelha', 'pavilhao', 'auricular', 'lobulo', 'lóbulo', 'cartilagem', 'hematoma', 'nylon', '5-0', '6-0'],
  },
  {
    id: 'couro-cabeludo',
    region: 'Couro Cabeludo',
    shortLabel: 'Couro Cabeludo',
    segment: 'cabeca-pescoco',
    subRegions: 'Região parietal · Occipital · Temporal · Gálea aponeurótica',
    badgeSummary: 'Nylon 3-0 / 4-0 · 7–10d',
    iconKey: 'scalp',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 ou 4-0',
    deepLayer: 'Laceração de gálea aponeurótica > 1 cm ou sangramento persistente: Vicryl 3-0.',
    removalDays: '7 a 10 dias',
    removalDetails: 'Deixe as pontas do fio ligeiramente mais longas (fio azul/preto) para localizar facilmente entre os cabelos.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Prático e seguro na maioria das lacerações quando o sangramento está controlado.',
      },
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Excelente para controle hemostático em bordas espessas e sangrantes com boa eversão.',
      },
      {
        name: 'Chuleio Simples (Contínuo)',
        tag: 'Alternativa',
        whenToUse: 'Opção rápida para lacerações extensas e muito sangrantes (somente se ferida limpa).',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Alto Risco de Sangramento Volumoso',
        description:
          'Couro cabeludo sangra intensamente e pode causar choque hipovolêmico (especialmente em crianças/idosos). Comprima de imediato e prefira lidocaína COM vasoconstritor se sem contraindicação. Evite o vasoconstritor se a ferida estiver contaminada, esmagada ou mal perfundida.',
      },
      {
        level: 'critical',
        title: 'Explorar Gálea e Tábua Óssea',
        description:
          'Palpe delicadamente com dedo enluvado estéril para descartar fratura com afundamento de crânio ou corpo estranho antes de suturar.',
      },
      {
        level: 'warning',
        title: 'Evitar Tricotomia Extensa',
        description:
          'Não raspe grandes áreas. Afaste o cabelo com clorexidina/gel estéril ou apare apenas os fios que invadem a ferida.',
      },
    ],
    quickPearl: 'Grampos cirúrgicos (stapler) são excelente alternativa rápida em feridas lineares limpas sem lesão de gálea.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Sutura da gálea com fio absorvível sempre que possível; não é obrigatório raspar o cabelo. Retirada em 7 dias.',
        year: '2011',
      },
      {
        source: "Roberts and Hedges' Clinical Procedures in Emergency Medicine (7ª ed.)",
        detail: 'Reparo de couro cabeludo, exploração de gálea e uso de grampos cirúrgicos.',
        year: '2019',
      },
      {
        source: 'UpToDate — Assessment and management of scalp lacerations',
        detail: 'Avaliação e reparo das lacerações de couro cabeludo.',
        year: '2025',
      },
      {
        source: 'American Family Physician — Laceration Repair: A Practical Approach',
        detail: 'Couro cabeludo: retirada em 7 a 10 dias.',
        year: '2017',
      },
    ],
    keywords: ['couro cabeludo', 'cabeca', 'cabeça', 'cranio', 'crânio', 'galea', 'gálea', 'nylon', '3-0', '4-0', 'donatti', 'chuleio', 'grampo'],
  },
  {
    id: 'pescoco',
    region: 'Pescoço (Anterior e Nuca)',
    shortLabel: 'Pescoço / Nuca',
    segment: 'cabeca-pescoco',
    subRegions: 'Cervical anterior/lateral · Região posterior (nuca)',
    badgeSummary: 'Nylon 4-0 / 5-0 · 5–7d',
    iconKey: 'neck',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 (nuca) ou 5-0 (anterior)',
    deepLayer: 'Subcutâneo superficial: Monocryl ou Vicryl 4-0 (somente se ferida superficial ao platisma).',
    removalDays: '5 a 7 dias',
    removalDetails: '5 dias na região cervical anterior; até 7 dias na nuca.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Permite retirada seletiva caso surja hematoma ou coleção cervical no pós-procedimento.',
      },
      {
        name: 'Intradérmico Contínuo',
        tag: 'Estético',
        whenToUse: 'Somente em incisões limpas, superficiais e alinhadas às pregas cervicais transversais.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Violação do Platisma = NÃO SUTURAR NO PS',
        description:
          'Qualquer ferimento cervical penetrante que ultrapasse o músculo platisma exige protocolo de trauma cervical (avaliação vascular, traqueal e esofágica). Não explore às cegas com pinça!',
      },
      {
        level: 'critical',
        title: 'Sinais Duros de Lesão Cervical',
        description:
          'Hematoma em expansão, sangramento pulsátil, sopro/frêmito, enfisema subcutâneo, rouquidão, estridor ou disfagia: centro cirúrgico imediato.',
      },
    ],
    quickPearl: 'Documente sempre no prontuário a integridade do platisma e ausência de enfisema subcutâneo.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Regiões fora da face, pernas e articulações: retirada em 7 dias.',
        year: '2011',
      },
      {
        source: 'ATLS — Advanced Trauma Life Support (10ª ed., ACS)',
        detail: 'Trauma cervical penetrante: violação do platisma e sinais duros.',
        year: '2018',
      },
      {
        source: 'UpToDate — Penetrating neck injuries: Initial evaluation and management',
        detail: 'Avaliação inicial do trauma cervical penetrante.',
        year: '2025',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Pescoço: retirada em 5 a 7 dias.',
        year: '2025',
      },
      {
        source: 'Sabiston Textbook of Surgery (22ª ed.)',
        detail: 'Leitura de apoio: cap. 36, Management of Acute Trauma.',
        year: '2025',
      },
    ],
    keywords: ['pescoco', 'pescoço', 'cervical', 'nuca', 'platisma', 'nylon', '4-0', '5-0', 'simples', 'intradermico'],
  },

  /* ===================== TRONCO ===================== */
  {
    id: 'torax-abdome',
    region: 'Tórax Anterior & Abdome',
    shortLabel: 'Tórax / Abdome',
    segment: 'tronco',
    subRegions: 'Parede torácica anterior · Parede abdominal · Flancos',
    badgeSummary: 'Nylon 4-0 · 7–10d',
    iconKey: 'trunk',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 (3-0 se tensão importante)',
    deepLayer: 'Subcutâneo espesso: Vicryl 3-0 para eliminar espaço morto.',
    removalDays: '7 a 10 dias',
    removalDetails: 'Retirada usual em 7–10 dias (10 dias se houver tensão sobre rebordo costal ou abdome).',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Lacerações superficiais lineares de parede torácica anterior e abdome.',
      },
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Quando há retração moderada das bordas ou pele mais espessa.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Descartar Penetração Cavitária',
        description:
          'Em ferimentos por arma branca ou perfurantes, NUNCA fechar a pele antes de descartar violação pleural (pneumotórax/hemotórax) ou peritoneal (lesão visceral).',
      },
    ],
    quickPearl: 'Avalie a profundidade sob boa iluminação; se atingir fáscia muscular ou houver dúvida de penetração, acione a Cirurgia Geral.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Regiões fora da face, pernas e articulações: retirada em 7 dias.',
        year: '2011',
      },
      {
        source: 'Sabiston Textbook of Surgery (22ª ed.)',
        detail: 'Leitura de apoio: cap. 23, Wound Healing, e cap. 36, Management of Acute Trauma.',
        year: '2025',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Tronco: retirada em 7 a 10 dias.',
        year: '2025',
      },
    ],
    keywords: ['torax', 'tórax', 'peito', 'abdome', 'abdomen', 'barriga', 'flanco', 'tronco', 'nylon', '4-0'],
  },
  {
    id: 'dorso',
    region: 'Dorso (Costas)',
    shortLabel: 'Dorso / Costas',
    segment: 'tronco',
    subRegions: 'Região escapular · Dorso torácico · Região lombar',
    badgeSummary: 'Nylon 3-0 · 12–14d',
    iconKey: 'trunk',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 (pele espessa e alta tensão)',
    deepLayer: 'Subcutâneo / fáscia superficial: Vicryl 2-0 ou 3-0 para dividir a tensão.',
    removalDays: '12 a 14 dias',
    removalDetails: 'Manter 14 dias completos sempre que possível — alta taxa de deiscência se retirado cedo.',
    stitches: [
      {
        name: 'Donatti (Vertical)',
        tag: 'Principal',
        whenToUse: 'Primeira escolha no dorso: aproxima o plano profundo e everte a derme espessa.',
      },
      {
        name: 'Ponto em U (Horizontal)',
        tag: 'Alternativa',
        whenToUse: 'Útil para distribuir tensão em lacerações largas com retração das bordas.',
      },
    ],
    alerts: [
      {
        level: 'warning',
        title: 'Alta Taxa de Deiscência',
        description:
          'A flexão do tronco gera tensão constante no dorso. Sempre feche em 2 planos (subcutâneo + pele) se profundidade > 1 cm e oriente evitar esforços físicos por 2 semanas.',
      },
    ],
    quickPearl: 'No dorso, apoie o nó do Donatti lateralmente à linha da ferida e não poupe no calibre (Nylon 3-0).',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Regiões fora da face, pernas e articulações: retirada em 7 dias, prazo menor que o do app.',
        year: '2011',
      },
      {
        source: 'Sabiston Textbook of Surgery (22ª ed.)',
        detail: 'Leitura de apoio: cap. 23, Wound Healing.',
        year: '2025',
      },
      {
        source: 'American Family Physician — Laceration Repair: A Practical Approach',
        detail: 'Tronco: retirada em 10 a 14 dias.',
        year: '2017',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Tronco: retirada em 7 a 10 dias, prazo menor que o da AAFP.',
        year: '2025',
      },
    ],
    keywords: ['dorso', 'costas', 'lombar', 'escapula', 'escápula', 'tronco', 'nylon', '3-0', 'donatti', 'em u'],
  },

  /* ===================== MEMBROS SUPERIORES ===================== */
  {
    id: 'braco-antebraco-cotovelo',
    region: 'Braço, Antebraço & Cotovelo',
    shortLabel: 'Braço / Cotovelo',
    segment: 'membro-superior',
    subRegions: 'Ombro/braço · Antebraço · Cotovelo (olécrano) · Punho',
    badgeSummary: 'Nylon 4-0 · 7–14d',
    iconKey: 'arm',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 (3-0 no cotovelo · 5-0 em pele senil)',
    deepLayer: 'Subcutâneo profundo se tensão: Vicryl 4-0 ou 3-0.',
    removalDays: '7 a 10 dias (Cotovelo: 10–14d)',
    removalDetails: 'Braço e antebraço: 7–10 dias · Sobre cotovelo/articulação: 10–14 dias.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Escolha padrão para lacerações lineares de braço e antebraço.',
      },
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Indicado sobre a face extensora do cotovelo/olécrano.',
      },
      {
        name: 'Fita Adesiva (Steri-Strip) / Ponto em U',
        tag: 'Alternativa',
        whenToUse: 'Em pele senil atrófica (skin tears) onde o ponto simples rasga a derme.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Exame Neurovascular Obrigatório Antes da Anestesia',
        description:
          'Teste pulsos radial/ulnar e nervos mediano, ulnar e radial (motor e sensitivo). Em punho volar, altíssimo risco de lesão de tendões flexores e nervo mediano/ulnar.',
      },
      {
        level: 'warning',
        title: 'Pele Senil / Corticoterapia Crônica',
        description:
          'Evite tensão nos pontos. Use Steri-Strip como reforço lateral ou opte por aproximação sem sutura.',
      },
    ],
    quickPearl: 'Em feridas sobre o olécrano/cotovelo, imobilização temporária em extensão parcial por 5–7 dias evita deiscência.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Retirada em 7 dias; articulações, 10 a 12 dias.',
        year: '2011',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 44: Arm and Forearm Lacerations — exame neurovascular e skin tears.',
        year: '2020',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Membro superior: retirada em 7 a 10 dias.',
        year: '2025',
      },
    ],
    keywords: ['braco', 'braço', 'ombro', 'antebraco', 'antebraço', 'cotovelo', 'olecrano', 'punho', 'skin tear', 'nylon', '4-0', '3-0', 'donatti'],
  },
  {
    id: 'mao-dorso-palma',
    region: 'Mão (Dorso & Palma)',
    shortLabel: 'Mão (Dorso/Palma)',
    segment: 'membro-superior',
    subRegions: 'Dorso da mão · Região palmar · Eminência tenar/hipotenar',
    badgeSummary: 'Nylon 4-0 · 10–14d',
    iconKey: 'hand',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 (dorso fino: 4-0 ou 5-0 · palma espessa: 4-0)',
    deepLayer: 'Evitar fios absorvíveis profundos na mão (risco de aderência tendínea).',
    removalDays: '10 a 14 dias',
    removalDetails: 'Dorso da mão: 10 dias · Palma da mão: 12 a 14 dias.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Padrão no dorso da mão (tendões extensores muito superficiais — passar agulha rente à derme!).',
      },
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Excelente na palma hiperqueratótica para evitar inversão das bordas espessas.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Testar Tendões e Nervos ANTES de Anestesiar',
        description:
          'No dorso da mão, os tendões extensores ficam imediatamente sob a pele. Na palma, testar flexores (FDS/FDP) e sensibilidade distal dos dedos.',
      },
      {
        level: 'critical',
        title: 'Mordedura Humana ("Fight Bite" em MCF)',
        description:
          'Ferimento sobre articulação metacarpofalângica após soco em boca: NÃO suturar! Alto risco de artrite séptica — lavar exaustivamente, RX e iniciar Amoxicilina-Clavulanato.',
      },
    ],
    quickPearl: 'Explore a ferida com o dedo na mesma posição em que ocorreu o trauma — lesões tendíneas parciais se deslocam ao estender a mão.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Retirada em 7 dias; articulações, 10 a 12 dias. Prazo menor que o do app.',
        year: '2011',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 44: Hand Lacerations — exploração tendínea na posição do trauma e fight bite.',
        year: '2020',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Dedos e palma: retirada em 10 a 14 dias.',
        year: '2025',
      },
      {
        source: 'American Family Physician — Laceration Repair: A Practical Approach',
        detail: 'Mãos: 10 a 14 dias. Palmas: 14 a 21 dias.',
        year: '2017',
      },
    ],
    keywords: ['mao', 'mão', 'palma', 'dorso da mao', 'tenar', 'fight bite', 'tendao', 'tendão', 'nylon', '4-0', 'donatti'],
  },
  {
    id: 'dedos-polpa-unha',
    region: 'Dedos, Polpa Digital & Unha',
    shortLabel: 'Dedos / Unha',
    segment: 'membro-superior',
    subRegions: 'Falanges · Polpa digital · Articulações IF · Leito ungueal',
    badgeSummary: 'Nylon 5-0 · 10–14d',
    iconKey: 'hand',
    recommendedThread: 'Nylon 5-0 (pele) · Vicryl/Categute 6-0 (leito ungueal)',
    gauge: '5-0 (pele dos dedos) · 6-0 absorvível (leito ungueal)',
    deepLayer: 'NUNCA usar pontos profundos em dedos (risco de lesão de feixe vasculonervoso ou aderência tendínea).',
    removalDays: '10 a 14 dias',
    removalDetails: '10 dias em falange sem tensão; 12–14 dias sobre articulações interfalângicas.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Menor risco de estrangulamento da microcirculação digital.',
      },
      {
        name: 'Ponto de Canto (Em U Semi-enterrado)',
        tag: 'Alternativa',
        whenToUse: 'Retalhos triangulares / em V nos dedos — preserva o fluxo sanguíneo da ponta do retalho.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Testar FDS, FDP e Sensibilidade Bilateral ANTES do Bloqueio',
        description:
          'Bloqueie a articulação IFP para testar FDP; isole os demais dedos para testar FDS. Avalie discriminação de 2 pontos em ambos os lados da polpa digital.',
      },
      {
        level: 'warning',
        title: 'Vasoconstritor em Dedos',
        description:
          'Evite adrenalina se houver dúvida vascular, DM avançado, Raynaud, doença vascular periférica ou retalho com perfusão limítrofe.',
      },
      {
        level: 'warning',
        title: 'Hematoma Subungueal & Leito Ungueal',
        description:
          'Hematoma subungueal doloroso (> 50% da unha) com lâmina intacta: trepanação simples. Se avulsão/laceração do leito ungueal + fratura da falange distal (fratura exposta): reparar leito com fio absorvível 6-0 e avaliar ATB/ortopedia.',
      },
    ],
    quickPearl: 'Bloqueio digital na base da falange proximal (1–2 mL de lidocaína 1–2% s/ vaso por lado) dá analgesia limpa sem distorcer a ferida.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Bloqueio digital com anestésico sem vasoconstritor. Articulações: retirada em 10 a 12 dias.',
        year: '2011',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 44: Fingertip and Nail Bed Injuries — bloqueio digital, FDS/FDP e leito ungueal.',
        year: '2020',
      },
      {
        source: 'UpToDate — Evaluation and management of fingertip injuries',
        detail: 'Avaliação e tratamento das lesões de ponta de dedo e leito ungueal.',
        year: '2026',
      },
      {
        source: 'UpToDate — Digital nerve block',
        detail: 'Técnica do bloqueio digital.',
        year: '2025',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Dedos: retirada em 10 a 14 dias.',
        year: '2025',
      },
    ],
    keywords: ['dedo', 'dedos', 'polpa', 'digital', 'falange', 'unha', 'leito ungueal', 'hematoma subungueal', 'bloqueio digital', 'nylon', '5-0'],
  },

  /* ===================== MEMBROS INFERIORES ===================== */
  {
    id: 'coxa-joelho',
    region: 'Coxa & Joelho',
    shortLabel: 'Coxa / Joelho',
    segment: 'membro-inferior',
    subRegions: 'Face anterior/posterior da coxa · Região patelar · Periarticular',
    badgeSummary: 'Nylon 3-0 · 10–14d',
    iconKey: 'leg',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 (joelho e coxa sob tensão) · 4-0 (superficial)',
    deepLayer: 'Subcutâneo espesso da coxa: Vicryl 2-0 ou 3-0 para fechar espaço morto.',
    removalDays: '10 a 14 dias',
    removalDetails: 'Coxa: 10–12 dias · Sobre o joelho/patela: manter 14 dias completos.',
    stitches: [
      {
        name: 'Donatti (Vertical)',
        tag: 'Principal',
        whenToUse: 'Primeira escolha sobre o joelho e áreas extensoras com alta tração.',
      },
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Alternativa',
        whenToUse: 'Lacerações lineares na coxa sem tensão excessiva.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Descartar Lesão Articular Aberta no Joelho',
        description:
          'Ferimento profundo próximo ao joelho exige descartar comunicação intra-articular (avaliação ortopédica / teste da solução salina intra-articular se dúvida).',
      },
    ],
    quickPearl: 'Sobre a patela, imobilização em extensão por 5–7 dias reduz drasticamente a chance de deiscência.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Membros inferiores e articulações: retirada em 10 a 12 dias.',
        year: '2011',
      },
      {
        source: "Roberts and Hedges' Clinical Procedures in Emergency Medicine (7ª ed.)",
        detail: 'Lacerações periarticulares de joelho e teste de violação capsular.',
        year: '2019',
      },
      {
        source: 'American Family Physician — Laceration Repair: A Practical Approach',
        detail: 'Pernas: retirada em 10 a 14 dias.',
        year: '2017',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Membro inferior: retirada em 8 a 10 dias, prazo menor que o da AAFP.',
        year: '2025',
      },
    ],
    keywords: ['coxa', 'joelho', 'patela', 'periarticular', 'membro inferior', 'nylon', '3-0', 'donatti'],
  },
  {
    id: 'perna-pretibial',
    region: 'Perna (Região Pré-Tibial)',
    shortLabel: 'Perna / Pré-Tibial',
    segment: 'membro-inferior',
    subRegions: 'Face anterior da tíbia (canela) · Panturrilha',
    badgeSummary: 'Nylon 4-0 · 14d',
    iconKey: 'leg',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 (3-0 em panturrilha espessa)',
    deepLayer: 'Evitar pontos profundos na região pré-tibial (pele muito fina aderida ao periósteo).',
    removalDays: '14 dias',
    removalDetails: 'Região pré-tibial cicatriza devagar — manter 14 dias e orientar elevação do membro.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido (sem tensão)',
        tag: 'Principal',
        whenToUse: 'Aproximação delicada sem estrangular as bordas finas.',
      },
      {
        name: 'Ponto em U (Horizontal) ou Steri-Strip',
        tag: 'Alternativa',
        whenToUse: 'Idosos com pele pré-tibial muito friável (skin tears) — passar o ponto sobre Steri-Strip evita rasgar a pele.',
      },
    ],
    alerts: [
      {
        level: 'warning',
        title: 'Alto Risco de Necrose de Bordas e Deiscência',
        description:
          'A face anterior da tíbia tem pouca vascularização e pele fina sobre o osso. Não aperte demais os nós e avalie pulsos pedioso e tibial posterior (atenção em DM e insuficiência venosa/arterial).',
      },
    ],
    quickPearl: 'Em retalhos pré-tibiais de idosos, reaproxime o retalho com Steri-Strip e curativo não aderente em vez de forçar pontos sob tensão.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Membros inferiores: retirada em 10 a 12 dias.',
        year: '2011',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 45: Leg Lacerations — manejo de lacerações pré-tibiais e pele senil.',
        year: '2020',
      },
      {
        source: 'American Family Physician — Laceration Repair: A Practical Approach',
        detail: 'Pernas: retirada em 10 a 14 dias.',
        year: '2017',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Membro inferior: retirada em 8 a 10 dias, prazo menor que o da AAFP.',
        year: '2025',
      },
    ],
    keywords: ['perna', 'canela', 'tibia', 'tíbia', 'pre-tibial', 'pré-tibial', 'panturrilha', 'skin tear', 'nylon', '4-0', 'em u'],
  },
  {
    id: 'pe-planta-tornozelo',
    region: 'Pé, Planta & Tornozelo',
    shortLabel: 'Pé / Planta',
    segment: 'membro-inferior',
    subRegions: 'Planta do pé · Calcanhar · Dorso do pé · Tornozelo · Pododáctilos',
    badgeSummary: 'Nylon 3-0 / 4-0 · 12–14d',
    iconKey: 'foot',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 (planta/calcanhar) · 4-0 (dorso/tornozelo) · 5-0 (dedos)',
    deepLayer: 'Evitar planos absorvíveis na planta quando possível; priorizar aproximação cutânea limpa.',
    removalDays: '12 a 14 dias',
    removalDetails: 'Planta do pé e tornozelo exigem 14 dias completos (reduzir carga de peso se ferida extensa).',
    stitches: [
      {
        name: 'Donatti (Vertical)',
        tag: 'Principal',
        whenToUse: 'Ideal na planta do pé — vence a camada córnea espessa e impede inversão das bordas.',
      },
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Alternativa',
        whenToUse: 'Dorso do pé (pele fina com tendões superficiais) e pododáctilos.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Pé Diabético / Neuropatia / Vasculopatia',
        description:
          'Risco extremo de infecção grave e perda de membro. Cheque perfusão distal rigorosamente, evite fechamento sob tensão e agende reavaliação precoce em 24–48h.',
      },
      {
        level: 'critical',
        title: 'Perfuração por Prego Através de Tênis',
        description:
          'Alto risco de Pseudomonas aeruginosa (osteocondrite). NÃO suturar ferida puntiforme! Lavar profundamente, atualizar tétano e avaliar cobertura antipseudomonas se sinais inflamatórios.',
      },
      {
        level: 'warning',
        title: 'Corpo Estranho (Vidro)',
        description:
          'Solicite radiografia em 2 incidências diante de qualquer suspeita de fragmento de vidro plantar.',
      },
    ],
    quickPearl: 'Bloqueio do nervo tibial posterior (atrás do maléolo medial) anestesia a planta inteira com muito menos dor que infiltração plantar direta.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Membros inferiores e articulações: retirada em 10 a 12 dias.',
        year: '2011',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 45: Foot Lacerations — feridas plantares, Pseudomonas em tênis e bloqueio tibial posterior.',
        year: '2020',
      },
      {
        source: 'UpToDate — Infectious complications of puncture wounds',
        detail: 'Complicações infecciosas de ferimentos puntiformes.',
        year: '2025',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Planta do pé: retirada em 10 a 14 dias.',
        year: '2025',
      },
      {
        source: 'American Family Physician — Laceration Repair: A Practical Approach',
        detail: 'Pés: 10 a 14 dias. Plantas: 14 a 21 dias.',
        year: '2017',
      },
    ],
    keywords: ['pe', 'pé', 'planta', 'plantar', 'calcanhar', 'tornozelo', 'pododactilo', 'prego', 'diabetico', 'vidro', 'nylon', '3-0', '4-0', 'donatti'],
  },

  /* ===================== MUCOSAS ===================== */
  {
    id: 'mucosa-oral-lingua',
    region: 'Mucosa Oral & Língua',
    shortLabel: 'Mucosa / Língua',
    segment: 'mucosas',
    subRegions: 'Língua · Mucosa jugal · Gengiva · Lábio interno',
    badgeSummary: 'Vicryl 4-0 / 5-0 · Absorvível',
    iconKey: 'mucosa',
    recommendedThread: 'Vicryl (Poliglactina 910) ou Vicryl Rapide',
    gauge: '4-0 ou 5-0 (mucosa) · 3-0 ou 4-0 (língua)',
    deepLayer: 'Lacerações linguais profundas: englobar musculatura para evitar hematoma lingual.',
    removalDays: 'Absorvível (sem retirada)',
    removalDetails: 'Os pontos caem ou são absorvidos em 7–14 dias. Faça 4 a 5 seminós (saliva e movimento da língua soltam nós curtos).',
    stitches: [
      {
        name: 'Ponto Simples Interrompido (4–5 seminós)',
        tag: 'Principal',
        whenToUse: 'Mucosa jugal, gengival e labial interna — fio absorvível macio evita trauma na mucosa vizinha.',
      },
      {
        name: 'Ponto Profundo Muscular (Língua)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Lacerações linguais sangrantes, > 1,5–2 cm ou envolvendo ponta/borda livre (língua bífida).',
      },
    ],
    alerts: [
      {
        level: 'warning',
        title: 'Quando NÃO Suturar Mucosa Oral / Língua',
        description:
          'Lacerações pequenas (< 1–1,5 cm), lineares, sem sangramento ativo e que não separam a ponta/borda livre da língua geralmente cicatrizam melhor sem pontos.',
      },
      {
        level: 'warning',
        title: 'Pós-operatório Oral',
        description:
          'Orientar dieta pastosa/fria nas primeiras 24–48h e bochechos suaves com água ou clorexidina 0,12% sem álcool após refeições.',
      },
    ],
    quickPearl: 'Evite Nylon na boca: as pontas rígidas machucam continuamente a língua e a bochecha.',
    references: [
      {
        source: 'Ministério da Saúde — Cadernos de Atenção Primária nº 30: Procedimentos',
        detail: 'Língua: a decisão de suturar depende do sangramento e do risco de perda de função. Usar fio absorvível.',
        year: '2011',
      },
      {
        source: 'UpToDate — Evaluation and repair of tongue lacerations',
        detail: 'Avaliação e reparo das lacerações de língua.',
        year: '2026',
      },
      {
        source: 'UpToDate — Assessment and management of intra-oral lacerations',
        detail: 'Avaliação e reparo das lacerações intraorais.',
        year: '2026',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Boca e língua: usar fio absorvível.',
        year: '2025',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 42: Lacerations of the Oral Cavity.',
        year: '2020',
      },
    ],
    keywords: ['mucosa', 'mucosas', 'boca', 'lingua', 'língua', 'gengiva', 'oral', 'jugal', 'vicryl', 'absorvivel', '4-0', '5-0'],
  },
];
