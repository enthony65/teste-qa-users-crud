# Instruções – Execução dos testes automatizados

**Contexto:** Este projeto é um CRUD de usuários vinculados a empresas (frontend + API).  
Os testes automatizados foram escritos em **Cypress** para **API** e **E2E (frontend)**.

---

## 1. Onde estão os testes

Na **raiz do projeto**, os arquivos de teste ficam em:

- Configuração Cypress:
  - `cypress.config.js`

- Testes de **API**:
  - `cypress/e2e/api-user.cy.js` → testa rota home e rotas de usuário.
  - `cypress/e2e/api-company.cy.js` → testa rotas de empresa.

- Testes **E2E** de frontend:
  - `cypress/e2e/users-crud.cy.js` → lista usuários, cadastro, validações, edição, exclusão, layout.

---

## 2. Pré-requisitos

- **Docker e Docker Compose** (para subir o ambiente da aplicação)
- **Node.js** (versão LTS)

---

## 3. Subir o ambiente da aplicação

Na **raiz do projeto** (mesma pasta deste arquivo):

```bash
docker-compose up --build -d
```

Espere o build terminar. Os serviços devem ficar disponíveis em:

- Frontend: `http://localhost:5400`
- API: `http://localhost:8400`

Deixe frontend e API no ar antes de rodar os testes.

---

## 4. Instalar dependências dos testes

Ainda na **raiz do projeto**:

```bash
npm install
```

---

## 5. Abrir o Cypress (interface)

Na **raiz do projeto**:

```bash
npx cypress open
```

Na interface do Cypress:

1. Na tela inicial, clique em **E2E Testing**.
2. Escolha o navegador e clique em **Start E2E Testing**.
3. Na lista de specs, você verá:
   - `api-user.cy.js`
   - `api-company.cy.js`
   - `users-crud.cy.js`
4. Clique em um spec para rodar todos os testes daquele arquivo.

---

## 6. Observações

- Os testes presumem que o banco de dados foi carregado a partir do dump `db/contato_seguro.sql` pelo `docker-compose.yml`.  
- Para focar em tipos específicos de teste:
  - Apenas **API** → execute só `api-user.cy.js` e `api-company.cy.js`.
  - Apenas **E2E de frontend** → execute `users-crud.cy.js`.

