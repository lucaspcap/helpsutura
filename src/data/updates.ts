export interface AppRelease {
  version: string;
  date: string;
  clinical: string[];
  usability: string[];
}

/** Mais recente primeiro. A versão exibida no app é a do primeiro item. */
export const APP_RELEASES: AppRelease[] = [
  {
    version: '1.1.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Mordeduras agora têm um caminho único, com face separada de mão e pé. Antes, duas telas podiam dar orientações diferentes.',
      'Ferida contaminada na face entre 8 e 24h: a orientação passou a ser individualizar a decisão.',
      'As calculadoras começam vazias. O resultado só aparece depois de preencher todos os dados.',
      'A dose máxima de anestésico é sempre arredondada para baixo.',
      'Novo quadro sobre o que fazer na suspeita de intoxicação por anestésico local.',
      'Novos avisos: doses de antibiótico são para adultos e a dT não é indicada para menores de 7 anos.',
      'Incluída a dose máxima do soro e da imunoglobulina antirrábicos.',
    ],
    usability: [
      'Nova tela inicial.',
      'O botão voltar do celular fecha a ficha aberta em vez de sair do app.',
      'A busca aceita frases, concentrações e pequenos erros de digitação.',
      'Textos maiores e novo ícone para a tela inicial.',
    ],
  },
];

export const APP_VERSION = APP_RELEASES[0].version;

/** Pontos ainda sem aprovação clínica final. Remover quando aprovados (ver PENDENCIAS.md). */
export const CONTENT_UNDER_REVIEW: string[] = [
  'Fechamento de mordedura de cão na face',
  'Ferida contaminada na face entre 8 e 24h',
  'Tratamento da intoxicação por anestésico local',
  'Classificação de acidentes com animais silvestres',
];
