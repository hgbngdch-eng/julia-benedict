# COOLIFY-EXPORT.md

## O que Ã© este projeto
**Chimera Host Hub** Ã© um diretÃ³rio interativo das 33 plataformas de self-hosting mais influentes de 2026. O projeto inclui uma tabela inteligente e guias de deploy detalhados.

## Status de ExportaÃ§Ã£o
- [✅] Dockerfile (Multi-stage, Node 22)
- [✅] Docker Compose (ProduÃ§Ã£o)
- [✅] Health Check (`/health`)
- [✅] Graceful Shutdown (SIGTERM/SIGINT)
- [✅] ValidaÃ§Ã£o de Env (Zod)
- [✅] Testes Automatizados (Vitest)
- [✅] Error Boundary (React)

## CorreÃ§Ãµes de Arquitetura Aplicadas
- **ARCH_2 (Hardcoded Port):** Porta agora consumida via `process.env.PORT` no `server.ts`.
- **ARCH_4 (Fetch Timeout):** Adicionado `AbortController` com timeout de 30s no download de vÃdeos do Veo.
- **ARCH_5 (Graceful Shutdown):** Implementado no `server.ts` via `src/lib/shutdown.ts`.
- **ARCH_7 (Error Boundary):** Envolvido o app principal para capturar falhas de renderizaÃ§Ã£o.

## Arquivos Criados
| Arquivo | PropÃ³sito |
| :--- | :--- |
| `Dockerfile` | Build e runtime otimizado para produÃ§Ã£o. |
| `docker-compose.yml` | OrquestraÃ§Ã£o de serviÃ§os e healthchecks. |
| `server.ts` | Servidor Express para servir o SPA e prover API de health. |
| `src/lib/env.ts` | ValidaÃ§Ã£o rigorosa de variÃ¡veis de ambiente no startup. |
| `src/lib/shutdown.ts` | Encerramento limpo de conexÃµes. |
| `tests/smoke.test.ts` | Garante que o core do app estÃ¡ funcional. |

## ConfiguraÃ§Ã£o Coolify
- **Source:** GitHub / Local
- **Build Pack:** Dockerfile
- **Port:** 3000
- **Health Check Path:** `/health`
- **Build Command:** `npm run build` (executado dentro do Dockerfile)

## VariÃ¡veis de Ambiente
| VariÃ¡vel | ObrigatÃ³ria | DescriÃ§Ã£o |
| :--- | :--- | :--- |
| `AUTH_USER` | ⚪ NÃ£o | UsuÃ¡rio para acesso ao Hub (padrÃ£o: garuda69). |
| `AUTH_PASS` | ⚪ NÃ£o | Senha para acesso ao Hub (padrÃ£o: 589916b2). |
| `PORT` | ⚪ NÃ£o | Porta do servidor (padrÃ£o: 3000). |
| `NODE_ENV` | ⚪ NÃ£o | Ambiente (production/development). |

## Ordem de Deploy no Coolify
1. O Coolify detectarÃ¡ o `Dockerfile` automaticamente.
2. O build rodarÃ¡ os testes (`npm run test`) antes de finalizar.
3. O container subirÃ¡ com o usuÃ¡rio `nodejs` (non-root).

## O que acontece no build automaticamente
1. InstalaÃ§Ã£o de dependÃªncias.
2. ExecuÃ§Ã£o de testes unitÃ¡rios e smoke tests.
3. Build do frontend Vite.
4. InicializaÃ§Ã£o do servidor Express.

## Rollback
`git revert HEAD` remove todas as configuraÃ§Ãµes de infraestrutura adicionadas.
