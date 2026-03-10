# Instruções – Execução dos testes automatizados

**Contexto:** Este projeto é um CRUD de usuários vinculados a empresas (frontend + API). Os testes foram escritos em **Cypress** (API + E2E). O jeito de rodar é pela **interface do Cypress**: você abre, escolhe o spec e clica para executar.

---

## Pré-requisitos

- **Docker e Docker Compose** (para subir o ambiente)
- **Node.js** (versão LTS)

---

## 1. Subir o ambiente

Na **raiz do projeto**:

```bash
docker-compose up --build -d
```

Espere o build terminar. Frontend fica em http://localhost:5400 e a API em http://localhost:8400. Deixe os dois no ar antes de rodar os testes.

---

## 2. Instalar dependências

Na **raiz do projeto**:

```bash
npm install
```

---

## 3. Abrir o Cypress (interface)

Na **raiz do projeto**:

```bash
npx cypress open
```
---

## 4. Rodar os testes pela interface

1. Na tela inicial do Cypress, clique em **E2E Testing**
2. Escolha o navegador e clique em **Start E2E Testing**.
3. Na lista de specs, você verá os arquivos de teste:
   - **api-user.cy.js** – testes de API (home + rotas de usuário)
   - **api-company.cy.js** – testes de API (rotas de empresa)
   - **users-crud.cy.js** – testes E2E (listagem, cadastro, etc.)
4. Clique em um spec para rodar todos os testes daquele arquivo.

Pronto. É só ir clicando nos specs ou nos testes que quiser rodar.

---
