export interface Controversy {
  topic: string;
  /** O que o app adota hoje */
  inApp: string;
  /** O que dizem as outras fontes, ou o que falta confirmar */
  debate: string;
}

const REMOVAL: Controversy = {
  topic: 'Dias para retirar os pontos',
  inApp: 'Prazos mais longos, próximos aos da AAFP (10–14 dias).',
  debate:
    'O UpToDate (2025) indica 7–10 dias no tronco, 8–10 no membro inferior e 10–14 na palma. O Caderno 30 do Ministério da Saúde (2011) indica 10–12 em membros inferiores e articulações e 7 nas outras regiões do corpo.',
};

const CLINDAMYCIN: Controversy = {
  topic: 'Clindamicina por via oral',
  inApp: 'Nas condutas de abscesso, 300–600 mg de 8/8h. Na ficha da medicação, 300–450 mg de 8/8h ou 6/6h, como no guia da Anvisa.',
  debate: 'As duas formas respeitam o máximo de 1.800 mg por dia. Falta definir uma só.',
};

const examLimit = (inApp: string, msd: string): Controversy => ({
  topic: 'Limite do valor de referência',
  inApp: `${inApp}, pela ABIM (2026).`,
  debate: `O Manual MSD usa ${msd}. Vale a faixa impressa no laudo.`,
});

/**
 * Pontos ainda em dúvida (ver PENDENCIAS.md). Cada um leva um asterisco no item da tela e esta nota.
 * Ao decidir, tirar daqui e também o asterisco.
 */
export const CONTROVERSIES = {
  // Emergência: a chave é o id da ficha
  avc: {
    topic: 'Tenecteplase no AVC isquêmico',
    inApp: 'Só alteplase, como no protocolo do Ministério da Saúde (2023).',
    debate:
      'Alguns serviços usam tenecteplase 0,25 mg/kg em bolus, máximo de 25 mg. Há notícia de aprovação pela Anvisa em dezembro de 2025, ainda não confirmada em fonte oficial.',
  },
  'estado-mal-epileptico': {
    topic: 'Levetiracetam EV na segunda linha',
    inApp: 'Fenitoína ou fenobarbital, como no livro da FMUSP (2019).',
    debate:
      'Protocolos americanos aceitam levetiracetam 60 mg/kg EV, máximo de 4,5 g, como opção à fenitoína. Falta confirmar em fonte brasileira.',
  },
  tep: {
    topic: 'Enoxaparina com clearance abaixo de 30 mL/min',
    inApp: 'Não usar; preferir heparina não fracionada, como no livro da FMUSP (2019).',
    debate: 'Há esquema com dose reduzida, de 1 mg/kg 1 vez ao dia. Falta confirmar na bula brasileira.',
  },
  'taquiarritmias-fa': {
    topic: 'FA com Wolff-Parkinson-White em paciente estável',
    inApp: 'Lista só as drogas proibidas e a cardioversão no instável.',
    debate:
      'O livro da FMUSP (p. 387) indica amiodarona. Fontes internacionais a desaconselham, por risco de fibrilação ventricular. Outra opção discutida é a cardioversão elétrica.',
  },
  'cad-hiperglicemia': {
    topic: 'Insulina no estado hiperosmolar',
    inApp: '0,05 U/kg/h, a recomendação da SBD (2026).',
    debate: 'O texto de apoio da mesma diretriz cita de 0,05 a 0,1 U/kg/h.',
  },
  hipercalemia: {
    topic: 'Ciclossilicato de zircônio no SUS',
    inApp: 'Cita o remédio, sem indicar como rotina.',
    debate: 'A recomendação inicial da Conitec (2025) foi não incorporar. A decisão final ainda não foi conferida.',
  },
  // Suturas: a chave é o id da região
  dorso: REMOVAL,
  'mao-dorso-palma': REMOVAL,
  'dedos-polpa-unha': REMOVAL,
  'coxa-joelho': REMOVAL,
  'perna-pretibial': REMOVAL,
  'pe-planta-tornozelo': REMOVAL,
  // Exames: a chave é o id do exame
  potassio: examLimit('Até 5,0 mEq/L', 'até 5,5'),
  magnesio: examLimit('A partir de 1,6 mg/dL', 'a partir de 1,8'),
  'calcio-total-e-ionico': examLimit('Cálcio total de 8,6–10,2 mg/dL', '8,8–10,4'),
  fosforo: examLimit('A partir de 3,0 mg/dL', 'a partir de 2,5'),
  'tgo-ast-e-tgp-alt': examLimit('TGP até 40 U/L', 'TGP até 25 na mulher e 33 no homem'),
  // Condutas, medicações, calculadora e PCR
  clindamicina: CLINDAMYCIN,
  'soro-antirrabico': {
    topic: 'Dose máxima do soro e da imunoglobulina antirrábicos',
    inApp: 'Soro até 3.000 UI e imunoglobulina até 1.500 UI.',
    debate: 'O Guia do Ministério da Saúde (2024) traz só a dose por peso, 40 e 20 UI/kg, sem esse teto.',
  },
  lidocaina: {
    topic: 'Dose máxima de lidocaína',
    inApp: '4,5 mg/kg sem vasoconstritor e 7 mg/kg com vasoconstritor, como na bula.',
    debate: 'O Caderno 30 do Ministério da Saúde (2011) cita 7–10 mg/kg, acima da bula. O app não adota esse valor.',
  },
  'dose-adrenalina': {
    topic: 'Adrenalina em bomba: unidade da dose',
    inApp: '1–20 mcg/min, sem peso, como no livro da FMUSP (2019).',
    debate: 'O InCor (2021) usa 0,05–2 mcg/kg/min, que em adultos passa de 20 mcg/min. Confirmar a unidade antes de programar.',
  },
  'pcr-hipocalemia': {
    topic: 'Dose de potássio na parada por hipocalemia',
    inApp: 'Não traz dose; manda seguir o protocolo do serviço.',
    debate: 'A dose ainda não foi confirmada em fonte brasileira.',
  },
  'pcr-nova-parada': {
    topic: 'Nova parada depois do retorno do pulso',
    inApp: 'A contagem de choques recomeça e a de antiarrítmico continua.',
    debate: 'É uma regra do app. Não encontramos fonte que defina como contar.',
  },
} satisfies Record<string, Controversy>;

export type ControversyKey = keyof typeof CONTROVERSIES;

export const getControversy = (key: string): Controversy | undefined =>
  (CONTROVERSIES as Record<string, Controversy>)[key];
