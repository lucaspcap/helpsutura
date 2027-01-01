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
  - **Estado hiperosmolar:** o livro (p. 958) define com pH < 7,3, igual à cetoacidose; parece erro de impressão. A ficha omite o pH. Decidir se inclui "pH > 7,3" com outra fonte.
  - **Livro de 2019:** as fichas ainda não foram comparadas com diretrizes mais novas (parada, sepse, infarto).

## 2. Antes de divulgar

- [x] Nome e CRM do responsável no app (`src/data/author.ts`).
- [ ] Data da revisão clínica e canal de contato no app.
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

## 4. Para retomar (anotado em 31/12/2026, com a versão 1.10.0 no ar)

- [ ] **Atualizar esta pasta:** ela está mais antiga que o site. Guardar antes uma cópia do trabalho do Antigravity. Até lá, **não publicar direto desta pasta**: isso apagaria Exames, PCR corrigido, Emergência atualizada e cópia das notas. A lista de pendências mais completa é a da versão publicada; juntar as duas.
- [ ] **Domínio próprio:** o Dr. Lucas vai registrar no Registro.br (sugestão: veteranomed.com.br, que em 31/12/2026 não tinha registro). Depois:
  1. Ligar o domínio ao projeto na Vercel, sem redirecionar o endereço antigo (redirecionar impede copiar as notas).
  2. Testar o endereço novo no celular e no computador.
  3. Preencher `OFFICIAL_URL` em `src/data/address.ts` (versão publicada): o aviso de mudança passa a aparecer.
- [ ] **Proteções do site:** os cabeçalhos de segurança do `vercel.json` só foram testados no computador. Falta testar, mostrar e publicar, com o aviso de privacidade.
- [ ] **Testar em iPhone real:** no PCR, som dos avisos e tela acesa; em Atualizações, copiar, colar e salvar as notas em arquivo.
- [ ] **Texto de responsabilidade, aguardando aprovação:** "Uso exclusivo de profissionais de saúde habilitados. A responsabilidade por cada conduta é do profissional que atende o paciente."
- [ ] **Do Antigravity, aguardando decisão:** Área do Médico (sair não apaga as notas), "Sobre nós" (confirmar "médico generalista" e "Responsável Técnico") e logo novo.
