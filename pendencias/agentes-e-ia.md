# Agentes & Arquitetura de IA — Veterano Med

## 1. Agentes Internos que Podemos Criar no Veterano Med

### Agentes para o Médico (dentro do app)
1. **Agente "Veterano de Plantão" (Copiloto Clínico com RAG)**
   - **O que faz:** Responde dúvidas rápidas em linguagem de plantão (*"paciente 75 kg, diabético, mordedura de gato na mão há 10h — qual conduta e receita?"*) usando **exclusivamente a base validada do Veterano Med** (USP 13ª ed., Ministério da Saúde, UpToDate, IDSA) + **cita a fonte exata** em toda resposta.
   - **Segurança:** Nunca inventa dose fora da base; exibe alerta vermelho quando há red flags.

2. **Agente de Prescrição & Diluição Inteligente**
   - **O que faz:** O médico informa peso, idade, função renal (ClCr) e alergias → o agente monta a **prescrição pronta para copiar** (com posologia, diluição em SF/SG, velocidade em bomba de infusão mL/h e ajuste renal).

3. **Agente de Evolução & Prontuário Pós-PCR / Pós-Procedimento**
   - **O que faz:** Pega o **Log da PCR** ou o **procedimento de sutura/drenagem** realizado no app e gera em 2 segundos uma **evolução médica estruturada** (pronta para colar no prontuário eletrônico — MV, Tasy, e-SUS).

4. **Agente "Passagem de Visita" (Residente de Cirurgia Geral)**
   - **O que faz:** Ajuda o R1 a checar pendências do pós-operatório (dieta, profilaxia de TEV, drenos, ATB, exames, critérios de alta).

### Agentes de Desenvolvimento & Qualidade (para manter o site — estilo FilterGamer)
5. **`veterano-clinico-qa` (Auditor Médico & Referências)**
   - Revisa doses, tetos absolutos, links de fontes e consistência com diretrizes atualizadas (MS, AHA, USP, Sabiston) antes de qualquer deploy.
6. **`veterano-dev` (Full-Stack React/PWA/Supabase)**
   - Implementa novos módulos (Cirurgia Geral, Prescrições, Posologias, Exames) mantendo a regra dos 3 cliques e funcionamento 100% offline.

---

## 2. Como Colocar a IA para Rodar no Site (Arquitetura Segura e Barata)

### Arquitetura Recomendada (Vercel + Gemini API + RAG)
```text
[App React / PWA (Veterano Med)]
        │  (HTTPS POST /api/veterano-ai)
        ▼
[Vercel Serverless Function (api/veterano-ai.ts)]  ← Chave GEMINI_API_KEY protegida aqui!
        │
        ├── 1. Busca RAG nos protocolos locais (ou Supabase pgvector / Gemini File Search)
        ├── 2. Chama Gemini 2.5 Flash (respostas em < 2s, custo baixíssimo)
        └── 3. Retorna resposta estruturada + Fontes citadas + Alertas
```

### Por que essa arquitetura é ideal para o Veterano Med?
- **Segurança da chave:** A `GEMINI_API_KEY` nunca fica exposta no navegador do celular — fica nas variáveis de ambiente da Vercel.
- **Offline-first preservado:** Todo o conteúdo principal (Suturas, Fios, Condutas, Calculadoras, Emergência USP, PCR) continua funcionando **100% offline**. A IA entra como camada extra quando houver internet no plantão.
- **Controle de custo e abuso:** Rate limit por usuário (via Supabase Auth na Área do Médico) + respostas curtas e diretas (Gemini Flash custa centavos por milhares de consultas).
- **Zero alucinação em doses:** Usando **RAG** (File Search / embeddings dos livros e protocolos aprovados) + prompt restritivo, a IA só responde com base nas fontes oficiais cadastradas e sempre mostra a referência.
