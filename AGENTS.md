# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br), projeto prático do [curso.dev](https://curso.dev), desenvolvido com a ajuda de agentes de IA.

O TabNews é uma plataforma de conteúdo sobre programação e tecnologia, com publicações, comentários encadeados e votos (TabCoins).

## Stack

- Next.js (App Router) e React
- JavaScript, sem TypeScript
- CSS global puro
- npm
- PostgreSQL 19.0 no Docker (banco local)

## Comandos

```bash
npm install                     # instala as dependências
docker compose up -d            # sobe o banco local em localhost:5433 (credenciais no .env.development)
docker compose down             # para o banco, mantendo os dados
npm run dev -- -H 127.0.0.1     # desenvolvimento em http://localhost:3000, só nesta máquina
npm run build                   # build de produção
npm run start -- -H 127.0.0.1   # serve o build
npm test                        # sobe o banco, faz o build e roda os testes E2E no servidor de produção
npm run lint                    # verifica o código com o ESLint
npm run format                  # formata os arquivos com o Prettier
npm run format:check            # verifica a formatação sem alterar arquivos
```

## Convenções

- Manter o mínimo de código necessário e seguir as convenções modernas do Next.js.
- Não criar arquivos de configuração, dependências ou abstrações sem necessidade concreta.
- Instalar dependências com versão exata (`npm install --save-exact`).
- Não atualizar a versão do Next.js sem confirmação: ela foi escolhida explicitamente.
- Toda rota precisa de um teste E2E em `tests/` que acesse o servidor e o banco de verdade, sem mocks.
- Textos da interface e mensagens de commit em português.
