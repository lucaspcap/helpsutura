# Auditoria Red Team & Plano de Segurança (AppSec + LGPD) — Veterano Med

## 1. Simulação Red Team: Como um Atacante Tentaria Prejudicar o Site

| Vetor de Ataque | Como o atacante tentaria explorar | Risco Atual (Local/PWA) | Defesa Aplicada / Obrigatória |
| :--- | :--- | :---: | :--- |
| **1. Clickjacking / Phishing** | Colocar o Veterano Med dentro de um `<iframe>` falso para enganar médicos ou roubar credenciais. | Médio (sem header) | **MITIGADO:** `X-Frame-Options: DENY` + `frame-ancestors 'none'` no `vercel.json`. |
| **2. XSS (Injeção de Script)** | Injetar `<script>` via notas pessoais, perfil ou busca para roubar tokens/dados. | Baixo (React escapa por padrão) | **MITIGADO:** Zero uso de `dangerouslySetInnerHTML`/`eval` + **CSP rígido** (`script-src 'self'`) no `vercel.json`. |
| **3. Vazamento de Dados de Pacientes (LGPD)** | Médico digitar nome/CPF de paciente em "Nota Pessoal" ou "Log da PCR" em computador compartilhado do hospital. | **Alto** | **MITIGADO NA UI:** Aviso explícito de LGPD em Notas Pessoais e Perfil + botão "Sair" que limpa o perfil local. |
| **4. DDoS / Estouro de Fatura na IA** | Robô disparar 50.000 requisições para `/api/veterano-ai` para derrubar o site ou zerar sua cota da Gemini API. | Futuro (ao ligar IA) | **OBRIGATÓRIO AO LIGAR IA:** Exigir JWT autenticado (Supabase) + Rate Limit (ex: 30 req/hora por usuário) + `maxOutputTokens` limitado + Cloudflare WAF. |
| **5. Vazamento de Banco (Bypass de RLS)** | Atacante usar a `anon key` pública do Supabase para ler perfis/notas de outros médicos. | Futuro (ao ligar Supabase) | **OBRIGATÓRIO AO LIGAR SUPABASE:** Ativar **RLS (Row Level Security)** em 100% das tabelas com política `auth.uid() = user_id` e nunca expor `service_role` no frontend. |
| **6. Roubo de Conta / Senha Fraca** | Força bruta em login de médicos. | Futuro | Usar Magic Link / OAuth (Google) ou senha forte + proteção contra brute force do Supabase Auth. |

---

## 2. Defesas Já Aplicadas Neste Projeto
- [x] **`vercel.json`** com cabeçalhos de segurança de nível bancário/HealthTech (`HSTS`, `CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
- [x] **Zero sinks de XSS** (`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `document.write`) auditados no `src/`.
- [x] **Avisos explícitos de LGPD** nas notas pessoais e perfil para evitar registro de dados identificáveis de pacientes em computadores compartilhados de pronto-socorro.

## 3. Checklist Obrigatório Antes de Ligar Supabase + IA
- [ ] Habilitar RLS em todas as tabelas (`profiles`, `user_favorites`, `user_notes`) e testar com usuário A tentando ler dados do usuário B (deve retornar 0 linhas).
- [ ] Configurar `GEMINI_API_KEY` **apenas** nas Environment Variables da Vercel (nunca com prefixo `VITE_`).
- [ ] Implementar Rate Limit no endpoint de IA (Upstash Redis ou tabela de quota por `user_id`) + validação de tamanho máximo do prompt (ex: máx. 1.000 caracteres).
- [ ] Configurar domínio próprio atrás da **Cloudflare** (plano gratuito já oferece proteção DDoS L3/L4/L7 + Bot Fight Mode).
- [ ] Criar página de **Política de Privacidade e Termos de Uso (LGPD)** antes do lançamento público.
