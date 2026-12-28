# Pendências do Veterano Med

Atualizado em 28/12/2026. Ao resolver um item, marque-o aqui. Os principais itens da seção 1 também aparecem
para o usuário na página "Atualizações" (`CONTENT_UNDER_REVIEW`, em `src/data/updates.ts`): ao
aprovar, remova de lá.

## 1. Decisões clínicas (aguardando aprovação do médico responsável)

- [x] **Bupivacaína:** aprovado pelo Dr. Lucas em 28/12/2026. Limite de 2 mg/kg em 4h, até 150 mg em adultos, com ou sem vasoconstritor (bula brasileira da Neocaína). Antes: 175 mg sem vaso; 3 mg/kg e 225 mg com vaso.
- [ ] **Mordedura de cão na face:** o app admite avaliar fechamento primário até 8–12h, inclusive em laceração profunda. A favor: RCBC 2016 (146 crianças) e 2000 (42 pacientes), sem infecção. Contra: o Guia do MS (2024) não recomenda suturar; se indispensável, pontos isolados. O Caderno 30 abre exceção para ferida extensa com necessidade estética ou funcional.
- [ ] **Soro antirrábico antes da sutura:** o Guia do MS (2024) manda infiltrar 1 hora antes. O app diz só "antes". Sugestão: incluir o intervalo.
- [ ] **Teto do soro antirrábico (SAR 3.000 UI, IGHAR 1.500 UI):** não aparece no Guia do MS (2024), que traz só 40 e 20 UI/kg. Decidir se mantém.
- [ ] **Face/couro cabeludo contaminado entre 8 e 24h:** passou de "não suturar" para decisão individualizada.
- [ ] **Intoxicação por anestésico local (LAST):** emulsão lipídica 20%, bolus 1,5 mL/kg, infusão 0,25 mL/kg/min, máximo 12 mL/kg. O artigo brasileiro (ABCD, 2012) traz o mesmo bolus e infusão, com limite de 10 mL/kg em 30 minutos.
- [ ] **Animal silvestre:** o app trata todo acidente como grave. Confirmado pela regra nacional: o Guia do MS (2024, vol. 3) classifica sempre como grave. Falta só o ok do médico.
- [ ] **Antibiótico em abscesso pequeno drenado:** o app diz que geralmente não precisa abaixo de 2–3 cm. O Caderno 30 do MS (2011) apoia drenagem isolada no abscesso simples. O UpToDate (2026) sugere antibiótico após toda drenagem e aceita não usar em pessoa saudável com abscesso < 2 cm.
- [ ] **Ferida contaminada na face entre 12 e 24h:** o app permite individualizar. O UpToDate (2025) aceita cabeça/pescoço até 24h, mas orienta evitar fechar feridas contaminadas depois de 12h.
- [ ] **Retirada de pontos:** o app usa 12–14 dias (dorso), 10–14 (mão, coxa, joelho) e 14 (pré-tibial), perto da AAFP (10–14). O UpToDate (2025) indica 7–10 no tronco, 8–10 no membro inferior e 10–14 na palma. O Caderno 30 do MS (2011) indica 5 na face, 10–12 em membros inferiores e articulações e 7 nas outras regiões.
- [ ] **Vasoconstritor em ferida traumática:** o Caderno 30 do MS (2011) orienta evitar. O app permite lidocaína com vaso. Conferir.
- [ ] **Caderno 30 e lidocaína:** o texto cita 7–10 mg/kg, acima da bula (4,5 sem vaso e 7 com vaso). O app segue a bula; não adotar o valor do Caderno.
- [ ] **Sabiston (22ª ed.):** os capítulos vieram do sumário da editora; o texto não foi lido. Conferir no livro.
- [ ] **UpToDate:** só cinco tópicos estavam abertos por inteiro (sutura de pele, avaliação de feridas, abscesso, tétano e grampos). Dos demais, foram vistos título, data e sumário. Conferir com assinatura.
- [ ] **Tintinalli (9ª ed.):** confirmar os números dos capítulos citados nas fontes.

## 2. Antes de divulgar

- [x] Nome e CRM do responsável no app (`src/data/author.ts`).
- [ ] Data da revisão clínica e canal de contato no app.
- [ ] Verificar o enquadramento na Anvisa (RDC 657/2022, software como dispositivo médico).
- [ ] Testar em iPhone real: ícone, botão/gesto voltar e atualização.

## 3. Melhorias

- [ ] Contador de favoritos clicável.
- [ ] Backup/exportação das notas pessoais.
- [ ] Conteúdo novo: cola cirúrgica e queimaduras.
- [ ] Doses pediátricas de antibióticos (hoje há só o aviso de dose para adultos).
