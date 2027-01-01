import type { ClinicalAlert, ClinicalReference } from './types';

export type EmergencyCategory = 'via-aerea-pcr' | 'choque-sepse' | 'cardio-metab' | 'neuro-tox';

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
      { level: 'warning', title: 'Ciclossilicato de zircônio *', description: 'Outro medicamento que elimina potássio, registrado na Anvisa para adultos. Em 2025, a recomendação inicial da Conitec foi não incorporar ao SUS. Conferir a bula e a disponibilidade no serviço.', page: 'Conitec 2025' },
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
      { name: 'Insulina no estado hiperosmolar *', dose: '0,05 U/kg/h EV', howTo: 'Insulina regular em bomba, sem bolus inicial', page: 'SBD 2026' },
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
  {
    id: 'ventilacao-mecanica',
    title: 'Ventilação Mecânica Após a Intubação',
    category: 'via-aerea-pcr',
    summaryBadge: 'Peso predito · platô até 30',
    immediateAction:
      'Volume corrente de 6 a 8 mL/kg de peso predito (6 na SDRA), FiO₂ de 100% no início e PEEP de 3–5 cmH₂O. Depois, reduzir a FiO₂ para manter SpO₂ de 92–96%.',
    steps: [
      { text: 'Calcular o peso predito pela altura, nunca pelo peso real. Homem: 50 + 0,91 × (altura em cm − 152,4). Mulher: 45,5 + 0,91 × (altura em cm − 152,4).', page: 'AMIB/SBPT, p. 64' },
      { text: 'Medir a pressão de platô (até 30 cmH₂O) e a pressão de distensão, que é platô menos PEEP (até 15 cmH₂O).', page: '88 · AMIB/SBPT, p. 141' },
      { text: 'Sem doença pulmonar: começar com frequência de 12–16 por minuto.', page: '84 · AMIB/SBPT, p. 76' },
      { text: 'Asma ou DPOC: frequência baixa, relação I:E menor que 1:3 (expiração longa) e vigiar a auto-PEEP. Na DPOC, SpO₂ de 88–92%.', page: '85–86 · AMIB/SBPT, p. 127 e 130' },
      { text: 'SDRA com PaO₂/FiO₂ de 150 ou menos, FiO₂ acima de 60% e PEEP de 5 ou mais: indicar posição prona cedo, de preferência nas primeiras 12 horas após estabilizar.', page: 'AMIB/SBPT, p. 145' },
      { text: 'Gasometria cerca de 20 minutos após cada ajuste. Cabeceira a 30–45°. Sedação e analgesia conforme a necessidade.', page: '91 · AMIB/SBPT, p. 105 e 134' },
    ],
    doses: [
      { name: 'Pulmão sem doença', dose: '6–8 mL/kg de peso predito', howTo: 'Frequência 12–16/min · PEEP 3–5 cmH₂O', page: 'AMIB/SBPT, p. 76' },
      { name: 'SDRA', dose: '6 mL/kg de peso predito', howTo: 'Frequência inicial de 20/min, até 35 se não causar auto-PEEP', note: 'Ajustar entre 4 e 8 mL/kg conforme platô, PaCO₂ e pH.', page: 'AMIB/SBPT, p. 140–141' },
      { name: 'DPOC', dose: '6–8 mL/kg de peso predito', howTo: 'Frequência 8–10/min · I:E de 1:3 ou menor', page: 'AMIB/SBPT, p. 130' },
      { name: 'Asma', dose: 'Frequência 8–10/min', howTo: 'Fluxo de 60–100 L/min em volume controlado · I:E menor que 1:3', note: 'Pressão de pico abaixo de 50 cmH₂O.', page: 'AMIB/SBPT, p. 127' },
      { name: 'Posição prona', dose: '16–20 horas por sessão', howTo: 'Com equipe treinada', note: 'Contraindicação absoluta: coluna instável, cirurgia torácica recente, tórax instável, síndrome compartimental ou traqueostomia há menos de 15 dias.', page: 'AMIB/SBPT, p. 145–146' },
    ],
    alerts: [
      { level: 'critical', title: 'Asma com ar preso e piora', description: 'Se a hiperinsuflação grave persistir, considerar desconectar o ventilador e comprimir o tórax com suavidade por 30–60 segundos. Pensar também em pneumotórax.', page: 'AMIB/SBPT, p. 127' },
      { level: 'warning', title: 'Bloqueador neuromuscular na SDRA', description: 'Infusão contínua não é rotina. Considerar bolus na SDRA moderada ou grave com assincronia difícil ou esforço excessivo.', page: 'AMIB/SBPT, p. 142' },
    ],
    references: [
      ...book('Cap. 6, Ventilação mecânica, p. 79–94.'),
      { source: 'AMIB e SBPT: Orientações Práticas em Ventilação Mecânica', detail: 'Ajustes iniciais, asma, DPOC, SDRA e prona, p. 64–146. Arquivo publicado pela AMIB em março de 2026.' },
    ],
    keywords: ['ventilacao', 'ventilador', 'vm', 'peep', 'sdra', 'sara', 'prona', 'dpoc', 'asma', 'plato', 'peso predito', 'emergencia'],
  },
  {
    id: 'sedacao-procedimentos',
    title: 'Sedação para Procedimentos',
    category: 'via-aerea-pcr',
    summaryBadge: 'Monitor · doses pequenas · antídoto',
    immediateAction:
      'Antes de sedar: monitor, oxigênio em alto fluxo, material de via aérea pronto e equipe capaz de tratar apneia. Usar capnografia, se houver.',
    steps: [
      { text: 'Pesar risco e benefício. Idade avançada, muitas comorbidades ou via aérea difícil prevista aumentam as complicações.', page: '186' },
      { text: 'Idoso: reduzir a dose inicial, infundir mais devagar e espaçar as repetições.', page: '185' },
      { text: 'Procedimento doloroso: cetamina seda e tira a dor. Propofol e etomidato não tiram a dor.', page: '190–191' },
      { text: 'Se associar fentanil a propofol, etomidato ou midazolam, usar no máximo 0,5 mcg/kg de fentanil.', page: '190–191' },
      { text: 'Alta só quando o paciente voltar ao estado mental e motor de base, com sintomas controlados e sinais vitais estáveis.', page: '192' },
    ],
    doses: [
      { name: 'Cetamina', dose: '1–2 mg/kg EV', howTo: 'Em 1–2 minutos. Repetir 0,25–0,5 mg/kg a cada 5–10 minutos', note: 'Infusão rápida pode causar apneia.', page: '189 e 191' },
      { name: 'Propofol', dose: '0,5–1 mg/kg EV', howTo: 'Repetir 0,5 mg/kg a cada 3–5 minutos', note: 'Idoso: 20% a menos, em 3–5 minutos. Contraindicado em alergia a ovo ou soja.', page: '190' },
      { name: 'Etomidato', dose: '0,1–0,15 mg/kg EV', howTo: 'Em 30–60 segundos. Repetir a cada 3–5 minutos, se preciso', note: 'Dura 5–15 minutos.', page: '190' },
      { name: 'Midazolam + fentanil', dose: 'Midazolam 0,1 mg/kg EV primeiro', howTo: 'Depois, fentanil em dose baixa, no máximo 0,5 mcg/kg', note: 'Essa ordem reduz o risco de depressão respiratória.', page: '191' },
      { name: 'Fentanil isolado', dose: '0,5–1 mcg/kg EV lento', howTo: 'Repetir a cada 2 minutos. Máximo de 5 mcg/kg ou 250 mcg', page: '192' },
      { name: 'Naloxona (reverte opioide)', dose: '0,02–0,2 mg EV', howTo: 'Dose inicial na depressão respiratória da sedação', page: '192' },
      { name: 'Flumazenil (reverte midazolam)', dose: '0,2 mg EV em 15 segundos', howTo: 'Repetir 0,2 mg a cada minuto, até 4 vezes. Máximo de 1 mg', page: '191' },
    ],
    alerts: [
      { level: 'critical', title: 'Opioide junto com sedativo', description: 'A associação aumenta o risco de parada respiratória. Dar doses pequenas e esperar o efeito antes de repetir.', page: '190–191' },
    ],
    references: [...book('Cap. 15, Sedação e analgesia em procedimentos, p. 185–193.')],
    keywords: ['sedacao', 'analgesia', 'procedimento', 'cardioversao', 'luxacao', 'cetamina', 'propofol', 'etomidato', 'fentanil', 'midazolam', 'naloxona', 'flumazenil', 'emergencia'],
  },
  {
    id: 'taquiarritmias-fa',
    title: 'Taquiarritmias e Fibrilação Atrial',
    category: 'cardio-metab',
    summaryBadge: 'Instável: choque · estável: droga',
    immediateAction:
      'A taquicardia está causando dor torácica, dispneia, síncope, hipotensão ou rebaixamento? Se sim, cardioversão elétrica sincronizada. Se não, ECG de 12 derivações e tratar pelo QRS.',
    steps: [
      { text: 'Confirmar que a arritmia é a causa. Na sepse com fibrilação atrial, por exemplo, tratar a sepse, e não cardioverter.', page: '386' },
      { text: 'QRS estreito e regular, estável: manobra vagal. Se não reverter, adenosina.', page: '387 · SBC 2019, p. 488–491' },
      { text: 'Valsalva modificada: soprar uma seringa de 20 mL por 15 segundos, sentado a 45°. Depois deitar a 0° e elevar as pernas a 45° por mais 15 segundos.', page: '387' },
      { text: 'Fibrilação atrial estável: controlar a frequência com betabloqueador. Se não bastar, digitálico EV e, por último, amiodarona.', page: 'SBC FA 2025, p. 50' },
      { text: 'Fração de ejeção abaixo de 40%: não usar diltiazem nem verapamil. Betabloqueador EV também deve ser evitado na suspeita de disfunção sistólica.', page: 'SBC FA 2025, p. 48 · SBC 2019, p. 491' },
      { text: 'Cardioverter FA com menos de 24 horas: anticoagular antes. Com 24 horas ou mais, ou tempo desconhecido: eco transesofágico sem trombo ou 3 semanas de anticoagulação. Depois, manter por 4 semanas ou mais.', page: 'SBC FA 2025, p. 33' },
      { text: 'QRS largo e regular, estável: tratar como taquicardia ventricular. Amiodarona ou cardioversão sincronizada.', page: '389–390' },
    ],
    doses: [
      { name: 'Cardioversão: fibrilação atrial', dose: '200 J bifásico, sincronizado', howTo: 'Sedar antes, se o quadro permitir', page: 'SBC FA 2025, p. 52' },
      { name: 'Cardioversão: flutter', dose: '50–100 J, sincronizado', howTo: 'Aumentar se não reverter', page: '388' },
      { name: 'Cardioversão: TV com pulso', dose: '100 J, sincronizado', howTo: 'Aumentar a carga aos poucos se não reverter', page: '389' },
      { name: 'Adenosina', dose: '6 mg EV em bolus rápido', howTo: 'Se não reverter, 12 mg. Após cada dose, 20 mL de soro em bolus e elevar o braço por 10–20 segundos', note: 'Avisar que o mal-estar é forte e passa rápido. Acesso central: metade da dose. Evitar na asma.', page: 'SBC 2019, p. 489' },
      { name: 'Metoprolol', dose: '5 mg EV lento, até 15 mg', howTo: 'Não usar na IC, na hipotensão, no choque ou em BAV avançado', page: 'SBC 2019, p. 489' },
      { name: 'Diltiazem', dose: '0,25 mg/kg EV em 2 minutos', howTo: 'Se preciso, 0,35 mg/kg após 15 minutos', note: 'Apresentação EV pouco disponível no Brasil.', page: 'SBC 2019, p. 489 · SBC FA 2025, p. 50' },
      { name: 'Amiodarona', dose: '150 mg EV em 10–20 minutos', howTo: 'Em 100 mL. Depois, 1 mg/min por 6 horas e 0,5 mg/min por 18 horas', note: 'Pode repetir o ataque. Máximo de 2,2 g por dia.', page: 'SBC 2019, p. 489' },
      { name: 'Deslanosídeo', dose: '0,8–1,6 mg EV em 24 horas', howTo: 'Dividir em 1 a 4 doses', page: 'SBC FA 2025, p. 50' },
      { name: 'Torsades de pointes', dose: 'Desfibrilar com 360 J', howTo: 'Sem sincronizar. Sulfato de magnésio 2 g EV em 15 minutos', page: '390' },
    ],
    alerts: [
      { level: 'critical', title: 'FA com Wolff-Parkinson-White *', description: 'Nunca usar digoxina, betabloqueador, diltiazem, verapamil ou adenosina: pode virar fibrilação ventricular. Instável: cardioversão.', page: '372 · SBC 2019, p. 488' },
      { level: 'warning', title: 'Não somar antiarrítmicos', description: 'Fora a adenosina, não dar vários em sequência. Se a dose máxima de um não resolver, ou se houver piora hemodinâmica, cardioversão sincronizada.', page: 'SBC 2019, p. 491' },
    ],
    references: [
      ...book('Caps. 35 e 36, Fibrilação atrial e Taquiarritmias, p. 366–392.'),
      SBC_2019('Taquiarritmias, p. 487–492.'),
      { source: 'Sociedade Brasileira de Cardiologia e SOBRAC: Diretriz Brasileira de Fibrilação Atrial', detail: 'Arq Bras Cardiol. 2025;122(9):e20250618.', year: '2025' },
    ],
    keywords: ['fa', 'fibrilacao atrial', 'taquicardia', 'tsv', 'flutter', 'tv', 'torsades', 'wpw', 'cardioversao', 'adenosina', 'amiodarona', 'metoprolol', 'arritmia', 'emergencia'],
  },
  {
    id: 'bradicardias',
    title: 'Bradicardia Instável',
    category: 'cardio-metab',
    summaryBadge: 'Atropina · marca-passo · infusão',
    immediateAction:
      'Frequência abaixo de 50 com rebaixamento, angina, hipotensão, síncope ou choque: atropina 1 mg EV e já preparar o marca-passo transcutâneo.',
    steps: [
      { text: 'Monitor, acesso venoso, oxigênio se houver hipoxemia e ECG de 12 derivações assim que possível.', page: '398–399' },
      { text: 'BAV avançado muitas vezes não responde à atropina: não atrasar o marca-passo.', page: '398' },
      { text: 'Sem resposta à atropina: marca-passo transcutâneo, ou adrenalina ou dopamina em bomba.', page: '398–399' },
      { text: 'Marca-passo transcutâneo: frequência de 70–90, modo de demanda, começar com 20 mA e subir até capturar. Confirmar pelo pulso femoral e deixar 20 mA acima do limiar.', page: '399' },
      { text: 'O transcutâneo é só ponte: falha em até 30–40% dos casos. Providenciar o transvenoso.', page: '399' },
      { text: 'Procurar a causa: isquemia, potássio ou cálcio alto, hipóxia, hipotermia, hipotireoidismo e remédios (betabloqueador, bloqueador de cálcio, digoxina, antiarrítmico).', page: '397–398' },
    ],
    doses: [
      { name: 'Atropina', dose: '1 mg EV', howTo: 'Repetir a cada 3–5 minutos. Máximo de 3 mg', note: 'Dose da AHA desde 2020. O livro (p. 398) e a SBC 2019 (p. 486) usam 0,5 mg. Cuidado na síndrome coronariana aguda.', page: 'AHA 2020' },
      { name: 'Adrenalina', dose: '2–10 mcg/min EV', howTo: 'Em bomba, ajustando pela resposta', page: '398 · SBC 2019, p. 486' },
      { name: 'Dopamina', dose: '2–20 mcg/kg/min EV', howTo: 'Em bomba, ajustando pela resposta', note: 'A figura do livro usa 2–10 mcg/kg/min.', page: '398 · SBC 2019, p. 486' },
    ],
    alerts: [
      { level: 'critical', title: 'Marca-passo transcutâneo dói', description: 'Dar analgesia com opioide, conforme a tolerância do paciente.', page: '399' },
      { level: 'warning', title: 'BAV de 2º grau Mobitz II ou BAV total', description: 'Internar com monitor e chamar a cardiologia, mesmo se estável. Escape abaixo de 30 com QRS acima de 120 ms: considerar o transvenoso.', page: '395 e 398' },
    ],
    references: [
      ...book('Cap. 37, Bradicardias, p. 393–401.'),
      SBC_2019('Bradicardias, p. 484–486.'),
      { source: 'American Heart Association: Suporte Avançado de Vida Cardiovascular no Adulto', detail: 'Usada só para a dose de atropina.', year: '2020' },
    ],
    keywords: ['bradicardia', 'bav', 'bavt', 'mobitz', 'bloqueio', 'atropina', 'marca-passo', 'marcapasso', 'dopamina', 'emergencia'],
  },
  {
    id: 'eap-ic-aguda',
    title: 'Edema Agudo de Pulmão e IC Aguda',
    category: 'cardio-metab',
    summaryBadge: 'VNI · vasodilatador · furosemida',
    immediateAction:
      'Se houver congestão com frequência respiratória acima de 25 e SatO₂ abaixo de 90%, iniciar ventilação não invasiva. Furosemida EV e, se a pressão permitir, nitroglicerina.',
    steps: [
      { text: 'Oxigênio para manter SatO₂ acima de 90%. Na DPOC, começar com 1–2 L/min.', page: 'SBC IC 2018, p. 490' },
      { text: 'Quente e úmido (o mais comum): diurético e vasodilatador. Em geral, sem inotrópico.', page: '407–408' },
      { text: 'Frio e úmido: diurético e dobutamina se a pressão sistólica for de 80 mmHg ou mais. Abaixo de 75, noradrenalina.', page: '413' },
      { text: 'Frio e seco: repor volume. Sem resposta, considerar inotrópico ou vasopressor.', page: '413' },
      { text: 'Metas: diurese de 1 L nas primeiras 6 horas, frequência respiratória abaixo de 22, cardíaca abaixo de 100 e pressão sistólica de 110–130 mmHg.', page: 'SBC IC 2018, p. 491' },
      { text: 'Procurar e tratar o que descompensou o paciente.', page: '407' },
    ],
    doses: [
      { name: 'Furosemida', dose: '20–40 mg EV em bolus', howTo: 'Quem já usa: no mínimo a dose habitual, até 2,5 vezes', note: 'Máximo de 240 mg por dia.', page: '408 · SBC IC 2018, p. 491' },
      { name: 'Nitroglicerina', dose: '10–20 mcg/min EV', howTo: 'Aumentar 10–20 mcg/min a cada 15 minutos. Máximo de 200', note: 'Não usar na hipotensão. Cuidado extremo com sistólica abaixo de 90 mmHg.', page: '409 · SBC IC 2018, p. 494' },
      { name: 'Nitroprussiato', dose: '0,3 mcg/kg/min EV', howTo: 'Aumentar 0,3–0,5 a cada 15 minutos. Máximo de 5 mcg/kg/min', note: 'Não usar se houver isquemia miocárdica aguda.', page: 'SBC IC 2018, p. 494' },
      { name: 'Dobutamina', dose: '2,5 mcg/kg/min EV', howTo: 'Avaliar ajuste a cada 10 minutos. Máximo de 10–20', page: 'SBC IC 2018, p. 495' },
      { name: 'Noradrenalina', dose: '0,1–0,2 mcg/kg/min EV', howTo: 'Ajustar a cada 15 minutos. Máximo de 1', page: 'SBC IC 2018, p. 495' },
    ],
    alerts: [
      { level: 'warning', title: 'Morfina não é rotina', description: 'Alivia a dispneia, mas pode causar hipotensão e depressão respiratória, e há dúvida sobre aumento da mortalidade. O livro de 2019 ainda a incluía.', page: 'SBC IC 2018, p. 509' },
      { level: 'warning', title: 'Ventilação não invasiva', description: 'Não usar com rebaixamento da consciência. Cuidado na hipotensão e após infarto.', page: '407 · SBC IC 2018, p. 509' },
    ],
    references: [
      ...book('Cap. 38, Insuficiência cardíaca aguda, p. 402–414.'),
      { source: 'Sociedade Brasileira de Cardiologia: Diretriz de Insuficiência Cardíaca Crônica e Aguda', detail: 'Arq Bras Cardiol. 2018;111(3):436-539.', year: '2018' },
    ],
    keywords: ['eap', 'edema agudo', 'ic', 'insuficiencia cardiaca', 'vni', 'cpap', 'bipap', 'furosemida', 'tridil', 'nitroglicerina', 'dobutamina', 'emergencia'],
  },
  {
    id: 'emergencias-hipertensivas',
    title: 'Emergência Hipertensiva',
    category: 'cardio-metab',
    summaryBadge: 'Lesão aguda: EV · sem lesão: VO',
    immediateAction:
      'Pressão de 180 × 110 mmHg ou mais: procurar lesão aguda de órgão-alvo (cérebro, coração, aorta, pulmão, rim, retina ou gestante). Com lesão: droga EV e monitor. Sem lesão: não baixar depressa.',
    steps: [
      { text: 'Regra geral: reduzir até 25% na 1ª hora. Se estável, chegar a 160 × 100 mmHg em 2–6 horas e ao normal em 24–48 horas.', page: 'SBC HAS 2025, cap. 11' },
      { text: 'Dissecção de aorta: analgesia, frequência abaixo de 60 e sistólica de 90–120 mmHg em 20 minutos. Betabloqueador EV primeiro; nitroprussiato só depois.', page: 'SBC HAS 2025, cap. 11' },
      { text: 'Edema agudo de pulmão: nitroglicerina ou nitroprussiato e diurético de alça. Sistólica abaixo de 140 mmHg na 1ª hora.', page: 'SBC HAS 2025, cap. 11' },
      { text: 'Síndrome coronariana: nitroglicerina, esmolol ou metoprolol. Sistólica abaixo de 140, sem passar para menos de 120 mmHg.', page: 'SBC HAS 2025, cap. 11' },
      { text: 'AVC isquêmico com trombólise: abaixo de 185 × 110 antes e de 180 × 105 nas 24 horas seguintes. Sem trombólise: só tratar se for 220 × 120 ou mais, reduzindo 15% em 24 horas.', page: 'SBC HAS 2025, cap. 11' },
      { text: 'Gestante com pressão grave por 15 minutos ou mais: tratar. Sulfato de magnésio para prevenir e tratar a eclâmpsia.', page: 'SBC HAS 2025, cap. 10 e 11' },
      { text: 'Sem lesão aguda: tratar dor e ansiedade, ajustar o remédio por via oral e reavaliar em 1 a 7 dias.', page: '415 e 420 · SBC HAS 2025, cap. 11' },
    ],
    doses: [
      { name: 'Nitroprussiato', dose: '0,25–10 mcg/kg/min EV', howTo: '50 mg (2 mL) em 248 mL de SG 5%, protegido da luz', note: 'Não usar em infarto. Na gestante, só em caso refratário e por até 4 horas.', page: '421 · SBC HAS 2025, cap. 10' },
      { name: 'Nitroglicerina', dose: '5–100 mcg/min EV', howTo: '50 mg (10 mL) em 240 mL de SG 5% ou SF: 200 mcg/mL', note: 'Não usar com sildenafila ou tadalafila nas últimas 48 horas, nem em infarto de ventrículo direito.', page: '421 · SBC HAS 2025, cap. 11' },
      { name: 'Esmolol', dose: '500 mcg/kg EV em 1 minuto', howTo: 'Depois, 50 mcg/kg/min, até 200', page: '371 · SBC 2019, p. 511' },
      { name: 'Metoprolol', dose: '5 mg EV a cada 10 minutos', howTo: 'A 1 mg/min. Máximo de 20 mg', note: 'Esquema descrito para o AVC.', page: 'SBC 2019, p. 512' },
      { name: 'Hidralazina (gestante)', dose: '5 mg EV', howTo: 'Repetir a cada 20–30 minutos. Máximo de 15 mg', page: 'SBC HAS 2025, cap. 10' },
      { name: 'Nifedipina oral (gestante, sem hidralazina)', dose: '10 mg VO', howTo: 'Repetir 10–20 mg a cada 20–30 minutos', note: 'Engolir. Nunca sublingual.', page: 'SBC HAS 2025, cap. 10' },
    ],
    alerts: [
      { level: 'critical', title: 'Nunca usar nifedipina sublingual', description: 'A queda brusca da pressão pode causar isquemia.', page: '420 · SBC HAS 2025, cap. 10 e 11' },
      { level: 'warning', title: 'O termo "urgência hipertensiva"', description: 'A diretriz de 2025 prefere "elevação importante da pressão sem lesão aguda". Pressão alta por dor ou ansiedade é pseudocrise.', page: 'SBC HAS 2025, cap. 11' },
    ],
    references: [
      ...book('Caps. 35, 39 e 40, p. 371, 415–427 e 434.'),
      { source: 'SBC, SBH e SBN: Diretriz Brasileira de Hipertensão Arterial', detail: 'Arq Bras Cardiol. 2025, caps. 10 e 11. Lida na versão da internet, sem número de página.', year: '2025' },
      SBC_2019('Pressão arterial no AVC, p. 511–512.'),
    ],
    keywords: ['has', 'hipertensao', 'crise hipertensiva', 'urgencia hipertensiva', 'nipride', 'nitroprussiato', 'disseccao', 'aorta', 'eclampsia', 'hidralazina', 'pressao alta', 'emergencia'],
  },
  {
    id: 'tep',
    title: 'Tromboembolismo Pulmonar (TEP)',
    category: 'cardio-metab',
    summaryBadge: 'Estabilidade · anticoagular · trombólise',
    immediateAction:
      'Ver a pressão. Sistólica abaixo de 90 mmHg por mais de 15 minutos é alto risco: heparina não fracionada e avaliar trombólise. Estável: probabilidade clínica, D-dímero ou angiotomografia.',
    steps: [
      { text: 'Também é alto risco: sistólica abaixo de 100 mmHg em hipertenso ou queda de mais de 40% da pressão habitual.', page: '564' },
      { text: 'Probabilidade baixa ou intermediária: D-dímero. Negativo pelo método ELISA exclui TEP. Alta: angiotomografia direto.', page: '564' },
      { text: 'Acima de 50 anos, o corte do D-dímero é a idade × 10, em mcg/L (igual a ng/mL).', page: '559' },
      { text: 'Probabilidade acima de 20%: anticoagular já, sem esperar o exame, se não houver contraindicação.', page: '567' },
      { text: 'Confirmado: calcular o PESI. Classes III e IV: avaliar ventrículo direito e troponina.', page: '564 e 566' },
      { text: 'PESI I ou II, sem nenhum critério de Hestia, com acesso garantido a remédio e a retorno: considerar tratar em casa.', page: '564 · SBPT 2025, p. 4' },
      { text: 'Hipotensão: até 500 mL de cristaloide. Se persistir, noradrenalina.', page: '566–567' },
    ],
    doses: [
      { name: 'Heparina não fracionada', dose: '80 UI/kg EV em bolus', howTo: 'Depois, 18 UI/kg/h, ajustando pelo TTPA (1,5–2,5)', note: 'Preferir no instável e na disfunção renal.', page: '567–569' },
      { name: 'Enoxaparina (estável) *', dose: '1 mg/kg SC de 12/12h', howTo: 'Ou 1,5 mg/kg 1 vez ao dia', note: 'Clearance abaixo de 30 mL/min: o livro contraindica. Usar heparina não fracionada.', page: '569' },
      { name: 'Rivaroxabana (estável)', dose: '15 mg VO de 12/12h por 21 dias', howTo: 'Depois, 20 mg 1 vez ao dia', note: 'Evitar com clearance de 30 mL/min ou menos.', page: '568 · SBPT 2025, p. 7' },
      { name: 'Apixabana (estável)', dose: '10 mg VO de 12/12h por 7 dias', howTo: 'Depois, 5 mg de 12/12h', note: 'Na insuficiência renal grave, a SBPT aceita; o livro contraindica.', page: '568 · SBPT 2025, p. 7' },
      { name: 'Alteplase (alto risco)', dose: '100 mg EV em 2 horas', howTo: 'Conferir antes as contraindicações', note: 'Dose reduzida, 50 mg em 2 horas, pode sangrar menos; ainda em estudo.', page: '571 · SBPT 2025, p. 10' },
    ],
    alerts: [
      { level: 'critical', title: 'Contraindicações absolutas à trombólise', description: 'AVC hemorrágico ou de causa desconhecida no passado, AVC isquêmico nos últimos 6 meses, tumor do sistema nervoso central, politrauma, trauma de crânio ou cirurgia nas últimas 3 semanas, hemorragia digestiva no último mês, coagulopatia.', page: '572' },
      { level: 'warning', title: 'Muito volume piora', description: 'Sobrecarrega o ventrículo direito. Não passar de 500 mL.', page: '566–567' },
      { level: 'warning', title: 'Parada com suspeita de TEP', description: 'Considerar trombolítico durante a reanimação e mantê-la por pelo menos 40–60 minutos após a dose.', page: '571 · SBC 2019, p. 526' },
    ],
    references: [
      ...book('Cap. 52, Tromboembolismo pulmonar, p. 555–573.'),
      { source: 'Sociedade Brasileira de Pneumologia e Tisiologia: Diretrizes para o tratamento farmacológico do TEP', detail: 'J Bras Pneumol. 2025;51(2):e20240314.', year: '2025' },
      SBC_2019('Parada por TEP, p. 526.'),
    ],
    keywords: ['tep', 'embolia', 'pulmonar', 'tromboembolismo', 'wells', 'pesi', 'hestia', 'd-dimero', 'heparina', 'enoxaparina', 'alteplase', 'rivaroxabana', 'apixabana', 'emergencia'],
  },
  {
    id: 'avc',
    title: 'AVC Isquêmico Agudo',
    category: 'neuro-tox',
    summaryBadge: 'Glicemia · tomografia · alteplase',
    immediateAction:
      'Glicemia capilar, hora em que foi visto bem pela última vez e tomografia sem contraste em até 20 minutos. Até 4,5 horas do início e sem sangramento: avaliar alteplase.',
    steps: [
      { text: 'Via aérea, respiração e circulação primeiro. Corrigir glicemia abaixo de 60 mg/dL. Aplicar a escala NIHSS.', page: '695' },
      { text: 'Acordou com o déficit: contar o tempo desde a última vez em que foi visto bem.', page: 'MS 2023, p. 9' },
      { text: 'Antes da trombólise: pressão abaixo de 185 × 110 mmHg. Nas 24 horas seguintes: até 180 × 105 mmHg.', page: '697 e 699 · SBC HAS 2025, cap. 11' },
      { text: 'Sem trombólise: tratar só se a pressão for de 220 × 120 mmHg ou mais, reduzindo 15% em 24 horas.', page: '704' },
      { text: 'Suspeita de oclusão de grande vaso: acionar a trombectomia. Até 8 horas, ou de 8 a 24 horas com critérios de imagem.', page: 'MS 2023, p. 5 e 9' },
      { text: 'Meta: trombólise em até 60 minutos da chegada.', page: '691' },
      { text: 'Após a trombólise: 24 horas de monitor e jejum total. Testar a deglutição antes de liberar a dieta.', page: 'MS 2023, p. 10' },
    ],
    doses: [
      { name: 'Alteplase', dose: '0,9 mg/kg EV (máximo de 90 mg)', howTo: '10% em bolus em 1 minuto e o restante em 60 minutos', page: '699 · MS 2023, p. 10' },
      { name: 'Esmolol (pressão)', dose: '500 mcg/kg EV em 1 minuto', howTo: 'Depois, 50 mcg/kg/min, até 200', page: 'SBC 2019, p. 511' },
      { name: 'Metoprolol (pressão)', dose: '5 mg EV a cada 10 minutos', howTo: 'A 1 mg/min. Máximo de 20 mg', page: 'SBC 2019, p. 512' },
      { name: 'Nitroprussiato (pressão)', dose: '0,5–8 mcg/kg/min EV', howTo: 'Em SG 5%. Reajustar a cada 10 minutos', page: 'SBC 2019, p. 512' },
    ],
    alerts: [
      { level: 'critical', title: 'Não trombolisar', description: 'Hemorragia intracraniana atual ou prévia, suspeita de hemorragia subaracnóidea, cirurgia de grande porte há menos de 14 dias, sangramento digestivo ou urinário há menos de 21 dias, plaquetas abaixo de 100.000, RNI acima de 1,7, anticoagulante direto nas últimas 48 horas, heparina de baixo peso em dose terapêutica nas últimas 24 horas, endocardite ou dissecção de aorta. A lista completa está no protocolo.', page: 'MS 2023, p. 6' },
      { level: 'warning', title: 'Tenecteplase *', description: 'O protocolo do Ministério da Saúde, de 2023, preconiza apenas a alteplase. Conferir a bula atual e o protocolo do serviço antes de usar tenecteplase no AVC.', page: 'MS 2023, p. 9' },
    ],
    references: [
      ...book('Cap. 66, AVC isquêmico agudo, p. 690–707.'),
      { source: 'Ministério da Saúde: Protocolo Clínico do AVC isquêmico agudo', detail: 'Portaria Conjunta SAES/SECTICS nº 29, de 12/12/2023.', year: '2023' },
      SBC_2019('AVC, p. 510–512.'),
      { source: 'SBC, SBH e SBN: Diretriz Brasileira de Hipertensão Arterial', detail: 'Cap. 11. Lida na versão da internet, sem número de página.', year: '2025' },
    ],
    keywords: ['avc', 'ave', 'derrame', 'trombolise', 'trombolitico', 'alteplase', 'tenecteplase', 'trombectomia', 'nihss', 'emergencia'],
  },
  {
    id: 'estado-mal-epileptico',
    title: 'Estado de Mal Epiléptico',
    category: 'neuro-tox',
    summaryBadge: 'Benzodiazepínico → fenitoína → intubar',
    immediateAction:
      'Crise convulsiva por mais de 5 minutos: diazepam 10 mg EV. Sem acesso venoso: midazolam 10 mg IM. Não esperar exame para tratar.',
    steps: [
      { text: 'Junto com o benzodiazepínico: via aérea, oxigênio, glicemia capilar e acesso venoso.', page: '761' },
      { text: 'Suspeita de etilismo, abstinência alcoólica ou desnutrição: considerar tiamina parenteral.', page: '761' },
      { text: 'A crise persiste: repetir o diazepam uma vez (total de duas doses).', page: '763' },
      { text: 'Depois do diazepam, dar fenitoína mesmo se a crise parou: a recorrência é alta.', page: '763' },
      { text: 'Continua após a segunda linha: paciente em UTI, intubado, com midazolam contínuo guiado por eletroencefalograma.', page: '764' },
      { text: 'Procurar e tratar a causa enquanto trata a crise.', page: '762' },
    ],
    doses: [
      { name: 'Diazepam', dose: '10 mg EV', howTo: 'A 5 mg/min, puro ou diluído em 9 mL de SF 0,9%. Pode repetir uma vez', page: '763' },
      { name: 'Midazolam IM', dose: '10 mg IM', howTo: 'Primeira opção sem acesso venoso', note: 'Peso de 13–40 kg: 5 mg.', page: '763' },
      { name: 'Fenitoína *', dose: '20 mg/kg EV', howTo: 'Só em SF 0,9%, no máximo a 50 mg/min, com monitor', note: 'Idoso e cardiopata: no máximo 20 mg/min. Não diluir em soro glicosado.', page: '764' },
      { name: 'Fenobarbital', dose: '15–20 mg/kg EV', howTo: 'Se não houver as outras opções de segunda linha', page: '764' },
      { name: 'Midazolam contínuo (refratário)', dose: '0,2 mg/kg EV em bolus', howTo: 'Depois, 0,1–2 mg/kg/h', note: 'Paciente intubado.', page: '764' },
    ],
    alerts: [
      { level: 'critical', title: 'Glicemia capilar imediata', description: 'Hipoglicemia causa crise e precisa de correção na hora.', page: '761' },
      { level: 'warning', title: 'Fenitoína rápida demais', description: 'Causa hipotensão e bradicardia. O extravasamento lesa o tecido.', page: '764' },
    ],
    references: [...book('Cap. 72, Estado de mal epiléptico, p. 757–766.')],
    keywords: ['convulsao', 'crise convulsiva', 'epilepsia', 'estado de mal', 'eme', 'diazepam', 'midazolam', 'fenitoina', 'hidantal', 'fenobarbital', 'emergencia'],
  },
  {
    id: 'hda',
    title: 'Hemorragia Digestiva Alta',
    category: 'choque-sepse',
    summaryBadge: 'Volume · hemoglobina 7 · endoscopia',
    immediateAction:
      'Dois acessos calibrosos e cristaloide até a pressão sistólica chegar perto de 100 mmHg. Transfundir para manter hemoglobina por volta de 7 g/dL. Se pensar em cirrose, já iniciar terlipressina e antibiótico.',
    steps: [
      { text: 'Em geral, 1–2 litros bastam. Evitar mais de 3 litros nas primeiras 6 horas: pode aumentar o sangramento.', page: '819' },
      { text: 'Hemoglobina: cerca de 7 g/dL; nas varizes, 7–9. Síndrome coronariana aguda: alvo maior, cerca de 10.', page: '819 · SBH 2017, item 5' },
      { text: 'Intubar antes da endoscopia se houver sangramento maciço, encefalopatia grau III ou IV ou insuficiência respiratória.', page: 'SBH 2017, item 11' },
      { text: 'Endoscopia em até 24 horas, após estabilizar. Suspeita de varizes: em até 12 horas.', page: '817 e 822 · SBH 2017, item 10' },
      { text: 'Sangramento ativo com plaquetas abaixo de 50.000 ou RNI acima de 1,5: plaquetas ou plasma. Na cirrose, o RNI não deve guiar a transfusão.', page: '819 · SBH 2017, item 6' },
      { text: 'Varizes que não param de sangrar: balão por no máximo 24 horas, como ponte para TIPS ou outro tratamento definitivo.', page: '822 · SBH 2017, item 4' },
    ],
    doses: [
      { name: 'Inibidor de bomba (úlcera)', dose: '80 mg EV em bolus', howTo: 'Depois, 40 mg EV de 12/12h', note: 'O livro cita esomeprazol. Após tratar por endoscopia úlcera de alto risco: omeprazol 8 mg/h em bomba.', page: '819' },
      { name: 'Terlipressina (varizes)', dose: '2 mg EV em bolus', howTo: 'Depois, 1–2 mg a cada 4 horas por 48 horas e 1 mg a cada 4 horas até 5 dias', note: 'Evitar em doença coronariana, doença vascular periférica grave ou hipertensão não controlada.', page: 'SBH 2017, itens 8 e 9' },
      { name: 'Octreotida (varizes, alternativa)', dose: '50 mcg EV em bolus', howTo: 'Depois, 50 mcg/h por 5 dias', page: '821 · SBH 2017, item 9' },
      { name: 'Ceftriaxona (cirrose)', dose: '1 g EV por dia', howTo: 'Por até 7 dias. De preferência, antes da endoscopia', page: '824 · SBH 2017, itens 16 e 17' },
      { name: 'Eritromicina', dose: '250 mg EV', howTo: '30–120 minutos antes da endoscopia', note: 'Melhora a visão do estômago.', page: 'SBH 2017, item 11' },
    ],
    alerts: [
      { level: 'warning', title: 'Ácido tranexâmico não é rotina', description: 'Aumenta as complicações tromboembólicas.', page: '820' },
      { level: 'warning', title: 'Remédio não substitui endoscopia', description: 'Com sangramento ativo, o inibidor de bomba não dispensa a endoscopia de urgência.', page: '819' },
    ],
    references: [
      ...book('Cap. 79, Hemorragia digestiva alta, p. 815–825.'),
      { source: 'Sociedade Brasileira de Hepatologia: Hemorragia varicosa, atualização das recomendações', detail: 'Arq Gastroenterol. 2017;54(4). Seção IV, por número de item.', year: '2017' },
    ],
    keywords: ['hda', 'hemorragia digestiva', 'hematemese', 'melena', 'varizes', 'cirrose', 'ulcera', 'terlipressina', 'octreotida', 'omeprazol', 'ceftriaxona', 'emergencia'],
  },
  {
    id: 'intoxicacoes-antidotos',
    title: 'Intoxicações e Antídotos',
    category: 'neuro-tox',
    summaryBadge: 'Suporte · CIATox · antídoto',
    immediateAction:
      'Via aérea, respiração e circulação, glicemia capilar e ECG. Ligar para o Disque-Intoxicação, 0800 722 6001, para orientar o caso.',
    steps: [
      { text: 'Carvão ativado: considerar até 2 horas da ingestão, com via aérea protegida.', page: '1123' },
      { text: 'Não dar carvão em ácidos, álcalis, cianeto, lítio ou metais pesados, nem com risco de perfuração ou obstrução intestinal.', page: '1123' },
      { text: 'Lavagem gástrica não é rotina. Não usar em cáusticos, solventes ou via aérea desprotegida, e nunca intubar só para lavar.', page: '1122–1123' },
      { text: 'Organofosforado ou carbamato (miose, suor, broncorreia, bradicardia): atropina logo, com equipe protegida. Carvão e lavagem não são rotina.', page: 'MS 2018, p. 12, 14, 16 e 21' },
      { text: 'Paracetamol: dosar o nível a partir de 4 horas e usar o nomograma. Sem nível em até 8 horas: tratar se a dose passou de 150 mg/kg ou 12 g.', page: '1142–1143' },
      { text: 'Tricíclico: o ECG orienta o tratamento. QRS acima de 100 ms: bicarbonato.', page: '1138' },
      { text: 'Notificar todo caso suspeito no Sinan. Tentativa de suicídio: também a ficha de violência e encaminhar à rede de saúde mental.', page: 'MS 2018, resumo, p. 1 e 3' },
    ],
    doses: [
      { name: 'Carvão ativado', dose: '1 g/kg (máximo de 50 g)', howTo: 'Dose única, VO ou por sonda, diluída em água ou soro', page: '1123 · MS 2018, resumo, p. 3' },
      { name: 'Naloxona (opioide)', dose: '0,4–2 mg EV', howTo: 'Repetir a cada 2–3 minutos até respirar bem', note: 'Sem resposta com 10 mg: rever o diagnóstico. Dependente de opioide: começar com 0,04–0,4 mg. O efeito pode acabar antes do opioide: manter em observação.', page: 'Bula (Narcan)' },
      { name: 'Atropina (organofosforado)', dose: '0,6–3 mg EV em bolus', howTo: 'Dobrar a cada 5 minutos até o pulmão limpar, com frequência acima de 80 e sistólica acima de 80 mmHg', note: 'Depois, por hora, 10–20% da dose total usada, em bomba.', page: 'MS 2018, p. 21' },
      { name: 'Bicarbonato de sódio 8,4% (tricíclico)', dose: '1–2 mEq/kg EV em bolus', howTo: 'Repetir após 5 minutos se não houver resposta', page: '1138' },
      { name: 'Acetilcisteína EV (paracetamol)', dose: '150 mg/kg em 1 hora', howTo: 'Depois, 12,5 mg/kg/h por 4 horas e 6,25 mg/kg/h por 16 horas', note: 'Ataque diluído em 200–300 mL de SF ou SG 5%.', page: '1144' },
      { name: 'Acetilcisteína VO (paracetamol)', dose: '140 mg/kg de ataque', howTo: 'Depois, 70 mg/kg de 4/4h por 72 horas', page: '1144' },
    ],
    alerts: [
      { level: 'critical', title: 'Flumazenil pode causar convulsão', description: 'Não usar de rotina. Contraindicado se houver tricíclico junto. Risco maior em quem usa benzodiazepínico todo dia.', page: '1136 e 1139' },
      { level: 'critical', title: 'Organofosforado: o que evitar', description: 'Succinilcolina, morfina e fenotiazinas são contraindicadas. Taquicardia e pupila dilatada, sozinhas, não indicam parar a atropina.', page: '1163 · MS 2018, p. 24 e resumo, p. 4' },
      { level: 'warning', title: 'Pralidoxima', description: 'O Ministério da Saúde não recomenda. O livro indicava em casos moderados ou graves. Discutir com o CIATox.', page: '1163 · MS 2018, p. 23' },
    ],
    references: [
      ...book('Caps. 108 a 111, Intoxicações, p. 1118–1174.'),
      { source: 'Ministério da Saúde: Diretrizes Brasileiras para Intoxicações por Agrotóxicos, capítulo 2', detail: 'Portaria nº 79, de 14/12/2018, e resumo da Conitec.', year: '2018' },
      { source: 'Bula do Narcan (cloridrato de naloxona)', detail: 'Lida em site de bulas. Conferir no Bulário da Anvisa.' },
    ],
    keywords: ['intoxicacao', 'envenenamento', 'veneno', 'antidoto', 'ciatox', 'naloxona', 'opioide', 'carvao', 'paracetamol', 'acetilcisteina', 'organofosforado', 'chumbinho', 'carbamato', 'triciclico', 'flumazenil', 'atropina', 'emergencia'],
  },
];
