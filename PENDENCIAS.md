# Pendências do Veterano Med

Atualizado em 28/12/2026. Ao resolver um item, marque-o aqui. Os principais itens da seção 1 também aparecem
para o usuário na página "Atualizações" (`CONTENT_UNDER_REVIEW`, em `src/data/updates.ts`): ao
aprovar, remova de lá.

## 1. Decisões clínicas (aguardando aprovação do médico responsável)

- [x] **Bupivacaína:** aprovado pelo Dr. Lucas em 28/12/2026. Limite de 2 mg/kg em 4h, até 150 mg em adultos, com ou sem vasoconstritor (bula brasileira da Neocaína). Antes: 175 mg sem vaso; 3 mg/kg e 225 mg com vaso.
- [x] **Queimaduras (conduta nova, `src/data/burns.ts`):** aprovado pelo Dr. Lucas em 28/12/2026. Decisões:
  - **Hidratação no adulto:** RESOLVIDO, aprovado pelo Dr. Lucas em 28/12/2026. Iniciar com 2 mL/kg/% e mostrar 4 como "Alternativa: Parkland".
  - **Criança:** RESOLVIDO, aprovado pelo Dr. Lucas em 28/12/2026. Metade em 8 horas e metade em 16 horas, com o aviso de definir a manutenção com o centro de queimados. O comitê de pediatria da SBQ (2026) fala em 16 horas.
  - **Chegada tardia:** RESOLVIDO, aprovado pelo Dr. Lucas em 28/12/2026. A calculadora não corrige o atraso; avisa para individualizar e descontar o volume já recebido.
  - **Transferência:** RESOLVIDO, aprovado pelo Dr. Lucas em 28/12/2026. Contato com o centro a partir de 10% em qualquer idade (ABA), com os critérios de transferência do MS na tela.
  - **Curativo:** RESOLVIDO, aprovado pelo Dr. Lucas em 28/12/2026. Gaze não aderente com vaselina como opção simples (manual da SBQ, 2021); sulfadiazina de prata segue como alternativa.
  - **Bolhas:** RESOLVIDO, aprovado pelo Dr. Lucas em 28/12/2026. Mantido não romper no primeiro atendimento. A SBQ orienta não romper no primeiro atendimento; a AAFP aceita desbridar as maiores que 6 mm ou sobre articulação.
  - **Prática geral, ainda sem fonte:** textos mantidos, aprovado pelo Dr. Lucas em 28/12/2026. Clorexidina longe de olhos e ouvidos, e hipotensão precoce como sinal de outro trauma. Fontes encontradas para as outras duas: não neutralizar produto químico (manual da SBQ, 2021, que registra controvérsia) e limite da oximetria no monóxido de carbono (SBQ, 2026).
  - **Irrigação na queimadura química:** RESOLVIDO, aprovado pelo Dr. Lucas em 28/12/2026. Irrigar por 30 minutos ou mais em todos os casos, com aviso para ligar à toxicologia, sem atrasar a irrigação, em caso de fenol, cal, ácido sulfúrico concentrado ou ácido muriático (manual da SBQ, 2021).
  - **Analgesia:** publicar sem doses, aprovado pelo Dr. Lucas em 28/12/2026. Avaliar em outra versão; o MS e a SBQ trazem doses de dipirona e morfina com valores diferentes.
- [x] **Mordedura de cão na face:** aprovado pelo Dr. Lucas em 28/12/2026. Mantida a opção de fechar até 8–12h, com aviso de que o MS não recomenda suturar e, se indispensável, orienta pontos isolados.
- [x] **Soro antirrábico antes da sutura:** aprovado pelo Dr. Lucas em 28/12/2026. Infiltrar 1 hora antes, conforme o Guia do MS (2024).
- [ ] **Teto do soro antirrábico (SAR 3.000 UI, IGHAR 1.500 UI):** não aparece no Guia do MS (2024), que traz só 40 e 20 UI/kg. Decidir se mantém.
- [x] **Face/couro cabeludo contaminado:** aprovado pelo Dr. Lucas em 28/12/2026. Entre 8 e 12h, individualizar. Depois de 12h, evitar fechar e programar fechamento retardado.
- [x] **Intoxicação por anestésico local (LAST):** aprovado pelo Dr. Lucas em 28/12/2026. Mantido o máximo de 12 mL/kg de emulsão lipídica 20%.
- [x] **Animal silvestre:** aprovado pelo Dr. Lucas em 28/12/2026. Sempre acidente grave, conforme o Guia do MS (2024).
- [x] **Antibiótico em abscesso pequeno drenado:** aprovado pelo Dr. Lucas em 28/12/2026. Dispensado de rotina só abaixo de 2 cm, em pessoa saudável.
- [ ] **Retirada de pontos:** o app usa 12–14 dias (dorso), 10–14 (mão, coxa, joelho) e 14 (pré-tibial), perto da AAFP (10–14). O UpToDate (2025) indica 7–10 no tronco, 8–10 no membro inferior e 10–14 na palma. O Caderno 30 do MS (2011) indica 5 na face, 10–12 em membros inferiores e articulações e 7 nas outras regiões.
- [x] **Vasoconstritor em ferida traumática:** aprovado pelo Dr. Lucas em 28/12/2026. Aviso para evitar em ferida contaminada, esmagada ou mal perfundida; ferida limpa segue igual.
- [ ] **Caderno 30 e lidocaína:** o texto cita 7–10 mg/kg, acima da bula (4,5 sem vaso e 7 com vaso). O app segue a bula; não adotar o valor do Caderno.
- [ ] **Medicações do SUS (`src/data/medications.ts`):** lista montada sem doses, da RENAME 2024 (2ª ed.). Falta o Dr. Lucas avaliar a lista e depois as doses, medicação por medicação.
- [x] **Doses para uso na sutura (`src/data/doses.ts`):** 9 medicações, cinco divergências decididas pelo Dr. Lucas em 30/12/2026:
  1. Amoxicilina + clavulanato no adulto: 500/125 mg 8/8h principal; 875/125 mg 12/12h alternativa.
  2. Mordedura: 3–5 dias sem infecção; 5–7 dias com infecção.
  3. Cefalexina: 500 mg 6/6h, citando 1 g 6/6h da Anvisa na celulite.
  4. Amoxicilina + clavulanato na criança: 50 mg/kg/dia, 8/8h.
  5. Sulfametoxazol + trimetoprima na criança: 8–12 mg/kg/dia de trimetoprima, 12/12h, com aviso de que passa da bula.
- [ ] **Conferir as 9 bulas no Bulário da Anvisa:** foram lidas em sites de bulas; o manual de dengue do MS (6ª ed.), só pelo resumo da busca.
- [ ] **Clindamicina no abscesso:** a conduta traz 300–600 mg 8/8h; a ficha, 300–450 mg 8/8h ou 6/6h (Anvisa). Ambas até 1.800 mg/dia. Decidir se unifica.
- [ ] **RENAME 2026:** estabelecida pela Portaria GM/MS nº 12.741, de 14/12/2026. Em 30/12/2026 a página do MS ainda mostrava só a de 2024. Trocar a lista quando sair a relação completa.
- [ ] **Sabiston (22ª ed.):** os capítulos vieram do sumário da editora; o texto não foi lido. Conferir no livro.
- [ ] **UpToDate:** só cinco tópicos estavam abertos por inteiro (sutura de pele, avaliação de feridas, abscesso, tétano e grampos). Dos demais, foram vistos título, data e sumário. Conferir com assinatura.
- [ ] **Tintinalli (9ª ed.):** confirmar os números dos capítulos citados nas fontes.
- [ ] **Módulo Emergência (`src/data/emergency.ts`):** fichas refeitas em 30/12/2026 pelo livro da FMUSP (13ª ed., 2019), com a página em cada item. Publicação autorizada pelo Dr. Lucas em 30/12/2026 (v1.6.0). Em aberto:
  - **Atualização com fontes brasileiras:** 48 pontos aprovados pelo Dr. Lucas em 31/12/2026 (v1.9.0). Depois ele decidiu não recomendar prasugrel acima de 75 anos ou abaixo de 65 kg (SBC 2019) e usar fator 2,4 no sódio corrigido com glicemia acima de 400 (SBD 2026) (v1.9.1). Mantidos do livro por decisão dele: adrenalina após o 2º choque, adrenalina IM 0,3–0,5 mg, 10 mL de gluconato e 50 g de glicose na hipercalemia.
  - **Insulina no hiperosmolar:** a recomendação da SBD é 0,05 U/kg/h, mas o texto de apoio da mesma página cita 0,05–0,1.
  - **Ciclossilicato de zircônio:** falta conferir a decisão final da Conitec.
  - **11 fichas novas (v1.12.0):** publicação autorizada pelo Dr. Lucas em 01/01/2027. Decisões dele: atropina 1 mg na bradicardia (AHA 2020; livro e SBC 2019 usam 0,5 mg), FA até 24 horas e pralidoxima não recomendada. Falta ele decidir:
    1. Tenecteplase no AVC: hoje só alteplase, com aviso. Alternativa: 0,25 mg/kg, máximo de 25 mg. Um site diz que a Anvisa aprovou em dezembro de 2025; falta a fonte oficial.
    2. Levetiracetam EV no estado de mal: hoje fora. Alternativa: 60 mg/kg, máximo de 4,5 g. Falta fonte brasileira.
    3. Enoxaparina no TEP com clearance abaixo de 30: hoje não usar (livro). Alternativa: 1 mg/kg 1 vez ao dia. Falta conferir na bula brasileira.
    4. FA com Wolff-Parkinson-White estável: hoje só as drogas proibidas. Alternativas: amiodarona (livro, p. 387) ou cardioversão.
  - **Conferir nas fontes:** atropina 1 mg no documento da AHA (não foi aberto), naloxona no Bulário da Anvisa (lida em site de bulas) e tabelas de doses da diretriz de hipertensão de 2025. Estado de mal e sedação têm só o livro como fonte.
- [ ] **PCR (`src/data/pcr.ts`, `src/lib/pcrSession.ts`):** publicação autorizada pelo Dr. Lucas em 30/12/2026 (v1.8.0). Em aberto:
  - **Hipocalemia:** sem dose; o trecho do livro (p. 38) está ilegível no texto extraído.
  - **Nova parada após o RCE:** a contagem de choques recomeça e a de antiarrítmico continua. Regra do app, sem fonte.
  - **iPhone real:** testar o som dos avisos e a tela acesa.
- [ ] **Exames (`src/data/exams.ts`):** 36 fichas para adultos. Falta o Dr. Lucas conferir as listas de causas, que são resumos (páginas longas do Manual MSD lidas só em parte). Publicação autorizada pelo Dr. Lucas em 30/12/2026 (v1.7.0).
  - Usada a ABIM quando o Manual MSD traz outro limite: potássio até 5,0 (MSD 5,5), magnésio a partir de 1,6 (MSD 1,8), cálcio 8,6–10,2 (MSD 8,8–10,4), fósforo a partir de 3,0 (MSD 2,5), TGP até 40 (MSD 25 na mulher e 33 no homem).
  - Faltam: INR, base excess, NT-proBNP, cloro, proteína e hemácias na urina; causas de neutrófilos e linfócitos altos; valores para crianças, gestantes e idosos.

- [ ] **Asteriscos (`src/data/controversies.ts`, v1.13.0):** todo ponto clínico em dúvida leva `*` no item e uma nota na tela. Ao decidir um ponto, tirar a nota e o asterisco.

## 2. Antes de divulgar

- [x] Nome e CRM do responsável no app (`src/data/author.ts`).
- [ ] Data da revisão clínica e canal de contato no app.
- [x] **Reportar erro (v1.13.0):** os relatos vão para o e-mail em `src/data/report.ts`, informado pelo Dr. Lucas em 01/01/2027.
- [ ] Verificar o enquadramento na Anvisa (RDC 657/2022, software como dispositivo médico).
- [ ] Testar em iPhone real: ícone, botão/gesto voltar e atualização.

- [ ] **Domínio próprio:** o Dr. Lucas vai registrar (sugestão: veteranomed.com.br). Depois:
  1. Ligar o domínio ao projeto na Vercel, sem redirecionar o endereço antigo (redirecionar impede copiar as notas).
  2. Testar o endereço novo no celular e no computador.
  3. Preencher `OFFICIAL_URL` em `src/data/address.ts`: o aviso de mudança passa a aparecer no endereço antigo.

## 3. Melhorias

- [ ] Contador de favoritos clicável.
- [x] Backup/exportação das notas pessoais (1.10.0), em Atualizações.
- [ ] Conteúdo novo: cola cirúrgica.
- [x] Doses pediátricas de antibióticos: incluídas nas fichas de medicações (1.4.0).

## 4. Para retomar

- [ ] **Antes de publicar:** em 31/12/2026 um envio direto da pasta (merge com `-X ours`) desfez Exames, Notas, PCR e Emergência no GitHub. Voltou à 1.11.0. Sempre partir da `main` atual e nunca resolver conflito mantendo só um dos lados.
- [x] **Revisar o que o Antigravity fez na Emergência:** refeito em 01/01/2027 pelo livro e por fontes brasileiras (v1.12.0). Os pontos em aberto estão no item do módulo Emergência.
- [ ] **Revisão do que o Antigravity criou (01/01/2027), aguardando decisão do Dr. Lucas:**
  - **Cirurgia R1** (commit `789f1c0`, só na pasta local): 10 fichas sem página do livro. Conferir no Sabiston e buscar fontes brasileiras; decidir a edição (21ª ou 22ª). Corrigir: o botão voltar sai do app com a ficha aberta, a busca não encontra as fichas e o topo mostra "Help Sutura".
  - **Sobre nós** (branch `antigravity/2026-12-31`): confirmar "médico generalista", "Responsável Técnico" e a frase entre aspas. Corrigir "cada conduta exibe a referência (...)" e "100% offline".
  - **Área do Médico** (mesmo branch): não é conta; fica só no aparelho. Sair não apaga as notas, pede e-mail sem uso e o arquivo exportado não abre em "Trazer dados".
  - **PCR e Emergência desse branch:** versões antigas ou já substituídas. Não usar.
  - **Ideias** (`pendencias/` do branch): IA no app, prescrições e contas em nuvem precisam de servidor, privacidade e avaliação da Anvisa antes.
- [x] **App Doses, decidido pelo Dr. Lucas em 01/01/2027:** amoxicilina + clavulanato de 12/12h em 45 mg/kg/dia; ondansetrona só por via oral; prednisolona com máximo por idade (20 mg abaixo de 2 anos, 30 de 2 a 5, 40 a partir de 6, pelo guia ASBAI/SBP 2021; os 60 mg do adolescente, de um protocolo municipal, não foram usados); fentanil até 7 mcg/kg/h, com aviso acima de 2.
- [ ] **App Doses, em aberto:**
  - Adrenalina em bomba: mcg/min (como está) ou mcg/kg/min. O Dr. Lucas deixou para depois; continua com asterisco.
  - Ficaram de fora por falta de fonte brasileira aberta: dipirona injetável em criança, ceftriaxona IM com o volume final, paracetamol 32 mg/mL, amoxicilina em dose alta.
  - Azitromicina e cefalexina: conferidas só pelo resumo da busca; abrir a bula completa. Guia da Anvisa: página da amoxicilina.
- [ ] **Calculadora de plantão (app novo, pedido do Dr. Lucas em 31/12/2026):** definir se é para valores e horas de plantão ou para cálculos clínicos.
- [ ] **Proteções do site:** os cabeçalhos do `vercel.json` (no mesmo branch) só foram testados no computador. Testar, mostrar e publicar com o aviso de privacidade.
- [ ] **Texto de responsabilidade, aguardando aprovação:** "Uso exclusivo de profissionais de saúde habilitados. A responsabilidade por cada conduta é do profissional que atende o paciente."
- [ ] **iPhone real:** em Atualizações, copiar, colar e salvar as notas em arquivo.
