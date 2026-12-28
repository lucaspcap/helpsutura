import type { AnatomicalSutureGuide } from './types';

export const ANATOMICAL_SUTURES: AnatomicalSutureGuide[] = [
  {
    id: 'face',
    region: 'Face',
    shortLabel: 'Face',
    badgeSummary: 'Nylon 5-0 / 6-0 · 3–5d',
    iconKey: 'face',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '5-0 ou 6-0',
    deepLayer: 'Subdérmico / muscular (se tensão ou profundidade): Monocryl ou Vicryl 5-0 (nó invertido).',
    removalDays: '3 a 5 dias',
    removalDetails: 'Pálpebras: 3–4 dias · Restante da face: 5 dias (retirada precoce evita cicatriz em "trilho de trem").',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Padrão-ouro para lacerações lineares; permite ajuste fino de altura e leve eversão das bordas.',
      },
      {
        name: 'Intradérmico Contínuo',
        tag: 'Estético',
        whenToUse: 'Incisões limpas, lineares e sem tensão (usar Monocryl 5-0 absorvível ou Nylon 5-0 removível).',
      },
      {
        name: 'Subdérmico Invertido (2º plano)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Feridas profundas ou sobre músculos mímicos para zerar a tensão na pele superficial.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Avaliar Nervo Facial (VII) e Ducto Parotídeo',
        description:
          'Antes de anestesiar, teste mímica facial (testa, olhos, sorriso). Em ferimentos na linha trago–asa nasal/comissura, descartar lesão do ducto de Stensen.',
      },
      {
        level: 'warning',
        title: 'Borda do Vermelhão Labial e Sobrancelha',
        description:
          'Alinhe primeiro a transição cutaneomucosa do lábio com ponto-guia (desalinhamento > 1 mm é perceptível). NUNCA raspe sobrancelhas — podem não crescer ou perder o alinhamento.',
      },
      {
        level: 'warning',
        title: 'Pálpebra e Canto Medial',
        description:
          'Lesões na margem tarsal, ptose associada ou canto medial (suspeita de lesão do canalículo lacrimal) exigem avaliação oftalmológica.',
      },
    ],
    quickPearl: 'Use agulha cortante reversa (plástica), dê pontos próximos às bordas (2–3 mm) e evite apertar demais os nós.',
    references: [
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Calibre 5-0/6-0 em face, retirada em 3–5 dias e alinhamento do vermelhão labial.',
        year: '2024',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 41: Lacerations of the Face and Scalp — avaliação de VII par, ducto de Stensen e pálpebras.',
        year: '2020',
      },
    ],
    keywords: [
      'face', 'rosto', 'testa', 'sobrancelha', 'labio', 'lábio', 'queixo', 'mento',
      'palpebra', 'pálpebra', 'nariz', 'nylon', '5-0', '6-0', 'intradermico', 'simples', 'estetico',
    ],
  },
  {
    id: 'couro-cabeludo',
    region: 'Couro Cabeludo',
    shortLabel: 'Couro Cabeludo',
    badgeSummary: 'Nylon 3-0 / 4-0 · 7–10d',
    iconKey: 'scalp',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 ou 4-0',
    deepLayer: 'Laceração de gálea aponeurótica > 1 cm ou sangramento persistente: Vicryl 3-0.',
    removalDays: '7 a 10 dias',
    removalDetails: 'Deixe as pontas do fio ligeiramente mais longas (ou use fio azul/preto contrastante) para facilitar a retirada entre os cabelos.',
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
          'Couro cabeludo sangra intensamente e pode levar à hipovolemia (especialmente em crianças/idosos). Comprima de imediato e prefira lidocaína COM vasoconstritor se sem contraindicação.',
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
          'Não raspe grandes áreas (aumenta infecção e desconforto). Afaste o cabelo com clorexidina/gel estéril ou apare apenas os fios que invadem a ferida.',
      },
    ],
    quickPearl: 'Grampos cirúrgicos (stapler) são excelente alternativa rápida em feridas lineares limpas sem lesão de gálea.',
    references: [
      {
        source: "Roberts and Hedges' Clinical Procedures in Emergency Medicine (7ª ed.)",
        detail: 'Reparo de couro cabeludo, exploração de gálea e uso de grampos cirúrgicos.',
        year: '2019',
      },
      {
        source: 'UpToDate — Assessment and management of scalp lacerations',
        detail: 'Nylon 3-0/4-0, retirada em 7–10 dias e contraindicação à tricotomia rotineira.',
        year: '2024',
      },
    ],
    keywords: [
      'couro cabeludo', 'cabeca', 'cabeça', 'cranio', 'crânio', 'galea', 'gálea',
      'nylon', '3-0', '4-0', 'donatti', 'chuleio', 'sangramento', 'grampo',
    ],
  },
  {
    id: 'pescoco',
    region: 'Pescoço',
    shortLabel: 'Pescoço',
    badgeSummary: 'Nylon 4-0 / 5-0 · 5–7d',
    iconKey: 'neck',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 ou 5-0',
    deepLayer: 'Subcutâneo superficial: Monocryl ou Vicryl 4-0 (somente se ferida superficial ao platisma).',
    removalDays: '5 a 7 dias',
    removalDetails: '5 dias em região cervical anterior de baixa tensão; até 7 dias em região posterior/nuca.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Permite retirada seletiva caso surja hematoma ou coleção cervical no pós-procedimento.',
      },
      {
        name: 'Intradérmico Contínuo',
        tag: 'Estético',
        whenToUse: 'Somente em incisões limpas, superficiais e alinhadas às pregas cervicais transversais (linhas de Langer).',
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
    quickPearl: 'Sempre documente no prontuário a integridade do platisma e ausência de enfisema subcutâneo ou hematoma expansivo.',
    references: [
      {
        source: 'ATLS — Advanced Trauma Life Support (10ª ed., ACS)',
        detail: 'Trauma cervical penetrante: violação do platisma e sinais duros de lesão aerodigestiva/vascular.',
        year: '2018',
      },
      {
        source: 'UpToDate — Penetrating neck injuries & Skin laceration repair',
        detail: 'Critérios de segurança para sutura cervical superficial (Nylon 4-0/5-0, retirada em 5–7 dias).',
        year: '2024',
      },
    ],
    keywords: [
      'pescoco', 'pescoço', 'cervical', 'nuca', 'platisma', 'nylon', '4-0', '5-0', 'simples', 'intradermico',
    ],
  },
  {
    id: 'tronco-dorso',
    region: 'Tronco / Dorso',
    shortLabel: 'Tronco / Dorso',
    badgeSummary: 'Nylon 3-0 / 4-0 · 10–14d',
    iconKey: 'trunk',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 (dorso) ou 4-0 (tórax/abdome)',
    deepLayer: 'Subcutâneo / fáscia superficial: Vicryl 3-0 ou 2-0 para eliminar espaço morto e reduzir tensão.',
    removalDays: '10 a 14 dias',
    removalDetails: 'Tórax anterior/abdome: 10 dias · Dorso (pele espessa e alta tensão): 12 a 14 dias.',
    stitches: [
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Primeira escolha no dorso e regiões de alta tensão; aproxima plano profundo e everte a pele espessa.',
      },
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Lacerações superficiais em abdome e tórax anterior sem tensão significativa.',
      },
      {
        name: 'Ponto em U (Horizontal)',
        tag: 'Alternativa',
        whenToUse: 'Distribui melhor a tensão em bordas com retração moderada ou pele mais friável.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Ferimentos Penetrantes em Tórax ou Abdome',
        description:
          'Nunca feche a pele antes de descartar violação da cavidade pleural (pneumotórax/hemotórax) ou peritoneal (lesão de víscera oca/maciça).',
      },
      {
        level: 'warning',
        title: 'Alta Taxa de Deiscência no Dorso',
        description:
          'Movimentos de flexão do tronco geram tensão constante. Feche em 2 planos quando > 1 cm de profundidade e mantenha pontos por 14 dias.',
      },
    ],
    quickPearl: 'No dorso, o ponto Donatti evita inversão das bordas espessas — sempre faça o nó apoiado lateralmente à linha da ferida.',
    references: [
      {
        source: 'Sabiston Textbook of Surgery (21ª ed.)',
        detail: 'Princípios de fechamento cutâneo em planos e manejo de tensão no dorso e tronco.',
        year: '2021',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Nylon 3-0/4-0 em tronco/dorso e tempo de retirada de 10–14 dias.',
        year: '2024',
      },
    ],
    keywords: [
      'tronco', 'dorso', 'costas', 'torax', 'tórax', 'abdome', 'abdomen', 'barriga',
      'nylon', '3-0', '4-0', 'donatti', 'em u', 'horizontal',
    ],
  },
  {
    id: 'braco-antebraco',
    region: 'Braço / Antebraço',
    shortLabel: 'Braço / Antebraço',
    badgeSummary: 'Nylon 4-0 · 7–10d',
    iconKey: 'arm',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 (3-0 em cotovelo · 5-0 pele senil)',
    deepLayer: 'Subcutâneo profundo (se tensão): Vicryl 4-0 ou 3-0. Nunca suturar tendão no PS sem preparo adequado.',
    removalDays: '7 a 10 dias',
    removalDetails: 'Braço/antebraço: 7–10 dias · Sobre cotovelo/articulação: 10–14 dias.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Escolha padrão para lacerações lineares de antebraço e braço com baixa a moderada tensão.',
      },
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Indicado sobre face extensora do cotovelo ou áreas submetidas à tração frequente.',
      },
      {
        name: 'Ponto em U (Horizontal) / Fita Adesiva',
        tag: 'Alternativa',
        whenToUse: 'Em pele senil atrófica (skin tears) onde o ponto simples rasga facilmente — preferir Steri-Strip quando viável.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Exame Neurovascular Antes da Anestesia',
        description:
          'Teste pulsos radial/ulnar e nervos mediano, ulnar e radial (sensibilidade e motricidade) antes do bloqueio. Em punho volar, alto risco de lesão tendínea e nervosa.',
      },
      {
        level: 'warning',
        title: 'Pele Senil / Corticoterapia Crônica',
        description:
          'Evite tensão nos pontos. Use tiras adesivas (Steri-Strip) como base para passar o ponto sobre a fita ou opte por fechamento sem sutura.',
      },
    ],
    quickPearl: 'Em lacerações sobre articulação do cotovelo, avalie tala gessada/imobilização temporária em extensão parcial por 5–7 dias para evitar deiscência.',
    references: [
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 44: Arm, Hand, Fingertip, and Nail Lacerations — exame neurovascular e manejo de skin tears.',
        year: '2020',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Calibres 4-0 em membros superiores e prazo de 7–10 dias (10–14d em articulações).',
        year: '2024',
      },
    ],
    keywords: [
      'braco', 'braço', 'antebraco', 'antebraço', 'cotovelo', 'punho', 'membro superior',
      'skin tear', 'nylon', '4-0', '3-0', 'donatti', 'simples',
    ],
  },
  {
    id: 'mao-dedos',
    region: 'Mão / Dedos',
    shortLabel: 'Mão / Dedos',
    badgeSummary: 'Nylon 4-0 / 5-0 · 10–14d',
    iconKey: 'hand',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '4-0 (palma/dorso) ou 5-0 (dedos)',
    deepLayer: 'Evitar pontos absorvíveis profundos em dedos (risco de aderência tendínea e reação de corpo estranho).',
    removalDays: '10 a 14 dias',
    removalDetails: 'Dorso da mão: 10 dias · Palma e articulações interfalângicas: 12 a 14 dias.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Padrão na mão e dedos — menor isquemia local e controle preciso da borda cutânea.',
      },
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Útil na palma hiperqueratótica para evitar inversão das bordas grossas.',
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
        title: 'Testar Tendões e Sensibilidade ANTES de Anestesiar',
        description:
          'Teste flexor superficial (FDS) e profundo (FDP) isoladamente, extensores contra resistência e sensibilidade bilateral do dedo (nervos digitais colaterais).',
      },
      {
        level: 'warning',
        title: 'Cautela com Vasoconstritor em Extremidades',
        description:
          'Embora evidências modernas mostrem segurança em bloqueio digital com lidocaína+adrenalina 1:100.000 em pacientes hígidos, EVITE vasoconstritor se houver dúvida vascular, DM avançado, Raynaud ou retalho isquêmico.',
      },
      {
        level: 'critical',
        title: 'Mordedura Humana ("Fight Bite" em MCF)',
        description:
          'Ferimento sobre articulação metacarpofalângica após soco em boca: NÃO suturar! Alto risco de artrite séptica — lavar exaustivamente, RX e iniciar Amoxicilina-Clavulanato.',
      },
    ],
    quickPearl: 'Bloqueio digital na base da falange proximal (1–2 mL de lidocaína 1–2% s/ vaso por lado) garante analgesia limpa e sem distorção da ferida.',
    references: [
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Exame de FDS/FDP, nervos digitais, fight bite e sutura da mão (Nylon 4-0/5-0, 10–14d).',
        year: '2020',
      },
      {
        source: 'UpToDate — Digital nerve block & Epinephrine in digits',
        detail: 'Evidência atual sobre vasoconstritor em dedos e contraindicações em doença vascular periférica.',
        year: '2024',
      },
    ],
    keywords: [
      'mao', 'mão', 'dedo', 'dedos', 'palma', 'falange', 'unha', 'tendao', 'tendão',
      'bloqueio digital', 'fight bite', 'nylon', '4-0', '5-0', 'simples', 'donatti',
    ],
  },
  {
    id: 'perna-coxa',
    region: 'Perna / Coxa',
    shortLabel: 'Perna / Coxa',
    badgeSummary: 'Nylon 3-0 / 4-0 · 10–14d',
    iconKey: 'leg',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 (coxa/joelho) ou 4-0 (pré-tibial)',
    deepLayer: 'Subcutâneo espesso (coxa): Vicryl 2-0 ou 3-0 para fechar espaço morto e aliviar tensão.',
    removalDays: '10 a 14 dias',
    removalDetails: 'Coxa: 10–12 dias · Região pré-tibial e sobre joelho: manter 14 dias pela vascularização mais lenta.',
    stitches: [
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Principal',
        whenToUse: 'Lacerações lineares sem tensão excessiva em coxa ou panturrilha.',
      },
      {
        name: 'Donatti (Vertical)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Primeira escolha sobre joelho e regiões extensoras com tensão moderada a alta.',
      },
      {
        name: 'Ponto em U (Horizontal)',
        tag: 'Alternativa',
        whenToUse: 'Região pré-tibial em idosos com pele fina sobre a tíbia, distribuindo tensão sem rasgar.',
      },
    ],
    alerts: [
      {
        level: 'warning',
        title: 'Região Pré-Tibial: Alto Risco de Necrose e Deiscência',
        description:
          'Pele aderida ao periósteo e baixa perfusão. Evite nós apertados, aproxime sem estrangular e oriente elevação do membro nas primeiras 48h.',
      },
      {
        level: 'critical',
        title: 'Perfusão Distal e Ferimento Periarticular',
        description:
          'Cheque pulsos pedioso/tibial posterior (atenção em diabéticos e vasculopatas). Perto do joelho, descartar violação da cápsula articular.',
      },
    ],
    quickPearl: 'Em lacerações sobre a patela/joelho, imobilização em extensão por 5–7 dias previne deiscência precoce.',
    references: [
      {
        source: "Roberts and Hedges' Clinical Procedures in Emergency Medicine (7ª ed.)",
        detail: 'Lacerações de membros inferiores, região pré-tibial e teste de lesão articular aberta.',
        year: '2019',
      },
      {
        source: 'UpToDate — Skin laceration repair with sutures',
        detail: 'Nylon 3-0/4-0 em membros inferiores e retirada em 10–14 dias.',
        year: '2024',
      },
    ],
    keywords: [
      'perna', 'coxa', 'joelho', 'tibia', 'tíbia', 'pre-tibial', 'pré-tibial',
      'panturrilha', 'membro inferior', 'nylon', '3-0', '4-0', 'donatti', 'em u',
    ],
  },
  {
    id: 'pe-planta',
    region: 'Pé / Planta',
    shortLabel: 'Pé / Planta',
    badgeSummary: 'Nylon 3-0 / 4-0 · 12–14d',
    iconKey: 'foot',
    recommendedThread: 'Nylon (Mononylon)',
    gauge: '3-0 (planta) · 4-0 / 5-0 (dorso e dedos)',
    deepLayer: 'Evitar planos absorvíveis na planta quando possível; priorizar aproximação cutânea segura sem espaço morto infectado.',
    removalDays: '12 a 14 dias',
    removalDetails: 'Planta do pé exige 14 dias completos (orientar descarga de peso reduzida/muletas se ferida extensa).',
    stitches: [
      {
        name: 'Donatti (Vertical)',
        tag: 'Principal',
        whenToUse: 'Ideal na planta do pé — vence a espessura da camada córnea e impede inversão das bordas.',
      },
      {
        name: 'Ponto Simples Interrompido',
        tag: 'Alternativa',
        whenToUse: 'Dorso do pé (pele fina com tendões superficiais logo abaixo) e pododáctilos.',
      },
    ],
    alerts: [
      {
        level: 'critical',
        title: 'Pé Diabético / Neuropatia / Vasculopatia',
        description:
          'Risco altíssimo de infecção necrosante e perda de membro. Avalie pulsos e perfusão rigorosamente, evite tensão e agende reavaliação precoce em 24–48h.',
      },
      {
        level: 'critical',
        title: 'Perfuração por Prego Através de Tênis',
        description:
          'Alto risco de Pseudomonas aeruginosa (osteocondrite). NÃO suturar ferida puntiforme! Lavar profundamente, atualizar tétano e avaliar ATB antipseudomonas se sinais inflamatórios.',
      },
      {
        level: 'warning',
        title: 'Pesquisa de Corpo Estranho (Vidro)',
        description:
          'Lacerações plantares frequentemente ocultam fragmentos de vidro. Solicite radiografia em 2 incidências diante de qualquer dúvida.',
      },
    ],
    quickPearl: 'Na planta espessa, usar agulha robusta (3-0 cortante) e bloqueio do nervo tibial posterior facilita muito o procedimento sem dor.',
    references: [
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 45: Leg and Foot Lacerations — feridas plantares, Pseudomonas em tênis e corpos estranhos.',
        year: '2020',
      },
      {
        source: 'UpToDate — Infectious complications of puncture wounds',
        detail: 'Conduta em ferimentos puntiformes plantares e pesquisa radiográfica de vidro.',
        year: '2024',
      },
    ],
    keywords: [
      'pe', 'pé', 'planta', 'plantar', 'calcanhar', 'tornozelo', 'pododactilo',
      'prego', 'diabetico', 'diabético', 'vidro', 'nylon', '3-0', '4-0', 'donatti',
    ],
  },
  {
    id: 'mucosas',
    region: 'Mucosas',
    shortLabel: 'Mucosas',
    badgeSummary: 'Vicryl 4-0 / 5-0 · Absorvível',
    iconKey: 'mucosa',
    recommendedThread: 'Vicryl (Poliglactina 910) ou Vicryl Rapide',
    gauge: '4-0 ou 5-0 (língua: 3-0 ou 4-0)',
    deepLayer: 'Músculo orbicular do lábio ou musculatura lingual profunda: Vicryl 4-0 em plano separado antes da mucosa/pele.',
    removalDays: 'Absorvível (sem retirada)',
    removalDetails: 'Os pontos caem ou são absorvidos espontaneamente em 7–14 dias. Faça 4 a 5 seminós (língua e saliva afrouxam nós curtos).',
    stitches: [
      {
        name: 'Ponto Simples Interrompido (4–5 seminós)',
        tag: 'Principal',
        whenToUse: 'Mucosa jugal, gengiva, lábio interno e mucosa genital — fio multifilamentar absorvível é macio e não machuca o tecido vizinho.',
      },
      {
        name: 'Ponto Profundo Muscular (Língua)',
        tag: 'Tensão / Hemostasia',
        whenToUse: 'Lacerações linguais profundas ou sangrantes — englobe a musculatura para evitar hematoma lingual e deiscência.',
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
        level: 'critical',
        title: 'Ferimento Transfixante de Lábio (Through-and-Through)',
        description:
          'Feche em 3 planos na ordem: 1) mucosa oral (Vicryl 4-0/5-0), 2) músculo orbicular (Vicryl 4-0), irrigação copiosa e 3) pele externa (Nylon 5-0/6-0). Avalie Amoxicilina-Clavulanato.',
      },
      {
        level: 'warning',
        title: 'Pós-operatório Oral',
        description:
          'Orientar dieta pastosa/fria nas primeiras 24–48h e bochechos suaves com água ou clorexidina 0,12% sem álcool após refeições.',
      },
    ],
    quickPearl: 'Evite Nylon na mucosa oral: as pontas rígidas traumatizam a língua e a bochecha a cada movimento.',
    references: [
      {
        source: 'UpToDate — Evaluation and repair of tongue and oral lacerations',
        detail: 'Critérios para não suturar língua, reparo em 3 planos de lábio transfixante e uso de Vicryl 4-0/5-0.',
        year: '2024',
      },
      {
        source: "Tintinalli's Emergency Medicine (9ª ed.)",
        detail: 'Cap. 42: Lacerations of the Oral Cavity and Lip.',
        year: '2020',
      },
    ],
    keywords: [
      'mucosa', 'mucosas', 'boca', 'lingua', 'língua', 'labio interno', 'gengiva',
      'oral', 'genital', 'vicryl', 'categute', 'absorvivel', 'absorvível', '4-0', '5-0',
    ],
  },
];
