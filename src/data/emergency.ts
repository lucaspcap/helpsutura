import type { ClinicalAlert, ClinicalReference } from './types';

export type EmergencyCategory = 'via-aerea-pcr' | 'choque-sepse' | 'cardio-metab';

/** `page`: página impressa do livro. Se vier de diretriz, o nome dela aparece antes da página (ex.: 'ILAS 2026, p. 12'). */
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

const AMIB_SBPT: ClinicalReference = {
  source: 'AMIB e SBPT: Orientações Práticas em Ventilação Mecânica',
  detail: 'Via aérea e intubação, p. 53–58. Arquivo publicado pela AMIB em março de 2026.',
};
const SBC_2019 = (detail: string): ClinicalReference => ({
  source: 'Sociedade Brasileira de Cardiologia: Ressuscitação e Cuidados Cardiovasculares de Emergência',
  detail: `${detail} Arq Bras Cardiol. 2019;113(3):449-663.`,
  year: '2019',
});
const ILAS: ClinicalReference = {
  source: 'Instituto Latino Americano de Sepse (ILAS): Protocolo de tratamento da sepse, adulto',
  detail: 'Revisão de julho de 2026, p. 6–15.',
  year: '2026',
};

/** Resumo do livro, atualizado com diretrizes brasileiras. Não incluir nada que não esteja na página citada. */
export const EMERGENCY_PROTOCOLS: EmergencyProtocol[] = [
  {
    id: 'sri-via-aerea',
    title: 'Sequência Rápida de Intubação (SRI)',
    category: 'via-aerea-pcr',
    summaryBadge: '7 passos · hipnótico + bloqueador',
    immediateAction:
      'Pré-oxigenar por 3 a 5 minutos, corrigir a pressão antes de induzir e aplicar hipnótico e bloqueador neuromuscular em bolus, começando pelo hipnótico.',
    steps: [
      { text: 'Preparação: monitor com capnografia em onda, de preferência dois acessos, laringoscópio e tubos testados (o escolhido e um 0,5 mm menor), medicações e material de via aérea de resgate.', page: '24' },
      { text: 'Pré-oxigenação: oxigênio a 100% por 3 a 5 minutos, com a cabeceira a 25–30° ou sentado. Não ventilar, exceto se SatO₂ abaixo de 93%. Cânula nasal a 5–15 L/min após a indução prolonga a apneia sem dessaturação.', page: '15 e 24 · AMIB/SBPT, p. 55' },
      { text: 'Pré-oxigenar com VNI, se disponível: doença pulmonar com PaO₂/FiO₂ abaixo de 150 ou obesidade grau 3. Considerar cânula nasal de alto fluxo se a laringoscopia parecer difícil e demorada.', page: 'AMIB/SBPT, p. 55' },
      { text: 'Escore MACOCHA de 3 ou mais prevê intubação difícil: considerar videolaringoscópio, se o operador for experiente e não houver muita secreção.', page: 'AMIB/SBPT, p. 54 e 57' },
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
      { name: 'Rocurônio', dose: '1,5 mg/kg EV', howTo: 'Bloqueador · início em menos de 120 s · dura 58–67 min', note: 'Alternativa à succinilcolina. Início e duração são do livro, que usa 1 mg/kg; com a dose maior, a duração pode ser mais longa.', page: 'AMIB/SBPT, p. 57 · livro, p. 19' },
      { name: 'Fentanila (uso seletivo)', dose: '3 mcg/kg EV', howTo: 'Lento, 3–5 min antes da indução', note: 'Não é de rotina, porque causa hipotensão. Só em crise hipertensiva com sangramento intracraniano ativo ou dissecção de aorta.', page: '15 e 25' },
    ],
    alerts: [
      { level: 'critical', title: 'Via aérea falha: pedir ajuda e mudar de plano', description: 'Não conseguiu intubar e não mantém a oxigenação com bolsa-valva-máscara ou dispositivo extraglótico: cricotireotomia. Duas tentativas sem sucesso de profissional experiente, mas oxigenando: videolaringoscópio, endoscopia flexível, dispositivo extraglótico ou cricotireotomia.', page: 'AMIB/SBPT, p. 53' },
      { level: 'critical', title: 'Quando não usar succinilcolina', description: 'História pessoal ou familiar de hipertermia maligna; miopatias; doença neuromuscular progressiva, como ELA; e a partir do 3º dia de queimadura extensa, esmagamento, AVC ou Guillain-Barré.', page: '18–19' },
      { level: 'warning', title: 'Potássio alto ou doença renal', description: 'Isoladamente, não contraindicam a succinilcolina segundo o livro, desde que o ECG não mostre instabilidade de membrana.', page: '19' },
      { level: 'warning', title: 'Ajuste da dose', description: 'Hipnótico: calcular pela massa ideal; no obeso mórbido, somar 30% do excesso de massa; no idoso, reduzir 30–50%. Bloqueador: calcular pela massa total.', page: '16 e 18' },
    ],
    references: [...book('Cap. 2, Via aérea, p. 11–26.'), AMIB_SBPT],
    keywords: ['sri', 'iot', 'intubacao', 'intubar', 'tubo', 'via aerea', 'indução', 'bloqueador', 'fentanil', 'ketamina', 'macocha', 'videolaringoscopio', 'cricotireotomia', 'via aerea dificil', 'emergencia'],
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
      { text: 'Após o 3º choque: amiodarona ou lidocaína, e tratar causas reversíveis. A 2ª dose da amiodarona vem após o 5º choque.', page: '38 e 49 · SBC 2019, p. 484' },
      { text: 'AESP ou assistolia: RCP por 2 minutos e adrenalina o mais cedo possível, a cada 3–5 minutos.', page: '38 e 49' },
      { text: 'Ventilação: 30 compressões para 2 ventilações. Com via aérea avançada, 1 ventilação a cada 6 segundos, sem parar as compressões.', page: '49' },
      { text: 'Causas reversíveis: hipovolemia, hipóxia, acidose, potássio alto ou baixo, hipotermia; pneumotórax hipertensivo, tamponamento, intoxicação, TEP e infarto.', page: '44' },
    ],
    doses: [
      { name: 'Desfibrilação', dose: '120–200 J bifásico', howTo: 'Conforme o fabricante. Monofásico: 360 J', note: 'Se não souber o aparelho, usar a carga máxima.', page: '32' },
      { name: 'Adrenalina', dose: '1 mg EV ou IO', howTo: 'A cada 3–5 minutos', note: 'Chocável: após o 2º choque. Não chocável: o mais cedo possível.', page: '38' },
      { name: 'Amiodarona', dose: '300 mg EV ou IO', howTo: 'Bolus após o 3º choque. Segunda dose: 150 mg após o 5º', page: '38' },
      { name: 'Lidocaína', dose: '1–1,5 mg/kg EV', howTo: 'No lugar da amiodarona. Se a FV ou TV persistir: segunda dose de 0,5–0,75 mg/kg', page: 'SBC 2019, p. 484' },
      { name: 'Sulfato de magnésio (torsades)', dose: '1–2 g EV em bolus', howTo: 'Em 10 mL de SG 5%, em 1 minuto. Manutenção: 0,5–2 g/h', page: '37–38' },
      { name: 'Cálcio (potássio alto)', dose: 'Gluconato 10%: 15–30 mL EV', howTo: 'A cada 2–5 minutos. Outra opção: cloreto de cálcio 10%, 5–10 mL EV', note: 'Não é de rotina na parada. Não infundir junto com bicarbonato na mesma via.', page: '38 · SBC 2019, p. 485' },
      { name: 'Bicarbonato de sódio 8,4%', dose: '1 mEq/kg EV', howTo: 'Repetir metade da dose a cada 5–15 minutos, se necessário', note: 'Não é de rotina. Para potássio alto, acidose metabólica grave já conhecida ou intoxicação por tricíclico.', page: 'SBC 2019, p. 485 · livro, p. 37–38' },
      { name: 'Alteplase (TEP)', dose: '50 mg EV em bolus', howTo: 'Pode repetir após 15 minutos', note: 'TEP confirmado ou suspeito como causa da parada. Não usar para infarto durante a parada.', page: '38' },
    ],
    alerts: [
      { level: 'critical', title: 'Não hiperventilar', description: 'Mais de 10 ventilações por minuto reduzem o débito cardíaco. Checar o pulso em até 10 segundos.', page: '48–49' },
      { level: 'warning', title: 'Linha reta no monitor', description: 'Antes de confirmar assistolia: checar cabos e conexões, aumentar o ganho e mudar a derivação.', page: '45' },
    ],
    references: [...book('Cap. 3, Atendimento à parada cardiorrespiratória, p. 27–53.'), SBC_2019('Lidocaína, cálcio e bicarbonato na parada, p. 484–485.')],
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
      { text: 'Procurar sinais de má perfusão: pele fria e úmida, confusão, lactato alto, diurese abaixo de 0,5 mL/kg/h e enchimento capilar acima de 3 segundos. Medir o enchimento capilar de novo a cada 30 minutos.', page: '125 · ILAS 2026, p. 8 e 13' },
      { text: 'Se o choque não for revertido rapidamente: cateter arterial para monitorar a pressão e cateter venoso central para volume e drogas vasoativas.', page: '128' },
      { text: 'Volume: cristaloide, de preferência Ringer lactato, em alíquotas de 300–500 mL. Parar logo se não houver resposta.', page: '129' },
      { text: 'Hipotensão persistente após volume: iniciar vasopressor. Ele pode começar enquanto o volume ainda corre, em veia periférica. Se o uso for prolongado, providenciar acesso central.', page: '129 · ILAS 2026, p. 13' },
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
    references: [
      ...book('Cap. 10, Choque, p. 122–132. Anexo, Drogas no departamento de emergência, p. 1255–1256.'),
      { ...ILAS, detail: 'Revisão de julho de 2026, p. 8 e 13. Texto sobre sepse: enchimento capilar e vasopressor em veia periférica.' },
    ],
    keywords: ['choque', 'dva', 'droga vasoativa', 'vasopressor', 'norepinefrina', 'nora', 'dobuta', 'pam', 'diluicao', 'hipotensao', 'emergencia'],
  },
  {
    id: 'sepse-1h',
    title: 'Sepse e Choque Séptico',
    category: 'choque-sepse',
    summaryBadge: 'Antibiótico em até 1 h · até 30 mL/kg em 3 h',
    immediateAction:
      'Colher lactato e culturas, iniciar o antibiótico em até 1 hora e, se houver má perfusão, dar cristaloide, até 30 mL/kg, começando na 1ª hora.',
    steps: [
      { text: 'Reconhecer a má perfusão: pele fria, enchimento capilar acima de 3 segundos, livedo, cianose de extremidades, confusão ou oligúria.', page: '138 · ILAS 2026, p. 8' },
      { text: 'Colher lactato e 2 pares de hemocultura de punções diferentes, além de exames do foco suspeito.', page: '136' },
      { text: 'Antibiótico de amplo espectro em até 1 hora, de preferência após as culturas. Exceção: sem disfunção orgânica aparente e com baixo risco de sepse, dá para investigar por até 3 horas antes.', page: '139–140 · ILAS 2026, p. 6' },
      { text: 'Volume: até 30 mL/kg de cristaloide, de preferência Ringer lactato. Começar na 1ª hora e terminar em até 3 horas. Reavaliar a resposta e o pulmão antes e depois de cada bolus; no cardiopata, pode ser preciso infundir mais devagar.', page: '138 · ILAS 2026, p. 12' },
      { text: 'PAM abaixo de 65 mmHg: noradrenalina ainda na 1ª hora, podendo começar em veia periférica. Se a hipotensão ameaçar a vida, iniciar antes ou durante o volume.', page: 'ILAS 2026, p. 13' },
      { text: 'Meta de PAM: 65 mmHg. Com 65 anos ou mais, 60–65 em casos selecionados, avaliando a perfusão.', page: 'ILAS 2026, p. 11' },
      { text: 'Noradrenalina em dose crescente: associar vasopressina. Adrenalina em casos selecionados.', page: 'ILAS 2026, p. 13' },
      { text: 'Investigar e controlar o foco, idealmente nas primeiras 6 horas (drenar, desbridar, retirar dispositivo). Transferir para a unidade de internação ou UTI.', page: '138 · ILAS 2026, p. 11' },
    ],
    doses: [
      { name: 'Pneumonia da comunidade', dose: 'Betalactâmico + macrolídeo', howTo: 'Exemplo: ceftriaxona + claritromicina', note: 'Alternativa: quinolona respiratória. O quadro do livro não traz as doses.', page: '1256' },
      { name: 'Pneumonia hospitalar tardia', dose: 'Cefepime ou piperacilina-tazobactam', howTo: 'Com instabilidade hemodinâmica, associar vancomicina', note: 'O quadro do livro não traz as doses.', page: '1256' },
      { name: 'Abdome agudo perfurativo', dose: 'Ampicilina-sulbactam', howTo: 'Alternativa: cefotaxima', note: 'O quadro do livro não traz as doses.', page: '140' },
      { name: 'Meningite bacteriana', dose: 'Ceftriaxona 2 g EV 12/12h', howTo: 'Associada a dexametasona. O quadro do livro não traz a dose da dexametasona', page: '1256' },
      { name: 'Pielonefrite', dose: 'Ciprofloxacino 400 mg EV 12/12h', howTo: 'Alternativa: ceftriaxona 2 g/dia', page: '1256' },
      { name: 'Infecção de cateter central', dose: 'Vancomicina 1 g EV 12/12h', howTo: 'Se houver Gram-negativos: associar cefepime 2 g EV 12/12h', page: '1256' },
      { name: 'Noradrenalina', dose: '0,05–2 mcg/kg/min', howTo: '4 ampolas + 234 mL de SF 0,9% ou SG 5%. 1 mL/h = cerca de 1 mcg/min', note: 'Outras drogas na ficha de choque.', page: '139' },
      { name: 'Hidrocortisona (choque séptico)', dose: '200 mg/dia EV', howTo: '50 mg a cada 6 horas ou infusão contínua', note: 'Pode ser considerada no choque séptico, caso a caso. Vigiar glicemia e sódio.', page: 'ILAS 2026, p. 15' },
    ],
    alerts: [
      { level: 'critical', title: 'O acesso central não pode atrasar o tratamento', description: 'Passar o cateter venoso central não deve atrasar volume nem antibiótico.', page: '138' },
      { level: 'warning', title: 'Escolha do antibiótico', description: 'Considerar foco, uso prévio de antibiótico, internação recente, imunossupressão, dispositivos invasivos e a resistência local.', page: '139' },
    ],
    references: [...book('Cap. 11, Sepse, p. 133–143. Anexo, Antibioticoterapia empírica, p. 1256.'), ILAS],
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
      { text: 'Hipotensão no adulto: 1–2 litros de cristaloide, rápido. Na criança: 5–10 mL/kg nos primeiros 5 minutos, até 30 mL/kg na primeira hora.', page: '168–169 · SBP 2021, p. 5' },
      { text: 'Sem melhora com a adrenalina IM: infusão EV contínua de adrenalina.', page: 'SBC 2019, p. 525' },
      { text: 'Depois da adrenalina: broncodilatador se houver broncoespasmo. Anti-histamínico é segunda linha. Corticoide só como adjuvante: não há prova de que evite a reação bifásica.', page: '168–169 · SBP 2021, p. 6 · SBP 2025, p. 5' },
    ],
    doses: [
      { name: 'Adrenalina IM, adulto', dose: '0,3–0,5 mg', howTo: '0,3–0,5 mL da ampola de 1 mg/mL, no vasto lateral da coxa', page: '168–169' },
      { name: 'Adrenalina IM, criança', dose: '0,01 mg/kg, máximo de 0,3 mg', howTo: '0,01 mL/kg da ampola de 1 mg/mL. Adolescente: 0,2–0,5 mg', page: 'SBP 2021, p. 5' },
      { name: 'Adrenalina em infusão, sem resposta à IM', dose: '5–15 mcg/min EV', howTo: '6 ampolas (1 mg cada) + 94 mL de SF 0,9%: 5–15 mL/h', note: '1 mL/h = cerca de 1 mcg/min. Adulto.', page: 'SBC 2019, p. 525 · preparo: livro, p. 1255' },
      { name: 'Adrenalina EV em bolus (exceção)', dose: '0,1 mg EV', howTo: 'Diluir 1 ampola (1 mg) para 10 mL e fazer 1 mL', note: 'Só na hipotensão profunda que não respondeu ao volume ou a várias doses IM. Na parada, seguir a ficha de PCR.', page: '169 · SBP 2021, p. 5' },
      { name: 'Hidrocortisona', dose: '200–300 mg EV', howTo: 'Criança: 5–10 mg/kg, máximo de 300 mg', note: 'Adjuvante: não substitui nem atrasa a adrenalina. Só começa a agir após 4–6 horas.', page: '168–169' },
      { name: 'Difenidramina', dose: '25–50 mg EV', howTo: 'Infundir em 5 minutos. Criança: 1 mg/kg, máximo de 50 mg', page: '168' },
      { name: 'Sulfato de magnésio (broncoespasmo grave)', dose: '1–2 g EV', howTo: 'Em 100 mL de SF 0,9%, em 20–30 minutos. Criança: 25–50 mg/kg', page: '168–169' },
      { name: 'Glucagon (usa betabloqueador)', dose: '1–5 mg EV', howTo: 'Em 5 minutos. Pode repetir a cada 5 minutos. Se a hipotensão persistir: 5–15 mcg/min', page: '168–169' },
    ],
    alerts: [
      { level: 'critical', title: 'Adrenalina EV só diluída e só sem resposta à IM', description: 'A via EV tem mais efeitos adversos, como arritmias. Nunca aplicar a ampola pura na veia.', page: '167–169' },
      { level: 'warning', title: 'Observação', description: 'Caso leve: no mínimo 6–8 horas. Caso grave: 24–48 horas. Prolongar se houver reação tardia prévia, anafilaxia grave prévia ou uso de betabloqueador. Refratária: UTI.', page: 'SBP 2021, p. 6 · livro, p. 169' },
    ],
    references: [
      ...book('Cap. 13, Anafilaxia e outras alergias, p. 163–173.'),
      { source: 'Sociedade Brasileira de Pediatria: Anafilaxia, atualização 2021', detail: 'Doses, volume e tempo de observação, p. 5–6.', year: '2021' },
      { source: 'Sociedade Brasileira de Pediatria: Corticosteroides sistêmicos em doenças alérgicas', detail: 'Corticoide na anafilaxia, p. 4–5.', year: '2025' },
      SBC_2019('Anafilaxia, p. 525.'),
    ],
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
      { text: 'Dor: nitrato sublingual primeiro, depois EV se necessário, respeitando as contraindicações. Morfina e betabloqueador conforme o caso.', page: '362' },
      { text: 'AAS para todos, exceto alérgicos, e um segundo antiagregante conforme a estratégia.', page: '362–364' },
      { text: 'Reperfusão: dor por mais de 20 minutos e menos de 12 horas, que não melhora com nitrato, com critério no ECG.', page: '362' },
      { text: 'Angioplastia primária é preferida. Do primeiro contato médico ao balão: até 90 minutos no próprio hospital ou até 120 minutos se precisar transferir.', page: '362 · SBC 2015, p. 3' },
      { text: 'Se for demorar mais: fibrinolítico, com meta de início em 10 minutos e no máximo 30 minutos após a chegada. Depois, coronariografia em 2–24 horas.', page: '363 · SBC 2015, p. 3' },
      { text: 'Sem reperfusão (queda do supra menor que 50%), piora ou instabilidade: angioplastia de resgate.', page: '363–364' },
      { text: 'Dor há 12–24 horas: angioplastia se houver isquemia persistente ou instabilidade. Nos demais casos, pode ser considerada.', page: 'SBC 2015, p. 34 · SBC 2019, p. 506' },
    ],
    doses: [
      { name: 'AAS', dose: '300 mg VO', howTo: 'Manutenção: 100 mg/dia', page: '362' },
      { name: 'Clopidogrel com fibrinolítico', dose: 'Até 74 anos: 300 mg VO', howTo: '75 anos ou mais: 75 mg, sem dose de ataque', note: 'Manutenção: 75 mg/dia.', page: 'SBC 2015, p. 4 e 17' },
      { name: 'Clopidogrel sem fibrinolítico', dose: '600 mg ou 300 mg VO', howTo: '600 mg se for para coronariografia em menos de 6 horas. 300 mg se não for ou for depois', note: 'Na angioplastia primária, usar na falta de prasugrel ou ticagrelor.', page: '362 e 364' },
      { name: 'Ticagrelor', dose: '180 mg VO', howTo: 'Manutenção: 90 mg de 12/12h', note: 'Não usar com fibrinolítico.', page: '362 e 364 · SBC 2015, p. 17' },
      { name: 'Prasugrel (angioplastia)', dose: '60 mg VO', howTo: 'Manutenção: 10 mg/dia', note: 'Não usar com AVC ou AIT prévio, acima de 75 anos, abaixo de 65 kg ou com fibrinolítico. Nesses casos, escolher outro antiagregante.', page: '364 · SBC 2015, p. 17 · SBC 2019, p. 502' },
      { name: 'Tenecteplase', dose: '30–50 mg EV em bolus', howTo: 'Menos de 60 kg: 30 mg · 60–70: 35 mg · 70–80: 40 mg · 80–90: 45 mg · acima de 90: 50 mg', note: 'Acima de 75 anos: metade da dose.', page: '363 · SBC 2019, p. 505' },
      { name: 'Alteplase', dose: '15 mg EV em bolus', howTo: 'Acima de 65 kg: depois 50 mg em 30 min e 35 mg em 1 h. Abaixo de 65 kg: 0,75 mg/kg em 30 min e 0,5 mg/kg em 60 min', page: '363' },
      { name: 'Estreptoquinase', dose: '1.500.000 U EV', howTo: 'Em 1 hora, com o médico ao lado', note: 'Hipotensão grave: reduzir ou suspender por um tempo.', page: '363' },
      { name: 'Enoxaparina com alteplase', dose: '30 mg EV + 1 mg/kg SC', howTo: 'SC 15 min após o bolus e a cada 12h. Acima de 75 anos: sem bolus, 0,75 mg/kg SC 12/12h', note: 'Clearance abaixo de 30 mL/min: 1 mg/kg a cada 24h.', page: '363 · SBC 2019, p. 504' },
    ],
    alerts: [
      { level: 'critical', title: 'Contraindicações absolutas ao fibrinolítico', description: 'Sangramento intracraniano prévio; AVC isquêmico nos últimos 3 meses (exceto nas últimas 4,5 horas); tumor ou lesão vascular no sistema nervoso central; trauma importante na cabeça ou no rosto nos últimos 3 meses; sangramento ativo ou diátese hemorrágica; dissecção aguda de aorta.', page: '363' },
      { level: 'warning', title: 'Contraindicações relativas ao fibrinolítico', description: 'AVC isquêmico há mais de 3 meses; gravidez; uso de antagonista da vitamina K; sangramento interno há menos de 2–4 semanas; RCP traumática ou prolongada; cirurgia de grande porte há menos de 3 semanas; PA acima de 180 × 100 mmHg; úlcera péptica ativa. Só para estreptoquinase: uso anterior dela.', page: '363' },
      { level: 'critical', title: 'Heparina e enoxaparina', description: 'Após estreptoquinase: não usar nas primeiras 24 horas. Na angioplastia primária: não usar antes da punção arterial pelo hemodinamicista.', page: '363–364' },
      { level: 'critical', title: 'Ticagrelor e prasugrel com fibrinolítico', description: 'Não usar. Com fibrinolítico, o segundo antiagregante é o clopidogrel.', page: 'SBC 2015, p. 17' },
      { level: 'critical', title: 'Quando não dar nitrato', description: 'PA sistólica abaixo de 90 mmHg, suspeita de infarto de ventrículo direito, sildenafila nas últimas 24 horas ou tadalafila nas últimas 48 horas.', page: '362 · SBC 2015, p. 4 · SBC 2019, p. 502' },
    ],
    references: [
      ...book('Cap. 34, Infarto agudo do miocárdio com supradesnivelamento do segmento ST, p. 355–365.'),
      { source: 'Sociedade Brasileira de Cardiologia: V Diretriz de Infarto com Supradesnível do Segmento ST', detail: 'Tempos, nitrato e antiagregantes, p. 3–4, 17 e 34. Arq Bras Cardiol. 2015;105(2):1-105.', year: '2015' },
      SBC_2019('Síndromes coronarianas, p. 502–506.'),
    ],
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
      { level: 'warning', title: 'Ciclossilicato de zircônio', description: 'Outro medicamento que elimina potássio, registrado na Anvisa para adultos. Em 2025, a recomendação inicial da Conitec foi não incorporar ao SUS. Conferir a bula e a disponibilidade no serviço.', page: 'Conitec 2025' },
    ],
    references: [
      ...book('Cap. 89, Hipercalemia, p. 914–924.'),
      { source: 'Conitec: Ciclossilicato de zircônio sódico, relatório para a sociedade nº 522', detail: 'Registro na Anvisa e recomendação inicial. Decisão final não conferida.', year: '2025' },
    ],
    keywords: ['hipercalemia', 'hiperpotassemia', 'potassio alto', 'k+', 'polarizante', 'sorcal', 'dialise', 'emergencia'],
  },
  {
    id: 'cad-hiperglicemia',
    title: 'Cetoacidose e Estado Hiperosmolar',
    category: 'cardio-metab',
    summaryBadge: 'Volume → potássio → insulina',
    immediateAction:
      'SF 0,9%, 15–20 mL/kg na primeira hora, se coração e rim permitirem. Dosar o potássio antes da insulina: se estiver abaixo de 3,3 mEq/L, repor primeiro.',
    steps: [
      { text: 'Cetoacidose: glicemia acima de 200 mg/dL, pH venoso abaixo de 7,3 ou bicarbonato abaixo de 15 mEq/L, e cetonemia de 3 mmol/L ou mais (ou cetonúria de 2+ ou mais).', page: 'SBD 2026' },
      { text: 'Estado hiperosmolar: glicemia acima de 600 mg/dL e osmolalidade efetiva acima de 320 mOsm/kg, com pH acima de 7,3, bicarbonato acima de 15 mEq/L e cetonemia abaixo de 3 mmol/L. Osmolalidade efetiva = 2 × sódio + glicemia ÷ 18.', page: 'SBD 2026' },
      { text: 'Após a primeira hora: 250–500 mL/h. SF 0,9% se o sódio corrigido for menor que 150 mEq/L; salina 0,45% se for 150 ou mais. Na cetoacidose, considerar solução balanceada, como Ringer lactato.', page: '962 e 965 · SBD 2026' },
      { text: 'Sódio corrigido = sódio medido + 1,6 × (glicemia − 100) ÷ 100. Se a glicemia passar de 400 mg/dL, trocar 1,6 por 2,4. Exemplo: sódio 140 e glicemia 700 dão 154,4.', page: 'SBD 2026' },
      { text: 'Glicemia de 1/1h, com queda de 50–70 mg/dL por hora. Se cair menos, dobrar a infusão de insulina. Se cair mais, reduzir à metade.', page: '963' },
      { text: 'Cetoacidose com glicemia de 200–250 mg/dL: associar glicose 5% e reduzir a insulina para 0,02–0,05 U/kg/h. Estado hiperosmolar com 250–300 mg/dL: associar glicose 5% e ajustar a insulina.', page: 'SBD 2026' },
      { text: 'Desligar a bomba com pelo menos dois: pH acima de 7,3, ânion gap até 12, bicarbonato de 15 ou mais. Manter a bomba por pelo menos 2 horas depois de iniciar a insulina SC.', page: '963 · SBD 2026' },
      { text: 'Procurar e tratar o fator desencadeante.', page: '962' },
    ],
    doses: [
      { name: 'Insulina na cetoacidose', dose: '0,1 U/kg/h EV', howTo: 'Insulina regular em bomba, sem bolus inicial', page: 'SBD 2026' },
      { name: 'Insulina no estado hiperosmolar', dose: '0,05 U/kg/h EV', howTo: 'Insulina regular em bomba, sem bolus inicial', page: 'SBD 2026' },
      { name: 'Preparo da insulina', dose: '50 U em 250 mL de SF 0,9%', howTo: '5 mL = 1 U. Desprezar os primeiros 50 mL', note: 'A insulina adere ao plástico.', page: '963' },
      { name: 'Potássio abaixo de 3,3', dose: '25 mEq em 1 L de SF 0,9%', howTo: 'Cerca de 1 ampola de 10 mL de KCl 19,1%. Dosar de novo antes da insulina', page: '963' },
      { name: 'Potássio de 3,3 a 5,1', dose: '25 mEq por litro de soro', howTo: 'Só se estiver urinando. Dar insulina e dosar o potássio a cada 2–4 horas', note: 'Meta: manter entre 4 e 5 mEq/L.', page: '963 · SBD 2026' },
      { name: 'Potássio de 5,2 ou mais', dose: 'Não repor', howTo: 'Dar insulina e dosar o potássio de 2/2 horas', page: '963 e 965 · SBD 2026' },
      { name: 'Bicarbonato de sódio 8,4%', dose: '50–100 mEq (50–100 mL) EV', howTo: 'Diluir em 200–400 mL, em 2 horas, só no adulto com pH menor que 6,9. Gasometria após 1–2 horas', note: 'Vigiar a queda do potássio.', page: '963 · SBD 2026' },
    ],
    alerts: [
      { level: 'critical', title: 'Potássio abaixo de 3,3: não iniciar insulina', description: 'Repor o potássio e dosar de novo antes de começar.', page: '963' },
      { level: 'warning', title: 'Estado hiperosmolar', description: 'Com a glicose no soro, manter a glicemia em 250–300 mg/dL até a osmolalidade ficar abaixo de 315 e o paciente alerta.', page: '966 · SBD 2026' },
    ],
    references: [
      ...book('Cap. 94, Hiperglicemias, p. 958–967.'),
      { source: 'Diretriz da Sociedade Brasileira de Diabetes: cetoacidose diabética', detail: 'Edição 2026, versão na internet, sem número de página.', year: '2026' },
      { source: 'Diretriz da Sociedade Brasileira de Diabetes: síndrome hiperglicêmica hiperosmolar', detail: 'Edição 2026, versão na internet, sem número de página.', year: '2026' },
    ],
    keywords: ['cad', 'cetoacidose', 'ehh', 'hiperosmolar', 'hiperglicemia', 'diabetes', 'glicose alta', 'acidose', 'emergencia'],
  },
];
