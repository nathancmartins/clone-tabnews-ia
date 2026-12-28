# Projeto: clone-tabnews-ia

Este documento reúne as diretrizes fundamentais, objetivos e padrões do projeto para contextualizar agentes de IA e desenvolvedores em qualquer sessão.

---

## 🎯 Objetivo

Implementação/clone da plataforma [TabNews](https://tabnews.com.br) construída com auxílio de Inteligência Artificial, seguindo boas práticas de engenharia de software inspiradas no curso.dev (Filipe Deschamps).

---

## 🛠️ Stack Tecnológica

- **Framework Web:** Next.js (App Router)
- **Biblioteca de UI:** React
- **Ambiente / Gerenciador de Pacotes:** Node.js / npm
- **Banco de Dados:** PostgreSQL 19.0 (via Docker Compose em `infra/compose.yaml`)

---

## 🚀 Scripts Principais

- `npm run dev`: Inicia o servidor de desenvolvimento
- `npm run build`: Cria o bundle otimizado para produção
- `npm start`: Inicia o servidor em modo de produção
- `npm run services:up`: Sobe os serviços locais (PostgreSQL 19.0) via Docker Compose
- `npm run services:stop`: Para os containers dos serviços locais
- `npm run services:down`: Para e remove os containers dos serviços locais
- `npm test`: Faz o build, sobe o servidor, executa os testes com Vitest e encerra o servidor
- `npm run lint`: Executa o ESLint para verificar problemas de código
- `npm run format`: Formata os arquivos do projeto com o Prettier

---

## 🧪 Regras de Testes

- **Cobertura obrigatória por rota:** toda rota da aplicação (páginas e endpoints de API) precisa ter um teste E2E correspondente em `tests/integration/` (por exemplo, `tests/integration/api/v1/<recurso>/<metodo>.test.js`).
- **Sem mocks de servidor ou banco:** os testes E2E devem acessar o servidor HTTP da aplicação e o banco de dados PostgreSQL reais — não mockar requisições para a própria API nem mockar conexões/consultas ao banco.
- **Execução local:** garanta que o banco local esteja rodando (`npm run services:up`) antes de executar `npm test`.

---

## 🔀 Fluxo de Trabalho Git (GitHub Flow)

- **Sempre partir da `main` atualizada:** antes de iniciar qualquer alteração, mude para a branch `main` e atualize-a (`git checkout main` e `git pull --ff-only origin main`).
- **Trabalhar em branch dedicada:** crie uma nova branch descritiva a partir da `main` atualizada para cada tarefa, correção ou funcionalidade — nunca faça commits diretos na `main`.
- **Pull Request para integração:** publique a branch no repositório remoto, abra um Pull Request para a `main`, valide os checks (lint, testes e build) e faça o merge via PR.
- **Limpeza após o merge:** depois que o PR for mergeado, volte para a `main`, atualize-a e apague tanto a branch local (`git branch -d <branch>`) quanto a branch remota (`git push origin --delete <branch>` ou pela opção de exclusão do PR no GitHub).
