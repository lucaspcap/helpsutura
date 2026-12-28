# Help Sutura

**Guia de bolso ultrarrápido (PWA / Offline-First)** voltado para Cirurgia Geral e pequenos procedimentos de pronto-socorro, desenhado sob a **regra dos 3 cliques** (< 5 segundos para encontrar fio, conduta ou dose).

## Stack
- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4** (Dark Mode padrão para plantões noturnos + toggle para Light Mode)
- **Lucide React**
- **PWA Offline-First** (`public/manifest.json` + `vite-plugin-pwa` com Workbox precache)
- **Persistência Local** (`localStorage` desacoplado em `src/lib/storage.ts`, estruturado para migração futura para Supabase)

## Módulos
1. **Suturas (Seletor Anatômico):** 9 regiões (Face, Couro Cabeludo, Pescoço, Tronco/Dorso, Braço/Antebraço, Mão/Dedos, Perna/Coxa, Pé/Planta e Mucosas) com fio/calibre, pontos recomendados, dias de retirada, alertas clínicos, favoritos e notas pessoais.
2. **Fios Cirúrgicos:** Comparativo filtrável (*Todos*, *Absorvíveis*, *Inabsorvíveis*, *Monofilamentar*, *Multifilamentar*, *Favoritos*) cobrindo Nylon, Prolene, Vicryl, Monocryl, PDS, Categute e Algodão/Seda.
3. **Condutas ("O que fazer"):** Árvores de decisão rápidas para **Fechamento de Ferimentos**, **Abscessos Cutâneos**, **Mordeduras** e **Queimaduras** (com calculadora de hidratação).
4. **Calculadoras de Plantão:** **Dose Máxima de Anestésico Local** (Lidocaína e Bupivacaína c/ e s/ vaso, mg e mL com teto absoluto) e **Profilaxia Antitetânica** (protocolo MS/PNI Brasil).

## Como rodar localmente
```bash
npm install
npm run dev
```

## Build de produção (PWA)
```bash
npm run typecheck
npm run build
npm run preview
```

> *Ferramenta de apoio à consulta rápida. Não substitui o julgamento clínico e os protocolos da instituição.*
