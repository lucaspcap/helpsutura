export interface AppRelease {
  version: string;
  date: string;
  clinical: string[];
  usability: string[];
}

/** Mais recente primeiro. A versão exibida no app é a do primeiro item. */
export const APP_RELEASES: AppRelease[] = [
  {
    version: '1.14.0',
    date: 'Janeiro de 2027',
    clinical: [
      'Novo app Doses. Em criança, calcula a dose por peso em gotas, mL ou comprimidos, com o máximo por dose.',
      'Na bomba de infusão, calcula os mL/h de 8 drogas para adultos, com a diluição e a fonte de cada uma.',
    ],
    usability: ['A busca abre a calculadora já no remédio escolhido.'],
  },
  {
    version: '1.13.0',
    date: 'Janeiro de 2027',
    clinical: [
      'Pontos em que as fontes divergem, ou que ainda falta confirmar, agora têm um asterisco. A nota na mesma tela mostra o que o app adota e qual é a controvérsia.',
    ],
    usability: ['Nova página "Reportar erro", na tela inicial, no fim das telas e nas fichas.'],
  },
  {
    version: '1.12.0',
    date: 'Janeiro de 2027',
    clinical: [
      'Emergência: 11 fichas novas, para adultos. Ventilação mecânica, sedação para procedimentos, taquiarritmias e fibrilação atrial, bradicardia, edema agudo de pulmão, emergência hipertensiva, TEP, AVC isquêmico, estado de mal epiléptico, hemorragia digestiva alta e intoxicações.',
      'Cada item traz a página do livro da FMUSP ou o nome da diretriz brasileira.',
    ],
    usability: ['Emergência: novo filtro Neuro & Intoxicações.'],
  },
  {
    version: '1.11.0',
    date: 'Dezembro de 2026',
    clinical: [],
    usability: [
      'Novo app Notas: um lugar para anotar o que quiser, com busca e notas fixadas. Salva sozinho enquanto você escreve e funciona sem internet.',
      'A cópia de dados desta página também leva as anotações do app Notas.',
    ],
  },
  {
    version: '1.10.0',
    date: 'Dezembro de 2026',
    clinical: [],
    usability: [
      'Agora dá para copiar suas notas e favoritos, ou salvar em arquivo, e trazer para outro aparelho. Fica nesta página, em "Suas notas e favoritos".',
      'App PCR: botões Parar e Reiniciar sempre à vista, logo abaixo dos relógios. Os dois pedem confirmação.',
    ],
  },
  {
    version: '1.9.1',
    date: 'Dezembro de 2026',
    clinical: [
      'Infarto com supra: prasugrel não recomendado acima de 75 anos ou abaixo de 65 kg (SBC 2019).',
      'Cetoacidose e estado hiperosmolar: no sódio corrigido, o fator passa de 1,6 para 2,4 quando a glicemia está acima de 400 mg/dL (SBD 2026).',
    ],
    usability: [],
  },
  {
    version: '1.9.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Fichas de Emergência atualizadas com diretrizes brasileiras (SBC, ILAS, SBD, SBP, AMIB/SBPT). A fonte aparece ao lado de cada informação.',
      'Cetoacidose e estado hiperosmolar: novos critérios, insulina sem bolus (0,1 U/kg/h na cetoacidose e 0,05 no hiperosmolar) e salina 0,45% só com sódio corrigido de 150 ou mais.',
      'Infarto com supra: clopidogrel sem dose de ataque a partir de 75 anos com fibrinolítico; ticagrelor e prasugrel não devem ser usados com fibrinolítico; novos limites para nitrato.',
      'Anafilaxia: observação de 6–8 horas no caso leve e 24–48 horas no grave, novo volume na criança e infusão contínua de adrenalina se não houver resposta à IM.',
      'Sepse: hidrocortisona 200 mg/dia no choque séptico e vasopressor ainda na 1ª hora. Intubação: rocurônio 1,5 mg/kg e conduta na via aérea falha.',
      'Parada: lidocaína como opção à amiodarona, cloreto de cálcio e bicarbonato de 1 mEq/kg, também no app PCR.',
    ],
    usability: [],
  },
  {
    version: '1.8.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Novo app PCR: conduz a parada do adulto passo a passo, com cronômetro, choques, medicações, causas reversíveis e cuidados pós-parada.',
      'Base: livro Medicina de Emergência (FMUSP, 13ª ed., 2019), com a página de cada item, e diretriz da Sociedade Brasileira de Cardiologia (2019).',
    ],
    usability: [
      'O registro da parada fica salvo no aparelho mesmo se você sair do app, e pode ser copiado.',
    ],
  },
  {
    version: '1.7.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Novo app Exames & Lab, com 36 fichas dos exames mais pedidos no pronto-socorro: para que serve, valor de referência para adultos e o que pode aumentar ou diminuir o resultado.',
      'Referência principal da ABIM (janeiro de 2026). No hemograma, a faixa da população brasileira (PNS) aparece junto.',
    ],
    usability: ['A busca do topo também encontra os exames.'],
  },
  {
    version: '1.6.1',
    date: 'Dezembro de 2026',
    clinical: [],
    usability: [
      'O Help Sutura agora aparece como os outros aplicativos na tela inicial e no menu do computador. Suturas, fios, condutas e calculadoras continuam dentro dele.',
    ],
  },
  {
    version: '1.6.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Novo módulo Emergência, com 8 fichas: intubação, parada cardiorrespiratória, choque, sepse, anafilaxia, infarto com supra de ST, hipercalemia e cetoacidose.',
      'Doses e condutas resumidas do livro Medicina de Emergência: Abordagem Prática (FMUSP, 13ª ed., 2019), com a página de cada informação.',
    ],
    usability: ['A busca do topo também encontra as fichas de emergência.'],
  },
  {
    version: '1.5.0',
    date: 'Dezembro de 2026',
    clinical: [],
    usability: [
      'Nova versão para computador: menu lateral, atalhos para as condutas na tela inicial e conteúdo em duas colunas.',
      'No computador, a ficha da medicação abre ao lado da lista. No celular, nada muda.',
    ],
  },
  {
    version: '1.4.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Doses para adulto e criança em 9 medicações usadas em feridas: dipirona, paracetamol, ibuprofeno, cefalexina, amoxicilina + clavulanato, clindamicina, sulfametoxazol + trimetoprima, doxiciclina e metronidazol.',
      'Amoxicilina + clavulanato no adulto: a dose principal passou a ser 500/125 mg de 8/8h, disponível no SUS. A de 875/125 mg de 12/12h ficou como alternativa.',
      'Mordedura ainda sem infecção: o antibiótico passou de 5–7 para 3–5 dias. Com infecção, continua 5–7 dias.',
      'Celulite: incluída a informação de que o guia da Anvisa indica cefalexina 1 g de 6/6h. A dose principal continua 500 mg de 6/6h.',
      'Nova fonte: guia de antimicrobianos da Anvisa para a atenção primária.',
    ],
    usability: ['Novo filtro "Com dose" na lista de medicações.'],
  },
  {
    version: '1.3.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Nova lista de medicações do SUS (RENAME 2024), com as apresentações e um botão para buscar a bula na Anvisa. Ainda não traz doses.',
    ],
    usability: ['A busca do topo também encontra as medicações do SUS.'],
  },
  {
    version: '1.2.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Nova conduta de queimaduras: térmica, química e elétrica, com critérios para contatar o centro de queimados.',
      'Nova calculadora de hidratação do queimado, para adultos e crianças.',
      'Ferida contaminada na face ou no couro cabeludo: evitar o fechamento primário depois de 12h. Antes, a decisão era individualizada até 24h.',
      'Abscesso drenado: antibiótico dispensado de rotina só abaixo de 2 cm, em pessoa saudável. Antes, o limite era de 2 a 3 cm.',
      'Mordedura de cão na face: incluído o aviso de que o Ministério da Saúde não recomenda suturar e, se for indispensável, orienta pontos isolados.',
      'Soro ou imunoglobulina antirrábica: infiltrar 1 hora antes da sutura, quando ela for indispensável.',
      'Novo aviso: evitar anestésico com vasoconstritor em ferida contaminada, esmagada ou mal perfundida.',
      'Novas fontes: Sociedade Brasileira de Queimaduras (2021 e 2026), Ministério da Saúde e CFM, American Burn Association e AAFP.',
    ],
    usability: [
      'Suturas, fios, condutas e calculadoras agora ficam juntos no Help Sutura, com acesso direto pela tela inicial.',
    ],
  },
  {
    version: '1.1.0',
    date: 'Dezembro de 2026',
    clinical: [
      'Mordeduras agora têm um caminho único, com face separada de mão e pé. Antes, duas telas podiam dar orientações diferentes.',
      'Ferida contaminada na face entre 8 e 24h: a orientação passou a ser individualizar a decisão.',
      'As calculadoras começam vazias. O resultado só aparece depois de preencher todos os dados.',
      'A dose máxima de anestésico é sempre arredondada para baixo.',
      'Bupivacaína: o limite passou a ser 2 mg/kg, até 150 mg, com ou sem vasoconstritor, conforme a bula brasileira. Antes, com vasoconstritor, era de 3 mg/kg, até 225 mg.',
      'Novo quadro sobre o que fazer na suspeita de intoxicação por anestésico local.',
      'Novos avisos: doses de antibiótico são para adultos e a dT não é indicada para menores de 7 anos.',
      'Incluída a dose máxima do soro e da imunoglobulina antirrábicos.',
      'Fontes revistas: Sabiston (22ª ed.), tópicos atuais do UpToDate, AAFP e fontes brasileiras.',
    ],
    usability: [
      'Nova tela inicial.',
      'Nome e CRM do médico responsável pelo conteúdo agora aparecem no app.',
      'O botão voltar do celular fecha a ficha aberta em vez de sair do app.',
      'A busca aceita frases, concentrações e pequenos erros de digitação.',
      'Textos maiores e novo ícone para a tela inicial.',
    ],
  },
];

export const APP_VERSION = APP_RELEASES[0].version;

/** Pontos ainda sem aprovação clínica final. Remover quando aprovados (ver PENDENCIAS.md). */
export const CONTENT_UNDER_REVIEW: string[] = [];
