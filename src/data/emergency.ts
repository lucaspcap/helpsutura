import type { ClinicalAlert, ClinicalReference } from './types';

export type EmergencyCategory = 'via-aerea-pcr' | 'choque-sepse' | 'cardio-metab';

/** `page`: página impressa do livro de onde saiu a informação. */
export interface EmergencyDrugDose {
  name: string;
  dose: string;
  howTo: string;
  note?: string;
  page: string;
}

export interface EmergencyStep {
  text: string;
  page: string;
}

export interface EmergencyProtocol {
  id: string;
  title: string;
  category: EmergencyCategory;
  summaryBadge: string;
  immediateAction: string;
  steps: EmergencyStep[];
  doses: EmergencyDrugDose[];
  alerts: (ClinicalAlert & { page: string })[];
  references: ClinicalReference[];
  keywords: string[];
}

export const EMERGENCY_BOOK = 'Medicina de Emergência: Abordagem Prática (FMUSP, 13ª ed., Manole)';

const book = (detail: string): ClinicalReference[] => [{ source: EMERGENCY_BOOK, detail, year: '2019' }];

/** Conteúdo resumido do livro, conferido página a página. Não incluir nada que não esteja na página citada. */
export const EMERGENCY_PROTOCOLS: EmergencyProtocol[] = [
  {
    id: 'sri-via-aerea',
    title: 'Sequência Rápida de Intubação (SRI)',
    category: 'via-aerea-pcr',
    summaryBadge: '7 passos · hipnótico + bloqueador',
    immediateAction:
      'Pré-oxigenar por pelo menos 3 minutos, corrigir a pressão antes de induzir e aplicar hipnótico e bloqueador neuromuscular em bolus, começando pelo hipnótico.',
    steps: [
      { text: 'Preparação: monitor com capnografia em onda, de preferência dois acessos, laringoscópio e tubos testados (o escolhido e um 0,5 mm menor), medicações e material de via aérea de resgate.', page: '24' },
      { text: 'Pré-oxigenação: oxigênio na maior concentração possível por no mínimo 3 minutos, com inclinação de 30–45°. Não ventilar, exceto se SatO₂ abaixo de 93%. Cânula nasal a 5–15 L/min após a indução prolonga a apneia sem dessaturação.', page: '15 e 24' },
      { text: 'Otimização: corrigir a hipotensão com volume ou vasopressor e drenar pneumotórax ou hemotórax antes de intubar.', page: '15 e 25' },
      { text: 'Indução e paralisia: hipnótico e bloqueador em bolus rápido.', page: '15 e 25' },
      { text: 'Posicionamento: meato auditivo na altura do manúbrio do esterno, com coxim no occipício. No obeso, usar rampa.', page: '15 e 25' },
      { text: 'Passagem do tubo após a flacidez da face. Interromper e ventilar se a SatO₂ cair abaixo de 93%. A confirmação com CO₂ expirado é obrigatória; a capnografia em onda é o padrão-ouro.', page: '16 e 25' },
      { text: 'Pós-intubação: fixar o tubo, ajustar o ventilador, radiografar o tórax, corrigir a instabilidade e iniciar analgesia contínua.', page: '16 e 25' },
    ],
    doses: [
      { name: 'Etomidato', dose: '0,3 mg/kg EV', howTo: 'Hipnótico · início em menos de 1 min · dura 3–5 min', note: 'Sem efeito cardiovascular significativo.', page: '16' },
      { name: 'Cetamina', dose: '1–2 mg/kg EV', howTo: 'Hipnótico · início em menos de 30 s · dura 5–10 min', note: 'Escolha no broncoespasmo, se não houver contraindicação.', page: '17' },
      { name: 'Propofol', dose: '1,5–2 mg/kg EV', howTo: 'Hipnótico · início em menos de 50 s · dura 3–10 min', note: 'Causa hipotensão, mais intensa se associado a opioide.', page: '18' },
      { name: 'Succinilcolina', dose: '1,5 mg/kg EV', howTo: 'Bloqueador · início em menos de 60 s · dura 4–6 min', note: 'Ver contraindicações abaixo.', page: '18' },
      { name: 'Rocurônio', dose: '1 mg/kg EV', howTo: 'Bloqueador · início em menos de 120 s · dura 58–67 min', note: 'Indicado principalmente quando a succinilcolina é contraindicada.', page: '19' },
      { name: 'Fentanila (uso seletivo)', dose: '3 mcg/kg EV', howTo: 'Lento, 3–5 min antes da indução', note: 'Não é de rotina, porque causa hipotensão. Só em crise hipertensiva com sangramento intracraniano ativo ou dissecção de aorta.', page: '15 e 25' },
    ],
    alerts: [
      { level: 'critical', title: 'Quando não usar succinilcolina', description: 'História pessoal ou familiar de hipertermia maligna; miopatias; doença neuromuscular progressiva, como ELA; e a partir do 3º dia de queimadura extensa, esmagamento, AVC ou Guillain-Barré.', page: '18–19' },
      { level: 'warning', title: 'Potássio alto ou doença renal', description: 'Isoladamente, não contraindicam a succinilcolina segundo o livro, desde que o ECG não mostre instabilidade de membrana.', page: '19' },
      { level: 'warning', title: 'Ajuste da dose', description: 'Hipnótico: calcular pela massa ideal; no obeso mórbido, somar 30% do excesso de massa; no idoso, reduzir 30–50%. Bloqueador: calcular pela massa total.', page: '16 e 18' },
    ],
    references: book('Cap. 2, Via aérea, p. 11–26.'),
    keywords: ['sri', 'iot', 'intubacao', 'intubar', 'tubo', 'via aerea', 'indução', 'bloqueador', 'fentanil', 'ketamina', 'emergencia'],
  },
  {
    id: 'pcr-acls',
    title: 'Parada Cardiorrespiratória (PCR)',
    category: 'via-aerea-pcr',
    summaryBadge: 'FV/TV sem pulso × AESP/assistolia',
    immediateAction:
      'Iniciar compressões (100–120/min, 5–6 cm, com retorno total do tórax), oferecer oxigênio, conectar o monitor ou desfibrilador e definir se o ritmo é chocável.',
    steps: [
      { text: 'FV ou TV sem pulso: desfibrilar e retomar a RCP por 2 minutos. Obter acesso EV ou IO.', page: '32 e 49' },
      { text: 'Ainda chocável: novo choque, RCP por 2 minutos e adrenalina a cada 3–5 minutos. Considerar via aérea avançada.', page: '38 e 49' },
      { text: 'Após o 3º choque: amiodarona e tratar causas reversíveis. A 2ª dose vem após o 5º choque.', page: '38 e 49' },
      { text: 'AESP ou assistolia: RCP por 2 minutos e adrenalina o mais cedo possível, a cada 3–5 minutos.', page: '38 e 49' },
      { text: 'Ventilação: 30 compressões para 2 ventilações. Com via aérea avançada, 1 ventilação a cada 6 segundos, sem parar as compressões.', page: '49' },
      { text: 'Causas reversíveis: hipovolemia, hipóxia, acidose, potássio alto ou baixo, hipotermia; pneumotórax hipertensivo, tamponamento, intoxicação, TEP e infarto.', page: '44' },
    ],
    doses: [
      { name: 'Desfibrilação', dose: '120–200 J bifásico', howTo: 'Conforme o fabricante. Monofásico: 360 J', note: 'Se não souber o aparelho, usar a carga máxima.', page: '32' },
      { name: 'Adrenalina', dose: '1 mg EV ou IO', howTo: 'A cada 3–5 minutos', note: 'Chocável: após o 2º choque. Não chocável: o mais cedo possível.', page: '38' },
      { name: 'Amiodarona', dose: '300 mg EV ou IO', howTo: 'Bolus após o 3º choque. Segunda dose: 150 mg após o 5º', page: '38' },
      { name: 'Lidocaína', dose: '1–1,5 mg/kg EV', howTo: 'Só se não houver amiodarona', page: '37–38' },
      { name: 'Sulfato de magnésio (torsades)', dose: '1–2 g EV em bolus', howTo: 'Em 10 mL de SG 5%, em 1 minuto. Manutenção: 0,5–2 g/h', page: '37–38' },
      { name: 'Gluconato de cálcio 10% (potássio alto)', dose: '20–30 mL EV', howTo: 'A cada 2–5 minutos', page: '38' },
      { name: 'Bicarbonato de sódio 8,4%', dose: '1–1,5 mEq/kg EV', howTo: 'Repetir metade da dose a cada 5–15 minutos', note: 'Não é de rotina. Para potássio alto, acidose metabólica grave já conhecida ou intoxicação por tricíclico.', page: '37–38' },
      { name: 'Alteplase (TEP)', dose: '50 mg EV em bolus', howTo: 'Pode repetir após 15 minutos', note: 'TEP confirmado ou suspeito como causa da parada. Não usar para infarto durante a parada.', page: '38' },
    ],
    alerts: [
      { level: 'critical', title: 'Não hiperventilar', description: 'Mais de 10 ventilações por minuto reduzem o débito cardíaco. Checar o pulso em até 10 segundos.', page: '48–49' },
      { level: 'warning', title: 'Linha reta no monitor', description: 'Antes de confirmar assistolia: checar cabos e conexões, aumentar o ganho e mudar a derivação.', page: '45' },
    ],
    references: book('Cap. 3, Atendimento à parada cardiorrespiratória, p. 27–53.'),
    keywords: ['pcr', 'acls', 'parada', 'rcp', 'fv', 'tv', 'aesp', 'assistolia', 'desfibrilar', 'choque', 'torsades', 'emergencia'],
  },
  {
    id: 'choque-dva',
    title: 'Choque e Drogas Vasoativas',
    category: 'choque-sepse',
    summaryBadge: 'Noradrenalina · vasopressina · dobutamina',
    immediateAction:
      'Reconhecer a má perfusão, definir o tipo de choque e tratar a causa. Meta: pressão arterial média de 65 mmHg.',
    steps: [
      { text: 'Procurar sinais de má perfusão: pele fria e úmida, confusão, lactato alto e diurese abaixo de 0,5 mL/kg/h.', page: '125' },
      { text: 'Se o choque não for revertido rapidamente: cateter arterial para monitorar a pressão e cateter venoso central para volume e drogas vasoativas.', page: '128' },
      { text: 'Volume: cristaloide, de preferência Ringer lactato, em alíquotas de 300–500 mL. Parar logo se não houver resposta.', page: '129' },
      { text: 'Hipotensão persistente após volume: iniciar vasopressor. Ele pode começar enquanto o volume ainda corre.', page: '129' },
      { text: 'Noradrenalina é a primeira escolha. No choque séptico que continua hipotenso, associar vasopressina.', page: '129–130' },
      { text: 'Débito cardíaco baixo: dobutamina. Se a PA sistólica estiver abaixo de 80 mmHg, não usar sem vasopressor associado.', page: '130–131' },
    ],
    doses: [
      { name: 'Noradrenalina', dose: '0,05–2 mcg/kg/min', howTo: '4 ampolas + 234 mL de SF 0,9% ou SG 5%. 1 mL/h = cerca de 1 mcg/min', note: 'Ampola de 4 mL: 4 mg de bitartarato ou 8 mg de hemitartarato, conforme o rótulo.', page: '130 e 1255' },
      { name: 'Vasopressina', dose: '0,01–0,04 U/min', howTo: '1 ampola (20 U) + 100 mL de SF 0,9%. Vazão de 3–12 mL/h', note: 'Nunca passar de 0,04 U/min. Só com débito cardíaco normal ou alto.', page: '130 e 1255' },
      { name: 'Dobutamina', dose: '2–20 mcg/kg/min', howTo: '4 ampolas (250 mg cada) + 170 mL de SF 0,9% = 4 mg/mL. Em 60 kg, 1 mL/h = cerca de 1 mcg/kg/min', note: 'Outra opção: 1 ampola + 230 mL de SG 5% = 1 mg/mL.', page: '130 e 1256' },
      { name: 'Adrenalina em bomba', dose: '1–20 mcg/min', howTo: '6 ampolas (1 mg cada) + 94 mL de SF 0,9%. 1 mL/h = cerca de 1 mcg/min', note: 'Segunda ou terceira linha. Evitar no choque cardiogênico.', page: '130 e 1255' },
    ],
    alerts: [
      { level: 'critical', title: 'Confira a unidade antes de ligar a bomba', description: 'Noradrenalina e dobutamina são por quilo (mcg/kg/min). Adrenalina (mcg/min) e vasopressina (U/min) não são.', page: '130' },
    ],
    references: book('Cap. 10, Choque, p. 122–132. Anexo, Drogas no departamento de emergência, p. 1255–1256.'),
    keywords: ['choque', 'dva', 'droga vasoativa', 'vasopressor', 'norepinefrina', 'nora', 'dobuta', 'pam', 'diluicao', 'hipotensao', 'emergencia'],
  },
  {
    id: 'sepse-1h',
    title: 'Sepse e Choque Séptico',
    category: 'choque-sepse',
    summaryBadge: 'Antibiótico em até 1 h · 30 mL/kg em 3 h',
    immediateAction:
      'Colher lactato e culturas, iniciar o antibiótico em até 1 hora e, se houver má perfusão, dar cristaloide 30 mL/kg nas primeiras 3 horas.',
    steps: [
      { text: 'Reconhecer a má perfusão: pele fria, enchimento capilar lento, livedo, cianose de extremidades, confusão ou oligúria.', page: '138' },
      { text: 'Colher lactato e 2 pares de hemocultura de punções diferentes, além de exames do foco suspeito.', page: '136' },
      { text: 'Antibiótico de amplo espectro em até 1 hora, de preferência após as culturas.', page: '139–140' },
      { text: 'Volume: 30 mL/kg de cristaloide nas primeiras 3 horas, de preferência Ringer lactato, em bolus (por exemplo, 500 mL). Reavaliar a resposta e o pulmão antes e depois de cada bolus.', page: '138' },
      { text: 'Se a PAM continuar abaixo de 65 mmHg: noradrenalina. Se precisar de outra droga: vasopressina ou adrenalina.', page: '139' },
      { text: 'Investigar o foco e transferir para a unidade de internação ou UTI.', page: '138' },
    ],
    doses: [
      { name: 'Pneumonia da comunidade', dose: 'Betalactâmico + macrolídeo', howTo: 'Exemplo: ceftriaxona + claritromicina', note: 'Alternativa: quinolona respiratória. O quadro do livro não traz as doses.', page: '1256' },
      { name: 'Pneumonia hospitalar tardia', dose: 'Cefepime ou piperacilina-tazobactam', howTo: 'Com instabilidade hemodinâmica, associar vancomicina', note: 'O quadro do livro não traz as doses.', page: '1256' },
      { name: 'Abdome agudo perfurativo', dose: 'Ampicilina-sulbactam', howTo: 'Alternativa: cefotaxima', note: 'O quadro do livro não traz as doses.', page: '140' },
      { name: 'Meningite bacteriana', dose: 'Ceftriaxona 2 g EV 12/12h', howTo: 'Associada a dexametasona. O quadro do livro não traz a dose da dexametasona', page: '1256' },
      { name: 'Pielonefrite', dose: 'Ciprofloxacino 400 mg EV 12/12h', howTo: 'Alternativa: ceftriaxona 2 g/dia', page: '1256' },
      { name: 'Infecção de cateter central', dose: 'Vancomicina 1 g EV 12/12h', howTo: 'Se houver Gram-negativos: associar cefepime 2 g EV 12/12h', page: '1256' },
      { name: 'Noradrenalina', dose: '0,05–2 mcg/kg/min', howTo: '4 ampolas + 234 mL de SF 0,9% ou SG 5%. 1 mL/h = cerca de 1 mcg/min', note: 'Outras drogas na ficha de choque.', page: '139' },
    ],
    alerts: [
      { level: 'critical', title: 'O acesso central não pode atrasar o tratamento', description: 'Passar o cateter venoso central não deve atrasar volume nem antibiótico.', page: '138' },
      { level: 'warning', title: 'Escolha do antibiótico', description: 'Considerar foco, uso prévio de antibiótico, internação recente, imunossupressão, dispositivos invasivos e a resistência local.', page: '139' },
      { level: 'warning', title: 'Corticoide', description: 'O uso de rotina é controverso. O livro sugere considerar no choque que não responde ao vasopressor.', page: '140 e 142' },
    ],
    references: book('Cap. 11, Sepse, p. 133–143. Anexo, Antibioticoterapia empírica, p. 1256.'),
    keywords: ['sepse', 'septico', 'sepsis', 'lactato', 'hemocultura', 'antibiotico', 'infeccao', 'ceftriaxona', 'meningite', 'emergencia'],
  },
  {
    id: 'anafilaxia',
    title: 'Anafilaxia',
    category: 'choque-sepse',
    summaryBadge: 'Adrenalina IM na coxa',
    immediateAction:
      'Adrenalina IM imediata no vasto lateral da coxa. No adulto, 0,3–0,5 mg (0,3–0,5 mL da ampola de 1 mg/mL).',
    steps: [
      { text: 'Retirar o fator desencadeante, como a infusão em curso.', page: '167 e 169' },
      { text: 'Adrenalina IM no vasto lateral da coxa. Repetir até duas vezes, se necessário, a cada 5–15 minutos.', page: '168' },
      { text: 'Deitar com as pernas elevadas (gestante em decúbito lateral esquerdo), monitorar e dar oxigênio a 8–10 L/min.', page: '167' },
      { text: 'Considerar a via aérea difícil e ter baixo limiar para intubar.', page: '167 e 169' },
      { text: 'Hipotensão no adulto: 1–2 litros de cristaloide em 1 hora. Na criança, começar com 20 mL/kg.', page: '168–169' },
      { text: 'Depois da adrenalina: broncodilatador se houver broncoespasmo, corticoide e anti-histamínico.', page: '168–169' },
    ],
    doses: [
      { name: 'Adrenalina IM, adulto', dose: '0,3–0,5 mg', howTo: '0,3–0,5 mL da ampola de 1 mg/mL, no vasto lateral da coxa', page: '168–169' },
      { name: 'Adrenalina IM, criança', dose: '0,01 mg/kg até 6 anos', howTo: '6 a 12 anos: 0,3 mg. Mais de 12 anos: 0,5 mg', page: '168' },
      { name: 'Adrenalina EV, sem resposta à IM', dose: '0,1 mg EV', howTo: 'Diluir 1 ampola (1 mg) para 10 mL e fazer 1 mL', note: 'Se não responder: 1 mg em 500 mL de SF 0,9%, a 0,5–2 mL/min, conforme o efeito.', page: '169' },
      { name: 'Hidrocortisona', dose: '200–300 mg EV', howTo: 'Criança: 5–10 mg/kg, máximo de 300 mg', note: 'Só começa a agir após 4–6 horas.', page: '168–169' },
      { name: 'Difenidramina', dose: '25–50 mg EV', howTo: 'Infundir em 5 minutos. Criança: 1 mg/kg, máximo de 50 mg', page: '168' },
      { name: 'Sulfato de magnésio (broncoespasmo grave)', dose: '1–2 g EV', howTo: 'Em 100 mL de SF 0,9%, em 20–30 minutos. Criança: 25–50 mg/kg', page: '168–169' },
      { name: 'Glucagon (usa betabloqueador)', dose: '1–5 mg EV', howTo: 'Em 5 minutos. Pode repetir a cada 5 minutos. Se a hipotensão persistir: 5–15 mcg/min', page: '168–169' },
    ],
    alerts: [
      { level: 'critical', title: 'Adrenalina EV só diluída e só sem resposta à IM', description: 'A via EV tem mais efeitos adversos, como arritmias. Nunca aplicar a ampola pura na veia.', page: '167–169' },
      { level: 'warning', title: 'Observação', description: 'Pelo menos 4 horas após a melhora. Prolongar se houver reação tardia prévia, anafilaxia grave prévia ou uso de betabloqueador. Refratária: UTI.', page: '169' },
    ],
    references: book('Cap. 13, Anafilaxia e outras alergias, p. 163–173.'),
    keywords: ['anafilaxia', 'alergia', 'choque anafilatico', 'edema de glote', 'urticaria', 'reacao alergica', 'epinefrina', 'emergencia'],
  },
  {
    id: 'iamcsst',
    title: 'Infarto com Supra de ST',
    category: 'cardio-metab',
    summaryBadge: 'ECG em até 10 min · reperfusão',
    immediateAction:
      'ECG feito e analisado em até 10 minutos. Com supra de ST, não esperar a troponina: dupla antiagregação e reperfusão o mais rápido possível.',
    steps: [
      { text: 'Monitorar, obter acesso venoso e dar oxigênio só se a SatO₂ estiver abaixo de 90%.', page: '362' },
      { text: 'Dor: nitrato sublingual primeiro, depois EV se necessário. Morfina e betabloqueador conforme o caso.', page: '362' },
      { text: 'AAS para todos, exceto alérgicos, e um segundo antiagregante conforme a estratégia.', page: '362–364' },
      { text: 'Reperfusão: dor por mais de 20 minutos e menos de 12 horas, que não melhora com nitrato, com critério no ECG.', page: '362' },
      { text: 'Angioplastia primária é preferida. Sem hemodinâmica no local, transferir se o tempo entre a chegada e o balão for menor que 120 minutos.', page: '362' },
      { text: 'Se for demorar mais: fibrinolítico, com meta de início em 10 minutos após a chegada. Depois, coronariografia em 2–24 horas.', page: '363' },
      { text: 'Sem reperfusão (queda do supra menor que 50%), piora ou instabilidade: angioplastia de resgate.', page: '363–364' },
    ],
    doses: [
      { name: 'AAS', dose: '300 mg VO', howTo: 'Manutenção: 100 mg/dia', page: '362' },
      { name: 'Clopidogrel', dose: '600 mg ou 300 mg VO', howTo: '600 mg se for para coronariografia em menos de 6 horas. 300 mg se não for ou for depois', note: 'Na angioplastia primária, usar na falta de prasugrel ou ticagrelor.', page: '362 e 364' },
      { name: 'Ticagrelor', dose: '180 mg VO', howTo: 'Manutenção: 90 mg de 12/12h', page: '362 e 364' },
      { name: 'Prasugrel (angioplastia)', dose: '60 mg VO', howTo: 'Manutenção: 10 mg/dia', note: 'Contraindicado com AVC prévio, acima de 75 anos ou abaixo de 60 kg.', page: '364' },
      { name: 'Tenecteplase', dose: '30–50 mg EV em bolus', howTo: 'Menos de 60 kg: 30 mg · 60–70: 35 mg · 70–80: 40 mg · 80–90: 45 mg · acima de 90: 50 mg', note: 'Acima de 75 anos: metade da dose.', page: '363' },
      { name: 'Alteplase', dose: '15 mg EV em bolus', howTo: 'Acima de 65 kg: depois 50 mg em 30 min e 35 mg em 1 h. Abaixo de 65 kg: 0,75 mg/kg em 30 min e 0,5 mg/kg em 60 min', page: '363' },
      { name: 'Estreptoquinase', dose: '1.500.000 U EV', howTo: 'Em 1 hora, com o médico ao lado', note: 'Hipotensão grave: reduzir ou suspender por um tempo.', page: '363' },
      { name: 'Enoxaparina com alteplase', dose: '30 mg EV + 1 mg/kg SC', howTo: 'SC 15 min após o bolus e a cada 12h. Acima de 75 anos: sem bolus, 0,75 mg/kg SC 12/12h', note: 'Clearance de 15–30 mL/min: 1 mg/kg a cada 24h.', page: '363' },
    ],
    alerts: [
      { level: 'critical', title: 'Contraindicações absolutas ao fibrinolítico', description: 'Sangramento intracraniano prévio; AVC isquêmico nos últimos 3 meses (exceto nas últimas 4,5 horas); tumor ou lesão vascular no sistema nervoso central; trauma importante na cabeça ou no rosto nos últimos 3 meses; sangramento ativo ou diátese hemorrágica; dissecção aguda de aorta.', page: '363' },
      { level: 'warning', title: 'Contraindicações relativas ao fibrinolítico', description: 'AVC isquêmico há mais de 3 meses; gravidez; uso de antagonista da vitamina K; sangramento interno há menos de 2–4 semanas; RCP traumática ou prolongada; cirurgia de grande porte há menos de 3 semanas; PA acima de 180 × 100 mmHg; úlcera péptica ativa. Só para estreptoquinase: uso anterior dela.', page: '363' },
      { level: 'critical', title: 'Heparina e enoxaparina', description: 'Após estreptoquinase: não usar nas primeiras 24 horas. Na angioplastia primária: não usar antes da punção arterial pelo hemodinamicista.', page: '363–364' },
      { level: 'critical', title: 'Quando não dar nitrato', description: 'Infarto de ventrículo direito ou uso de sildenafila ou tadalafila.', page: '362' },
    ],
    references: book('Cap. 34, Infarto agudo do miocárdio com supradesnivelamento do segmento ST, p. 355–365.'),
    keywords: ['iam', 'infarto', 'supra', 'iamcsst', 'dor toracica', 'aspirina', 'trombolise', 'trombolitico', 'fibrinolitico', 'angioplastia', 'heparina', 'emergencia'],
  },
  {
    id: 'hipercalemia',
    title: 'Hipercalemia',
    category: 'cardio-metab',
    summaryBadge: 'Cálcio · insulina com glicose · diálise',
    immediateAction:
      'Monitorar e fazer ECG. É urgência se houver alteração no ECG, sintoma ou potássio acima de 6,5 mEq/L: começar pelo cálcio.',
    steps: [
      { text: 'Também é urgência: potássio acima de 5,5 com disfunção renal moderada ou grave e risco de subir rápido, como rabdomiólise ou lise tumoral.', page: '920 e 923' },
      { text: 'Proteger o coração: gluconato de cálcio. Ele não reduz o potássio e nunca deve ser o único tratamento.', page: '920' },
      { text: 'Levar o potássio para dentro da célula: insulina com glicose ou salbutamol inalatório.', page: '921–923' },
      { text: 'Eliminar o potássio: furosemida se a função renal permitir, resina de troca ou diálise.', page: '921' },
      { text: 'Suspender medicações que aumentam o potássio e repetir a dosagem após 2 horas.', page: '920 e 923' },
      { text: 'Disfunção renal grave ou paciente já em diálise: diálise como tratamento inicial.', page: '921–922' },
    ],
    doses: [
      { name: 'Gluconato de cálcio 10%', dose: '10 mL (1 g) EV', howTo: 'Em 100 mL de SG 5%, em 3–5 minutos, com monitor', note: 'Repetir após 5 minutos se o ECG não melhorar. O efeito dura 30–60 minutos.', page: '920–921' },
      { name: 'Insulina regular + glicose', dose: '10 UI + 50 g de glicose', howTo: 'Em 500 mL de SG 10%, EV em 30–60 minutos', note: 'Glicemia acima de 250 mg/dL: pode ir sem glicose.', page: '921' },
      { name: 'Insulina em bolus (mais rápida)', dose: '10 UI EV em bolus', howTo: 'Seguida de 50 mL de glicose 50% em bolus', note: 'Mais risco de hipoglicemia: pode-se manter SG 10% a 50–75 mL/h.', page: '921' },
      { name: 'Salbutamol inalatório (5 mg/mL)', dose: '10–20 mg', howTo: 'Com 5 mL de SF 0,9%, em 10 minutos', note: 'Pode causar angina em coronariopata: evitar.', page: '922' },
      { name: 'Furosemida', dose: '40 mg EV', howTo: 'Início em 30–60 minutos', note: 'Não usar como tratamento único na urgência.', page: '921' },
      { name: 'Poliestirenossulfonato de cálcio', dose: '30–60 g VO', howTo: 'Em 100 mL de manitol 10–20%, de 8/8h até 4/4h', note: 'Contraindicado em obstrução, pós-operatório do trato digestivo e doença inflamatória intestinal.', page: '921' },
    ],
    alerts: [
      { level: 'critical', title: 'Glicemia de hora em hora por 6 horas', description: 'Vale para todos que receberam insulina, pelo risco de hipoglicemia.', page: '921' },
      { level: 'warning', title: 'Cálcio e bicarbonato', description: 'Não infundir juntos: o cálcio precipita.', page: '921' },
    ],
    references: book('Cap. 89, Hipercalemia, p. 914–924.'),
    keywords: ['hipercalemia', 'hiperpotassemia', 'potassio alto', 'k+', 'polarizante', 'sorcal', 'dialise', 'emergencia'],
  },
  {
    id: 'cad-hiperglicemia',
    title: 'Cetoacidose e Estado Hiperosmolar',
    category: 'cardio-metab',
    summaryBadge: 'Volume → potássio → insulina',
    immediateAction:
      'SF 0,9%, 1–1,5 litro na primeira hora. Dosar o potássio antes da insulina: se estiver abaixo de 3,3 mEq/L, repor primeiro.',
    steps: [
      { text: 'Cetoacidose: glicemia acima de 250 mg/dL, pH abaixo de 7,3 e cetonemia. Estado hiperosmolar: glicemia acima de 600 mg/dL e osmolaridade acima de 320 mOsm/kg.', page: '958' },
      { text: 'Após a primeira hora: 250–500 mL/h. SF 0,9% se o sódio corrigido for menor que 135 mEq/L; salina 0,45% se for 135 ou mais.', page: '962 e 965' },
      { text: 'Sódio corrigido = sódio medido + 1,6 a cada 100 mg/dL de glicemia acima de 100.', page: '962' },
      { text: 'Glicemia de 1/1h, com queda de 50–70 mg/dL por hora. Se cair menos, dobrar a infusão de insulina. Se cair mais, reduzir à metade.', page: '963' },
      { text: 'Quando a glicemia chegar a 250 mg/dL (300 no estado hiperosmolar): associar glicose 5% ao soro e manter a insulina.', page: '965–966' },
      { text: 'Desligar a bomba com pelo menos dois: pH acima de 7,3, ânion gap até 12, bicarbonato de 15 ou mais. Esperar no mínimo 1 hora após a primeira insulina regular SC.', page: '963' },
      { text: 'Procurar e tratar o fator desencadeante.', page: '962' },
    ],
    doses: [
      { name: 'Insulina regular em bomba', dose: '0,1 U/kg EV + 0,1 U/kg/h', howTo: 'Ou 0,14 U/kg/h, sem bolus', page: '963' },
      { name: 'Preparo da insulina', dose: '50 U em 250 mL de SF 0,9%', howTo: '5 mL = 1 U. Desprezar os primeiros 50 mL', note: 'A insulina adere ao plástico.', page: '963' },
      { name: 'Potássio abaixo de 3,3', dose: '25 mEq em 1 L de SF 0,9%', howTo: 'Cerca de 1 ampola de 10 mL de KCl 19,1%. Dosar de novo antes da insulina', page: '963' },
      { name: 'Potássio de 3,3 a 5,0', dose: '25 mEq por litro de soro', howTo: 'Dar insulina e dosar o potássio a cada 2–4 horas', page: '963' },
      { name: 'Potássio acima de 5,0', dose: 'Não repor', howTo: 'Dar insulina e dosar o potássio de 2/2 horas', page: '963 e 965' },
      { name: 'Bicarbonato de sódio 8,4%', dose: '100 mEq (100 mL) EV', howTo: 'Em 2 horas, só se o pH for menor que 6,9. Gasometria após 1–2 horas', page: '963' },
    ],
    alerts: [
      { level: 'critical', title: 'Potássio abaixo de 3,3: não iniciar insulina', description: 'Repor o potássio e dosar de novo antes de começar.', page: '963' },
      { level: 'warning', title: 'Estado hiperosmolar', description: 'Ao chegar a 300 mg/dL, pode-se reduzir a insulina para 0,05 U/kg/h e manter a glicemia em 250–300 até a osmolalidade ficar abaixo de 315 e o paciente alerta.', page: '966' },
    ],
    references: book('Cap. 94, Hiperglicemias, p. 958–967.'),
    keywords: ['cad', 'cetoacidose', 'ehh', 'hiperosmolar', 'hiperglicemia', 'diabetes', 'glicose alta', 'acidose', 'emergencia'],
  },
  {
    id: 'ventilacao-mecanica',
    title: 'Ventilação Mecânica Pós-IOT',
    category: 'via-aerea-pcr',
    summaryBadge: 'VC 6 mL/kg · Pplatô < 30',
    immediateAction:
      'Iniciar ventilação protetora imediatamente após a intubação: Volume Corrente (VC) 6 mL/kg de peso predito, PEEP 5–8 cmH₂O, FiO₂ inicial 100% (titular para SatO₂ 92–96%) e FR 14–18 irpm.',
    steps: [
      { text: 'Calcular peso predito pela altura: Homens = 50 + 0,91 × (altura cm − 152,4) · Mulheres = 45,5 + 0,91 × (altura cm − 152,4). Nunca usar peso real em obesos!', page: '82' },
      { text: 'Pulmão normal / SDRA: VC 6 mL/kg peso predito, manter Pressão de Platô ≤ 30 cmH₂O e Driving Pressure (Pplatô − PEEP) < 15 cmH₂O.', page: '82–86' },
      { text: 'Asma / DPOC (obstrutivo): reduzir FR (10–12 irpm), prolongar tempo expiratório (I:E 1:3 a 1:5) e usar PEEP baixa (3–5 cmH₂O) para evitar auto-PEEP e barotrauma.', page: '88–89' },
      { text: 'Coletar gasometria arterial 20–30 min após ajuste inicial e manter cabeceira elevada 30–45° + sedoanalgesia contínua.', page: '85' },
    ],
    doses: [
      { name: 'Modo inicial sugerido', dose: 'VCV ou PCV', howTo: 'VC 6 mL/kg predito · PEEP 5–8 cmH₂O · FiO₂ para SatO₂ 92–96%', page: '82' },
      { name: 'Alarme de Pressão de Pico', dose: '35–40 cmH₂O', howTo: 'Se disparar: checar DOPE (Deslocamento, Obstrução, Pneumotórax, Equipamento)', page: '90' },
      { name: 'SDRA grave (PaO₂/FiO₂ < 150)', dose: 'Prona ≥ 16h/dia', howTo: 'Titular PEEP mais alta + considerar bloqueio neuromuscular se assincronia grave', page: '86' },
    ],
    alerts: [
      { level: 'critical', title: 'Hipotensão súbita após ligar o ventilador', description: 'Pensar em: 1) Auto-PEEP (desconectar do circuito por 10–15s para esvaziar o tórax!), 2) Pneumotórax hipertensivo ou 3) Hipovolemia agravada por pressão positiva.', page: '90' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 6, Ventilação mecânica na emergência, p. 79–94.', year: '2019' },
      { source: 'ATS / ESICM / SCCM Guidelines — Mechanical Ventilation in ARDS', detail: 'Ventilação protetora (VC 4–8 mL/kg predito, Pplatô ≤ 30 cmH₂O) e prona em SDRA moderada/grave.', year: '2024' },
    ],
    keywords: ['vm', 'ventilacao', 'ventilador', 'peep', 'sdra', 'dpoc', 'asma', 'driving pressure', 'iot', 'emergencia'],
  },
  {
    id: 'sedacao-procedimentos',
    title: 'Sedação e Analgesia em Procedimentos (PSA)',
    category: 'via-aerea-pcr',
    summaryBadge: 'Cardioversão · Reduções · Drenagens',
    immediateAction:
      'Monitorização completa (ECG, PA 5/5 min, SatO₂, capnografia se disponível) + material de via aérea pronto à beira-leito. Escolher fármaco conforme estabilidade hemodinâmica e necessidade de analgesia.',
    steps: [
      { text: 'Avaliar via aérea difícil (LEMON), estabilidade hemodinâmica e alergias antes de iniciar.', page: '186' },
      { text: 'Procedimentos dolorosos (redução de luxação/fratura, drenagem): Cetamina isolada OU Fentanil + Propofol/Midazolam (titular em doses pequenas!).', page: '188–190' },
      { text: 'Cardioversão elétrica sincronizada (breve): Etomidato ou Propofol (se PA preservada) ou Midazolam em doses fracionadas.', page: '189' },
      { text: 'Manter vigilância pós-procedimento até retorno completo ao nível basal de consciência.', page: '192' },
    ],
    doses: [
      { name: 'Cetamina (Dissociativa)', dose: '1,0 a 1,5 mg/kg EV lento', howTo: 'Infundir em 30–60s (analgesia + sedação + preserva reflexo de via aérea e PA)', page: '190' },
      { name: 'Propofol', dose: '0,5 a 1,0 mg/kg EV', howTo: 'Seguido de 0,25–0,5 mg/kg a cada 1–3 min se necessário. Evitar em hipotensão!', page: '189' },
      { name: 'Etomidato', dose: '0,1 a 0,15 mg/kg EV', howTo: 'Excelente estabilidade hemodinâmica para cardioversão (pode causar mioclonia)', page: '190' },
      { name: 'Fentanil + Midazolam', dose: 'Fentanil 0,5–1 mcg/kg + Midazolam 0,02–0,05 mg/kg', howTo: 'Fazer Fentanil primeiro, aguardar 2–3 min e titular Midazolam (risco de apneia sinérgica)', page: '188' },
    ],
    alerts: [
      { level: 'critical', title: 'Risco de Depressão Respiratória Sinérgica', description: 'Associar opioide (Fentanil) com benzodiazepínico (Midazolam) ou Propofol potencializa apneia. Titule sempre em alíquotas pequenas com BVM pronto.', page: '188' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 15, Sedação e analgesia em procedimentos, p. 185–193.', year: '2019' },
      { source: 'ACEP Clinical Policy — Procedural Sedation and Analgesia in the ED', detail: 'Segurança de Cetamina, Propofol e Etomidato sem necessidade de jejum absoluto em emergências.', year: '2020 / rev.' },
    ],
    keywords: ['sedacao', 'psa', 'cardioversao', 'reducao', 'cetamina', 'propofol', 'etomidato', 'fentanil', 'midazolam', 'emergencia'],
  },
  {
    id: 'taquiarritmias-fa',
    title: 'Taquiarritmias & Fibrilação Atrial',
    category: 'cardio-metab',
    summaryBadge: 'Instável → Cardioversão · Estável → Droga',
    immediateAction:
      'Primeira pergunta SEMPRE: o paciente está INSTÁVEL? (5 Ds: Dor torácica isquêmica, Dispneia/EAP, Diminuição de consciência, Débito baixo/choque/hipotensão). Se INSTÁVEL → Cardioversão Elétrica Sincronizada imediata!',
    steps: [
      { text: 'INSTÁVEL (qualquer dos 5 Ds): Sedação breve (se consciente e sem atrasar) + Cardioversão Elétrica SINCRONIZADA (TSV/Flutter: 50–100 J · FA: 120–200 J bifásico · TV monomórfica com pulso: 100 J).', page: '382–385' },
      { text: 'ESTÁVEL — QRS estreito regular (TSV): Manobra vagal modificada (Valsalva + elevação de MMII) → se falhar: Adenosina 6 mg EV bolus rápido + flush 20 mL (2ª dose: 12 mg).', page: '383' },
      { text: 'ESTÁVEL — QRS estreito irregular (FA): Controle de FC (Metoprolol EV, Diltiazem ou Amiodarona/Digoxina se IC). Cardioversão química/elétrica só se início < 48h comprovado ou anticoagulado ≥ 3 semanas!', page: '370–374' },
      { text: 'ESTÁVEL — QRS largo regular (presumir TV até prova contrária): Amiodarona 150 mg EV em 10 min (ou cardioversão sincronizada eletiva).', page: '387' },
    ],
    doses: [
      { name: 'Adenosina (TSV regular)', dose: '6 mg → 12 mg EV', howTo: 'Bolus ultrarrápido em acesso proximal + flush imediato 20 mL SF (avisar sensação de mal-estar fugaz)', page: '384' },
      { name: 'Metoprolol (Controle de FC na FA)', dose: '5 mg EV em 2 min', howTo: 'Pode repetir a cada 5 min até máx. 15 mg. Evitar em IC descompensada/asma grave!', page: '371' },
      { name: 'Amiodarona (TV estável / FA)', dose: '150 mg EV em 10 min', howTo: 'Diluir em 100 mL SG 5%; manutenção 1 mg/min por 6h, depois 0,5 mg/min por 18h', page: '387' },
    ],
    alerts: [
      { level: 'critical', title: 'FA Pré-Excitada (WPW — QRS largo e irregular)', description: 'NUNCA usar Adenosina, Betabloqueador, Diltiazem ou Digoxina (risco de degenerar para FV!). Tratar com Cardioversão Elétrica ou Procainamida.', page: '376' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Caps. 35–36, Fibrilação atrial e Taquiarritmias, p. 366–392.', year: '2019' },
      { source: 'AHA / ACC / ACCP / HRS Guideline for Diagnosis and Management of Atrial Fibrillation', detail: 'Controle de frequência, janela de anticoagulação e manejo agudo da FA.', year: '2023' },
    ],
    keywords: ['fa', 'fibrilacao', 'taquicardia', 'tsv', 'flutter', 'cardioversao', 'adenosina', 'amiodarona', 'metoprolol', 'arritmia', 'emergencia'],
  },
  {
    id: 'bradicardias',
    title: 'Bradicardias Sintomáticas',
    category: 'cardio-metab',
    summaryBadge: 'Atropina 1 mg · Marcapasso · DVA',
    immediateAction:
      'Se FC < 50 bpm COM sinais de instabilidade (hipotensão, alteração mental, choque, dor torácica ou IC aguda): Atropina 1 mg EV imediata (atualização AHA 2020/2024!) + preparar Marcapasso Transcutâneo.',
    steps: [
      { text: 'Monitorização, O₂ se hipoxemia, acesso EV, ECG 12 derivações (identificar BAV 2º grau Mobitz II ou BAV total/3º grau!).', page: '394' },
      { text: '1ª linha: Atropina 1 mg EV bolus a cada 3–5 min (máx. 3 mg). Em BAV Mobitz II ou BAVT com QRS largo, a atropina raramente funciona — não atrasar marcapasso!', page: '396' },
      { text: 'Se refratária à Atropina: Marcapasso Transcutâneo (com sedoanalgesia!) OU infusão de Adrenalina (2–10 mcg/min) ou Dopamina (5–20 mcg/kg/min).', page: '397' },
      { text: 'Investigar causas reversíveis: hipercalemia, intoxicação por betabloqueador/BCC/digoxina, IAM inferior, hipotireoidismo.', page: '395' },
    ],
    doses: [
      { name: 'Atropina (Atualização AHA)', dose: '1 mg EV bolus', howTo: 'Repetir a cada 3–5 min até dose máxima total de 3 mg', page: '396' },
      { name: 'Adrenalina Contínua', dose: '2 a 10 mcg/min EV', howTo: 'Titular conforme FC e PA enquanto prepara marcapasso transvenoso', page: '397' },
      { name: 'Marcapasso Transcutâneo', dose: 'FC 60–70 bpm', howTo: 'Aumentar mA até captura elétrica + confirmar pulso mecânico (femoral/carotídeo)', page: '397' },
    ],
    alerts: [
      { level: 'warning', title: 'Paciente com Transplante Cardíaco', description: 'Coração denervado NÃO responde à Atropina — ir direto para Marcapasso ou Adrenalina/Isoproterenol.', page: '396' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 37, Bradicardias, p. 393–401.', year: '2019' },
      { source: 'AHA ACLS Adult Bradycardia Algorithm', detail: 'Atualização da dose inicial de Atropina de 0,5 mg para 1 mg EV bolus (máx. 3 mg).', year: '2020 / 2024' },
    ],
    keywords: ['bradicardia', 'bav', 'bavt', 'bloqueio', 'atropina', 'marcapasso', 'emergencia'],
  },
  {
    id: 'eap-ic-aguda',
    title: 'Edema Agudo de Pulmão (EAP) & IC Aguda',
    category: 'cardio-metab',
    summaryBadge: 'VNI + Nitroglicerina + Furosemida',
    immediateAction:
      'Sentar o paciente (pernas pendentes), iniciar VNI precoce (CPAP 10 cmH₂O ou BiPAP), Vasodilatador EV (Nitroglicerina) se PAS ≥ 110 mmHg e Furosemida EV!',
    steps: [
      { text: 'Classificar perfil hemodinâmico: Quente/Úmido (mais comum — vasodilatador + diurético) vs Frio/Úmido (choque cardiogênico — inotrópico/vasopressor + diurético cauteloso).', page: '404' },
      { text: 'Ventilação Não Invasiva (VNI — CPAP ou BiPAP): reduz drasticamente necessidade de intubação e mortalidade no EAP cardiogênico.', page: '407' },
      { text: 'Se EAP hipertensivo (PAS > 140–160 mmHg): Nitroglicerina EV em bomba (reduz pré e pós-carga rapidamente) + Furosemida EV.', page: '408' },
      { text: 'Investigar fator precipitante (CHAMPIT): SCA, emergência hipertensiva, arritmia, causa mecânica, TEP, infecção, má adesão.', page: '403' },
    ],
    doses: [
      { name: 'Furosemida EV', dose: '40 mg EV (ou 1–2x dose VO diária)', howTo: 'Bolus EV; avaliar diurese em 1–2h (alvo > 100–150 mL/h)', page: '409' },
      { name: 'Nitroglicerina (Tridil)', dose: '10 a 200 mcg/min EV', howTo: '50 mg (1 ampola) + 240 mL SG 5% (= 200 mcg/mL). Iniciar 3–5 mL/h e titular pela PA/dispneia', page: '408' },
      { name: 'VNI (CPAP / BiPAP)', dose: 'CPAP 5–10 cmH₂O', howTo: 'BiPAP se hipercapnia/fadiga: IPAP 12–15 / EPAP 5–8 cmH₂O', page: '407' },
    ],
    alerts: [
      { level: 'critical', title: 'Morfina NÃO é Mais Rotina no EAP', description: 'Diretrizes atuais (ESC 2023) contraindicam uso rotineiro de morfina no EAP (associada a maior taxa de intubação e mortalidade). Priorize VNI + Nitroglicerina!', page: '410' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 38, Insuficiência cardíaca aguda, p. 402–414.', year: '2019' },
      { source: 'ESC Focused Update — Acute and Chronic Heart Failure', detail: 'VNI precoce, diurético EV guiado por resposta e restrição ao uso rotineiro de opioides.', year: '2023' },
    ],
    keywords: ['eap', 'edema agudo', 'ic', 'insuficiencia cardiaca', 'vni', 'cpap', 'bipap', 'furosemida', 'tridil', 'nitroglicerina', 'emergencia'],
  },
  {
    id: 'emergencias-hipertensivas',
    title: 'Emergências Hipertensivas',
    category: 'cardio-metab',
    summaryBadge: 'Com LOA → Droga EV · Sem LOA → VO',
    immediateAction:
      'Diferenciar EMERGÊNCIA (PA ≥ 180×120 COM Lesão de Órgão-Alvo aguda: EAP, SCA, dissecção de aorta, encefalopatia, AVC, eclâmpsia → Droga EV!) de URGÊNCIA (sem LOA → repouso + medicação VO, nunca derrubar PA bruscamente!).',
    steps: [
      { text: 'Regra geral na Emergência Hipertensiva: reduzir no máximo 20–25% da PAM na 1ª hora, depois alvo ~160/100 mmHg em 2–6h (evitar hipoperfusão cerebral/renal!).', page: '417' },
      { text: 'EXCEÇÃO 1 — Dissecção Aguda de Aorta: baixar FC < 60 bpm PRIMEIRO (Esmolol ou Metoprolol EV) e depois PAS < 100–120 mmHg em 20 min (Nitroprussiato)!', page: '422' },
      { text: 'EXCEÇÃO 2 — SCA ou EAP: preferir Nitroglicerina EV (evitar Nitroprussiato na SCA por roubo coronariano).', page: '421' },
      { text: 'EXCEÇÃO 3 — AVC Isquêmico: só baixar PA se > 220×120 mmHg (ou > 185×110 mmHg se candidato a trombólise!).', page: '420' },
    ],
    doses: [
      { name: 'Nitroprussiato de Sódio (Nipride)', dose: '0,25 a 10 mcg/kg/min EV', howTo: '50 mg + 250 mL SG 5% (= 200 mcg/mL), equipo fotossensível. Iniciar 3–5 mL/h e titular', page: '418' },
      { name: 'Nitroglicerina (Tridil)', dose: '5 a 200 mcg/min EV', howTo: '50 mg + 240 mL SG 5% (= 200 mcg/mL). 1ª escolha em SCA e EAP', page: '419' },
      { name: 'Esmolol (Dissecção de Aorta)', dose: 'Ataque 500 mcg/kg + 50–200 mcg/kg/min', howTo: 'Betabloqueador ultracurto EV antes do vasodilatador na dissecção', page: '422' },
    ],
    alerts: [
      { level: 'critical', title: 'NUNCA Usar Nifedipina Sublingual', description: 'Causa queda imprevisível da PA com risco de AVC isquêmico e IAM. Em pseudocrise ou urgência sem LOA, trate dor/ansiedade e ajuste medicação VO.', page: '417' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 39, Emergências hipertensivas, p. 415–427.', year: '2019' },
      { source: 'ESC Guidelines for Management of Elevated BP & Hypertension / SBC', detail: 'Metas de redução pressórica por órgão-alvo e manejo de dissecção/AVC.', year: '2024' },
    ],
    keywords: ['has', 'hipertensao', 'crise hipertensiva', 'nipride', 'nitroprussiato', 'disseccao', 'loa', 'pressao alta', 'emergencia'],
  },
  {
    id: 'tep',
    title: 'Tromboembolismo Pulmonar (TEP)',
    category: 'cardio-metab',
    summaryBadge: 'Wells · Anticoagulação · Trombólise',
    immediateAction:
      'Avaliar estabilidade hemodinâmica: se CHOQUE/HIPOTENSÃO (TEP de alto risco / maciço) → anticoagular + acionar Trombólise sistêmica (Alteplase)! Se estável → escore de Wells + D-dímero/AngioTC + anticoagulação.',
    steps: [
      { text: 'Alta probabilidade (Wells > 4) ou instabilidade: iniciar anticoagulação empírica imediatamente enquanto aguarda AngioTC (se baixo risco de sangramento).', page: '562' },
      { text: 'Baixa/moderada probabilidade (Wells ≤ 4): solicitar D-dímero ajustado pela idade (> 50 anos: idade × 10 ng/mL). Se negativo → exclui TEP!', page: '560' },
      { text: 'Estratificar risco (PESI / sPESI + troponina + dilatação de VD no eco/TC) para definir alta precoce, enfermaria ou UTI.', page: '564' },
      { text: 'TEP maciço (PAS < 90 mmHg por ≥ 15 min): Alteplase 100 mg EV em 2 horas (checar contraindicações absolutas de sangramento).', page: '567' },
    ],
    doses: [
      { name: 'Enoxaparina (Estável)', dose: '1 mg/kg SC 12/12h', howTo: 'Se ClCr < 30 mL/min: 1 mg/kg 1x/dia ou preferir HNF EV', page: '565' },
      { name: 'Rivaroxabana / Apixabana (DOAC)', dose: 'Rivaroxabana 15 mg 12/12h (21d)', howTo: 'Apixabana 10 mg 12/12h (7d) — excelentes opções VO em pacientes estáveis sem DRC grave', page: '566' },
      { name: 'Alteplase (TEP Maciço)', dose: '100 mg EV em 2 horas', howTo: 'Na PCR por TEP: 50 mg EV bolus (pode repetir em 15 min)', page: '567' },
    ],
    alerts: [
      { level: 'warning', title: 'Cuidado com Volume Excessivo no TEP', description: 'Hiper-hidratação distende ainda mais o ventrículo direito e piora o débito cardíaco. Use prova de volume pequena (≤ 500 mL) e inicie Noradrenalina precocemente se hipotenso.', page: '565' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 52, Tromboembolismo pulmonar, p. 555–573.', year: '2019' },
      { source: 'ESC / ERS Guidelines — Acute Pulmonary Embolism', detail: 'D-dímero ajustado por idade, estratificação PESI/VD e uso de DOACs/trombólise.', year: '2019 / rev.' },
    ],
    keywords: ['tep', 'embolia', 'pulmonar', 'wells', 'd-dimero', 'enoxaparina', 'alteplase', 'dispneia', 'emergencia'],
  },
  {
    id: 'avc-eme',
    title: 'AVC Isquêmico & Estado de Mal Epiléptico',
    category: 'via-aerea-pcr',
    summaryBadge: 'TC < 25m · Trombólise · Benzodiazepínico',
    immediateAction:
      'AVC: HGT imediato (descartar hipoglicemia!) + hora exata do último momento visto bem + TC de crânio sem contraste (< 25 min) para janela de trombólise (< 4,5h). ESTADO DE MAL (> 5 min): Midazolam IM/EV ou Diazepam EV imediato!',
    steps: [
      { text: 'AVC ISQUÊMICO (< 4,5h sem sangramento na TC e sem contraindicações): manter PA < 185×110 mmHg e iniciar Trombólise (Alteplase 0,9 mg/kg ou Tenecteplase 0,25 mg/kg — atualização AHA/ESO 2023/2024!).', page: '696–700' },
      { text: 'AVC com oclusão de grande vaso (< 6h a 24h): acionar Trombectomia Mecânica.', page: '702' },
      { text: 'ESTADO DE MAL EPILÉPTICO — 1ª linha (0–5 min): Diazepam 10 mg EV (ou Midazolam 10 mg IM se sem acesso EV!). Repetir 1x após 5 min se persistir.', page: '760' },
      { text: 'ESTADO DE MAL — 2ª linha (5–20 min): Fenitoína 20 mg/kg EV em SF 0,9% (máx. 50 mg/min, monitorizado) ou Levetiracetam 60 mg/kg EV (máx. 4,5 g). Se refratário → IOT + Propofol/Midazolam contínuo.', page: '761–763' },
    ],
    doses: [
      { name: 'Alteplase (AVC < 4,5h)', dose: '0,9 mg/kg EV (máx. 90 mg)', howTo: '10% em bolus (1 min) + 90% em bomba em 60 min (alternativa atual: Tenecteplase 0,25 mg/kg bolus único)', page: '699' },
      { name: 'Midazolam IM / Diazepam EV (Crise)', dose: 'Midazolam 10 mg IM · Diazepam 10 mg EV', howTo: '1ª linha imediata no estado de mal epiléptico', page: '760' },
      { name: 'Fenitoína (2ª linha EME)', dose: '20 mg/kg EV', howTo: 'Diluir SOMENTE em SF 0,9% (precipita em SG 5%!), velocidade máx. 50 mg/min', page: '761' },
    ],
    alerts: [
      { level: 'critical', title: 'Checar Glicemia Capilar (HGT) Imediatamente', description: 'Hipoglicemia mimetiza perfeitamente AVC focal e causa crise convulsiva refratária — corrija antes de qualquer outra medida!', page: '694 e 759' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 66 (AVC, p. 690–707) e Cap. 72 (Estado de mal epiléptico, p. 757–766).', year: '2019' },
      { source: 'AHA/ASA Stroke Guidelines & ESO 2023 / AES Status Epilepticus', detail: 'Trombólise com Alteplase/Tenecteplase < 4,5h e sequência Midazolam/Diazepam → Fenitoína/Levetiracetam.', year: '2023 / 2024' },
    ],
    keywords: ['avc', 'derrame', 'trombolise', 'alteplase', 'tenecteplase', 'convulsao', 'epilepsia', 'estado de mal', 'diazepam', 'fenitoina', 'emergencia'],
  },
  {
    id: 'hda',
    title: 'Hemorragia Digestiva Alta (HDA)',
    category: 'choque-sepse',
    summaryBadge: 'Ressuscitação · IBP · Terlipressina',
    immediateAction:
      '2 acessos calibrosos (16–18G) + ressuscitação volêmica + estratégia transfusional restritiva (transfundir concentrado de hemácias se Hb < 7 g/dL!). Iniciar IBP EV; se suspeita de cirrose/varizes → associar Terlipressina/Octreotide + Ceftriaxona!',
    steps: [
      { text: 'Estabilizar hemodinamicamente primeiro; considerar IOT para proteção de via aérea se hematêmese maciça ou rebaixamento de consciência.', page: '817' },
      { text: 'Transfusão restritiva: alvo Hb 7–9 g/dL (em varizes, hipertransfusão aumenta pressão portal e ressangramento!).', page: '818' },
      { text: 'HDA NÃO varicosa: Omeprazol EV (80 mg ataque + 8 mg/h ou 40 mg 12/12h) + EDA em até 24h.', page: '820' },
      { text: 'HDA VARICOSA (cirrótico): Terlipressina (ou Octreotide) + Ceftriaxona 1 g EV/dia (profilaxia PBE por 5–7d) + EDA em até 12h!', page: '822' },
    ],
    doses: [
      { name: 'Omeprazol EV', dose: '80 mg EV bolus', howTo: 'Seguido de 40 mg EV 12/12h (ou 8 mg/h em BIC se alto risco endoscópico)', page: '820' },
      { name: 'Terlipressina (Suspeita de Varizes)', dose: '2 mg EV 4/4h (ou Octreotide 50 mcg + 50 mcg/h)', howTo: 'Iniciar imediatamente na suspeita de cirrose antes mesmo da EDA', page: '822' },
      { name: 'Ceftriaxona (Cirrótico com HDA)', dose: '1 g EV 24/24h por 5–7 dias', howTo: 'Reduz infecção (PBE), ressangramento e mortalidade (Baveno VII)', page: '822' },
    ],
    alerts: [
      { level: 'warning', title: 'Ácido Tranexâmico NÃO é Rotina na HDA', description: 'O estudo HALT-IT (Lancet 2020) mostrou que ácido tranexâmico não reduz mortalidade na HDA e aumenta eventos tromboembólicos.', page: '819' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Cap. 79, Hemorragia digestiva alta, p. 815–825.', year: '2019' },
      { source: 'Baveno VII Consensus (2022) & ACG Clinical Guideline UGIB', detail: 'Transfusão restritiva (Hb < 7), Ceftriaxona + vasoconstritor esplâncnico e EDA < 12h em varizes.', year: '2022' },
    ],
    keywords: ['hda', 'hemorragia digestiva', 'hematemese', 'melena', 'varizes', 'terlipressina', 'octreotide', 'omeprazol', 'emergencia'],
  },
  {
    id: 'intoxicacoes-antidotos',
    title: 'Intoxicações Exógenas & Antídotos',
    category: 'choque-sepse',
    summaryBadge: 'ABCDE · Carvão < 1–2h · Antídotos',
    immediateAction:
      'Tratar o paciente, não apenas o veneno! ABCDE + HGT + ECG (checar QRS > 100 ms e QTc!) + reconhecer a toxíndrome. Carvão ativado (1 g/kg) apenas se ingestão < 1–2h e via aérea protegida.',
    steps: [
      { text: 'Descontaminação: Carvão ativado 50 g (1 g/kg) VO/SNG se < 1–2h e paciente alerta (NÃO usar em cáusticos, hidrocarbonetos, metais/lítio ou álcoois!). Lavagem gástrica NÃO é rotina.', page: '1120–1122' },
      { text: 'Síndrome Opioide (miose + bradipneia + coma): Naloxona EV/IM/IN titulando para restaurar respiração.', page: '1144' },
      { text: 'Síndrome Colinérgica (organofosforados — miose, sialorreia, broncorreia, bradicardia): Atropina em doses altas dobrando até secar secreções pulmonares!', page: '1164' },
      { text: 'Antidepressivo Tricíclico (QRS > 100 ms ou arritmia): Bicarbonato de Sódio 8,4% 1–2 mEq/kg EV bolus!', page: '1140' },
    ],
    doses: [
      { name: 'Naloxona (Opioides)', dose: '0,04 a 0,4 mg EV/IM', howTo: 'Titular a cada 2–3 min até FR adequada (evitar abstinência abrupta)', page: '1144' },
      { name: 'N-Acetilcisteína (Paracetamol)', dose: '150 mg/kg EV em 1h', howTo: 'Depois 50 mg/kg em 4h + 100 mg/kg em 16h (guiar pelo nomograma de Rumack-Matthew após 4h)', page: '1138' },
      { name: 'Atropina (Organofosforados)', dose: '1 a 2 mg EV (dobrar a cada 3–5 min)', howTo: 'Alvo: ausculta pulmonar limpa (secar broncorreia!), não o tamanho da pupila', page: '1164' },
      { name: 'Bicarbonato 8,4% (Tricíclicos)', dose: '1 a 2 mEq/kg EV bolus', howTo: 'Se QRS > 100 ms — repetir até estreitar QRS (alvo pH 7,45–7,55)', page: '1140' },
    ],
    alerts: [
      { level: 'critical', title: 'Cuidado Extremo com Flumazenil!', description: 'NUNCA fazer Flumazenil se suspeita de co-ingestão de tricíclicos, uso crônico de benzodiazepínico ou história de epilepsia — pode precipitar estado de mal epiléptico intratável!', page: '1143' },
    ],
    references: [
      { source: EMERGENCY_BOOK, detail: 'Caps. 108–111, Intoxicações exógenas e antídotos, p. 1118–1174.', year: '2019' },
      { source: 'AHA Focused Update — Toxicology & Poisoning in Cardiac Arrest', detail: 'Uso de Naloxona, Bicarbonato de Sódio, Emulsão Lipídica e manejo de intoxicações graves.', year: '2023' },
    ],
    keywords: ['intoxicacao', 'veneno', 'antidoto', 'naloxona', 'carvao', 'paracetamol', 'acetilcisteina', 'organofosforado', 'triciclico', 'flumazenil', 'emergencia'],
  },
];
