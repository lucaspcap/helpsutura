import type { ClinicalReference } from './types';
import { EMERGENCY_BOOK } from './emergency';

/** `page`: página impressa do livro da FMUSP ou, com nome, da diretriz. */
export interface PcrItem {
  id: string;
  title: string;
  clue?: string;
  action: string;
  page: string;
}

/** Resumo da Tabela 7 (p. 44), com as doses da Tabela 4 (p. 38). Não incluir nada que não esteja na página citada. */
export const REVERSIBLE_CAUSES: { group: string; items: PcrItem[] }[] = [
  {
    group: '5 Hs',
    items: [
      { id: 'hipovolemia', title: 'Hipovolemia', clue: 'AESP com QRS estreito, sinais de sangramento.', action: 'Reposição de volume e transfusão.', page: '42 e 44–46' },
      { id: 'hipoxia', title: 'Hipóxia', action: 'Ventilação adequada com oxigênio.', page: '44' },
      { id: 'hidrogenio', title: 'H⁺ (acidose)', action: 'RCP de alta qualidade. Bicarbonato 8,4%, 1 mEq/kg EV, se acidose metabólica grave já conhecida.', page: '44 · SBC 2019, p. 485' },
      { id: 'hipercalemia', title: 'Hipercalemia', clue: 'Doença renal, AESP com QRS largo.', action: 'Gluconato de cálcio 10%, 15–30 mL EV a cada 2–5 min, ou cloreto de cálcio 10%, 5–10 mL EV; bicarbonato 8,4%, 1 mEq/kg EV, sem misturar com o cálcio; glicose 25 g + insulina regular 10 UI EV em bolus.', page: '38 e 42–45 · SBC 2019, p. 485' },
      { id: 'hipocalemia', title: 'Hipocalemia *', action: 'Cloreto de potássio 19,1% EV, diluído e com velocidade controlada, conforme o protocolo do serviço.', page: '44' },
      { id: 'hipotermia', title: 'Hipotermia', action: 'Cobertores térmicos e soro fisiológico aquecido. Circulação extracorpórea, se disponível.', page: '44' },
    ],
  },
  {
    group: '5 Ts',
    items: [
      { id: 'torax', title: 'Tensão no tórax (pneumotórax)', clue: 'AESP com QRS estreito, jugular distendida.', action: 'Punção de alívio e, depois, drenagem do tórax.', page: '42 e 44–46' },
      { id: 'tamponamento', title: 'Tamponamento cardíaco', clue: 'AESP com QRS estreito, jugular distendida, derrame no ultrassom.', action: 'Pericardiocentese.', page: '37, 42 e 44–46' },
      { id: 'toxicos', title: 'Tóxicos', action: 'Antagonista específico. Tricíclico: bicarbonato 8,4%, 1 mEq/kg EV. Anestésico local: emulsão lipídica, 1,5 mL/kg EV em 1 min e depois 0,25 mL/kg/min por 30–60 min.', page: '38 e 44 · SBC 2019, p. 485' },
      { id: 'tep', title: 'TEP', clue: 'AESP com QRS estreito, ventrículo direito dilatado no ultrassom.', action: 'Alteplase 50 mg EV em bolus. Pode repetir após 15 min.', page: '37–38 e 44–46' },
      { id: 'coronaria', title: 'Trombose coronariana (infarto)', action: 'Angioplastia. Não dar trombolítico para infarto durante a parada.', page: '38 e 44' },
    ],
  },
];

export const POST_ROSC_CARE: PcrItem[] = [
  { id: 'ventilacao', title: 'Oxigênio e ventilação', action: 'Menor FiO₂ que mantenha SatO₂ acima de 94%. PaCO₂ perto de 40 mmHg e EtCO₂ perto de 35 mmHg. Não hiperventilar.', page: '57' },
  { id: 'pressao', title: 'Pressão', action: 'PAM acima de 65 mmHg e, quando possível, 80–100. Noradrenalina é o vasopressor de escolha.', page: '57–58' },
  { id: 'ecg', title: 'ECG', action: 'Supra de ST ou bloqueio de ramo esquerdo novo: coronariografia de emergência, mesmo em coma.', page: '58–59' },
  { id: 'temperatura', title: 'Temperatura', action: 'Se não obedece a comandos: controle ativo entre 32 e 36 °C, por no mínimo 24–48 horas, com medida central contínua.', page: '59–60' },
  { id: 'glicemia', title: 'Glicemia', action: 'Manter entre 140 e 180 mg/dL e evitar hipoglicemia.', page: '61' },
  { id: 'antiarritmico', title: 'Antiarrítmico', action: 'Não usar de rotina. Reservar para arritmia instável que persiste ou volta.', page: '58' },
];

export const PCR_REFERENCES: ClinicalReference[] = [
  {
    source: EMERGENCY_BOOK,
    detail: 'Cap. 3, Atendimento à parada cardiorrespiratória, p. 27–53, e Cap. 4, Cuidados pós-parada, p. 54–63.',
    year: '2019',
  },
  {
    source: 'Sociedade Brasileira de Cardiologia: Atualização da Diretriz de Ressuscitação Cardiopulmonar',
    detail: 'Lidocaína, cálcio, bicarbonato e confirmação da assistolia em menos de 10 segundos. Arq Bras Cardiol. 2019;113(3):449-663.',
    year: '2019',
  },
];
