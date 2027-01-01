# Pendências e Ideias — Veterano Med

> Pasta para concentrar ideias, próximos módulos e pendências antes de publicar cada nova versão.

## 1. Checklist do que Você Precisa Revisar (Antes de Publicar)
*(Tudo rodando apenas localmente em `http://localhost:5173` — nada publicado ainda)*

- [ ] **Novo Logo Profissional do Veterano Med**
  - Conferir em tamanho grande: `http://localhost:5173/icons/icon-512.svg`
  - Conferir no cabeçalho da Home e das páginas internas (`http://localhost:5173`)
  - Decidir se aprova esse logo vetorial ou se quer ver 3 variações novas.
- [ ] **Página Inicial (Home Mobile estilo iPhone & Desktop)**
  - Conferir organização dos ícones ativos (*Help Sutura*, *Medicações*, *Emergência*, *PCR / ACLS*) e futuros (*Prescrições*, *Exames & Lab*).
  - Conferir o Dock inferior mobile (*Help Sutura*, *PCR / ACLS*, *Calculadoras*, *Fontes*).
- [ ] **Área do Médico (Seção de Usuários)**
  - Testar o botão **Conta** no topo da Home (ou **Área do Médico** na sidebar desktop).
  - Testar criar perfil (Nome, Especialidade, CRM, Hospital, E-mail), ver saudação personalizada na Home, conferir **Meus Favoritos**, **Minhas Notas de Plantão** e botão **Exportar Backup (.json)**.
- [ ] **Módulo Emergência (Baseado no Livro Medicina de Emergência USP 13ª ed.)**
  - Revisar os 8 protocolos de Sala Vermelha (SRI, PCR, Choque/DVA, Sepse 1ª hora, Anafilaxia, IAMCSST, Hipercalemia e CAD/EHH) e conferir capítulos/páginas da USP 13ª ed.
- [ ] **App Interativo PCR / ACLS**
  - Testar cronômetro geral, timer regressivo de ciclo 2:00 min, bip sonoro, metrônomo **110 bpm**, seleção de ritmos (FV, TVsp, AESP, Assistolia + protocolo linha reta), botões de Choque/Adrenalina/Amiodarona/Lidocaína, aba **5Hs/5Ts**, aba **Pós-PCR** e **Copiar p/ Prontuário** na aba Log.
- [ ] **Autorização Final:** somente após revisar e aprovar os itens acima, dar o OK para fazer `git push` e publicar na Vercel.

## 2. Próximos Módulos (Roadmap do Super-App)
- [ ] **Prescrições:** modelos prontos de receitas de pronto-socorro (adulto e pediátrico) com cópia em 1 clique.
- [ ] **Posologias:** calculadora de doses por peso (pediatria e adulto) e diluições de emergência.
- [ ] **Exames & Lab:** valores de referência, interpretador rápido de gasometria arterial e distúrbios hidroeletrolíticos.
- [ ] **Expandir Emergência USP:** adicionar AVC agudo (janela de trombólise/NIHSS), Crise Hipertensiva, Arritmias/Taquiarritmias e Intoxicações Exógenas (Caps. 35, 36, 108–110 do livro da USP).

## 3. Contas, Nuvem & Domínio
- [ ] Integrar **Área do Médico** com **Supabase** (login real + sincronização de favoritos e notas entre celular e computador).
- [ ] Configurar domínio personalizado (ex.: `veteranomed.vercel.app` ou `veteranomed.com.br`).

## 4. Novas Ideias (Adicionar Aqui)
- [ ] **App Cirurgia Geral (Guia do Residente R1–R3):** ver plano completo em `pendencias/app-cirurgia-geral-residente.md` (Abdome Agudo, Trauma ATLS, Procedimentos do R1, Pré/Pós-Op e Escores Cirúrgicos).
