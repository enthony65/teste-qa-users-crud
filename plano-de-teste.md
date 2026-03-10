# Plano de Teste

## Frontend

### Cadastro e gerenciamento de usuários

> **Background**
>
> Dado que o usuário acessou a aplicação em [http://localhost:5400](http://localhost:5400)

#### Cenário: Cadastrar usuário com dados válidos

  Quando abrir a modal de cadastro de novo usuário
  E preencher os campos obrigatórios (`Nome`, `Email`, `Telefone`, `dddd/mm/yyyy`, `empresa` )
  E concluir o cadastro
  Então o sistema deve cadastrar o usuário com sucesso
  E deve exibir o novo usuário na listagem

#### Cenário: Impedir cadastro de usuário com campos obrigatórios ausentes

  Quando abrir a modal de cadastro de novo usuário
  E tentar concluir o cadastro sem preencher um ou mais campos obrigatórios
  Então o sistema deve impedir o envio do formulário
  E deve exibir mensagens de validação ao usuário

#### Cenário: Impedir cadastro de usuário com email em formato inválido

  Quando abrir a modal de cadastro de novo usuário
  E preencher o campo de email com um valor de formato inválido (ex:sem @ ou vazio)
  E concluir o cadastro
  Então o sistema deve impedir o cadastro
  E deve exibir mensagem de validação para o campo de email

#### Cenário: Impedir cadastro de usuário com telefone inválido

  Quando abrir a modal de cadastro de novo usuário
  E preencher o campo de telefone com caracteres inválidos (ex: texto ou vazio)
  E concluir o cadastro
  Então o sistema deve impedir o cadastro
  E deve exibir mensagem de validação para o campo de telefone

#### Cenário: Impedir cadastro de usuário com data de nascimento inválida

  Quando abrir a modal de cadastro de novo usuário
  E preencher o campo de data de nascimento com valor inválido (ex.: data futura ou ano inexistente)
  E preencher os demais campos obrigatórios
  E concluir o cadastro
  Então o sistema deve impedir o cadastro
  E deve exibir mensagem de validação para o campo de data de nascimento
  E a listagem não deve quebrar ao exibir os dados

#### Cenário: Manter os dados preenchidos ao falhar validação de empresa

  Quando abrir a modal de cadastro de novo usuário
  E preencher os campos obrigatórios exceto empresa
  E concluir o cadastro
  Então o sistema deve manter a modal aberta
  E deve preservar os dados já preenchidos

#### Cenário: Fechar modal de cadastro sem salvar

  Quando abrir a modal de cadastro de novo usuário
  E preencher um ou mais campos
  E fechar a modal (botão X ou clicando fora) sem clicar em Salvar
  Então o sistema deve fechar a modal
  E não deve cadastrar usuário
  E ao reabrir a modal os campos devem estar vazios

#### Cenário: Exibir corretamente os dados do usuário na listagem

  Dado que existe ao menos um usuário cadastrado
  Quando a listagem de usuários for exibida
  Então os dados do usuário devem ser apresentados corretamente na interface

#### Cenário: Editar usuário existente

  Dado que existe ao menos um usuário cadastrado
  Quando clicar no botão de editar usuário
  E alterar os dados permitidos do usuário
  E salvar a edição
  Então o sistema deve atualizar os dados do usuário na listagem

#### Cenário: Excluir usuário existente

  Dado que existe ao menos um usuário cadastrado
  Quando clicar no botão de apagar usuário e concluir a exclusão
  Então o sistema não deve mais exibir o usuário removido na listagem

---

### Listagem de usuários

> **Background**
>
> Dado que o usuário acessou a aplicação em [http://localhost:5400]

#### Cenário: Carregar listagem de usuários

  Quando a tela inicial for carregada
  Então o sistema deve exibir a listagem de usuários cadastrados

#### Cenário: Exibir estado vazio quando não houver usuários

  Dado que não existe nenhum usuário cadastrado
  Quando a listagem de usuários for exibida
  Então o sistema deve exibir um estado vazio adequado (mensagem ou tabela vazia)
  E não deve exibir erro na interface

#### Cenário: Exibir listagem sem erro quando usuário possui campos textuais muito longos

  Dado que existe usuário cadastrado com grande quantidade de caracteres em um ou mais campos textuais (nome, email, etc.)
  Quando a listagem de usuários for exibida
  Então o sistema deve exibir a listagem sem erros de layout
  E o conteúdo não deve provocar overflow horizontal ou sobreposição de colunas

#### Cenário: Exibir interface corretamente em viewport mobile

  Dado que o usuário acessou a aplicação em dispositivo ou janela com largura de tela mobile (ex.: 375px)
  Quando a tela inicial for carregada
  Então o sistema deve exibir a interface de forma utilizável (conteúdo visível, sem overflow horizontal)
  E a listagem de usuários e o botão de cadastro devem permanecer acessíveis

---

## API

> **Background**
>
> Dado que a API está disponível em [http://localhost:8400]

### Home

#### Cenário: GET `/` retorna 200 e corpo `{"msg": "home"}`

  Quando realizar uma requisição GET para `/`
  Então o sistema deve retornar status 200
  E deve retornar `{"msg": "home"}`

---

### Rotas de Usuário

#### Cenário: GET `/api/user` retorna 200 e lista de usuários

  Quando realizar uma requisição GET para `/api/user`
  Então o sistema deve retornar status 200
  E deve retornar a lista de usuários

#### Cenário: GET `/api/user/{id}` com id válido retorna 200 e User data

  Dado que existe um usuário previamente cadastrado
  Quando realizar uma requisição GET para `/api/user/{id}`
  Então o sistema deve retornar status 200
  E deve retornar User data

#### Cenário: GET `/api/user/{id}` com id em formato inválido retorna 400 ou 500

  Quando realizar uma requisição GET para `/api/user/{id}` com identificador em formato inválido (ex.: string "invalid-id")
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: GET `/api/user/{id}` com id inexistente retorna 404

  Quando realizar uma requisição GET para `/api/user/{id}` com identificador numérico que não existe (ex.: 99999)
  Então o sistema deve retornar status 404 Not Found

#### Cenário: POST `/api/user/create` com payload válido retorna 201 e Created user data

  Quando realizar uma requisição POST para `/api/user/create` com body JSON contendo os campos obrigatórios: `name` (string), `email` (string), `companies` (array de strings/ids)
  Então o sistema deve retornar status 201
  E deve retornar Created user data

#### Cenário: POST `/api/user/create` com payload inválido retorna 400 ou 500

  Quando realizar uma requisição POST para `/api/user/create` com payload inválido (ex.:           ausência de `name`, `email` ou `companies`, ou body vazio)
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: PATCH `/api/user/{id}/update` com payload válido retorna 200 e Updated user data

  Dado que existe um usuário previamente cadastrado
  Quando realizar uma requisição PATCH para `/api/user/{id}/update` com body JSON contendo os campos permitidos: `name` (string), `email` (string), `companies` (array de strings/ids)
  Então o sistema deve retornar status 200
  E deve retornar Updated user data

#### Cenário: PATCH `/api/user/{id}/update` com payload inválido retorna 400 ou 500

  Dado que existe um usuário previamente cadastrado
  Quando realizar uma requisição PATCH para `/api/user/{id}/update` com payload inválido (ex.: body vazio ou com campos não permitidos)
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: DELETE `/api/user/{id}/delete` retorna 200 e Deletion confirmation

  Dado que existe um usuário previamente cadastrado
  Quando realizar uma requisição DELETE para `/api/user/{id}/delete`
  Então o sistema deve retornar status 200
  E deve retornar Deletion confirmation

#### Cenário: DELETE `/api/user/{id}/delete` com id em formato inválido retorna 400 ou 500

  Quando realizar uma requisição DELETE para `/api/user/{id}/delete` com identificador em formato inválido (ex.: string "invalid-id")
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: DELETE `/api/user/{id}/delete` com id inexistente retorna 404

  Quando realizar uma requisição DELETE para `/api/user/{id}/delete` com identificador numérico que não existe (ex.: 99999)
  Então o sistema deve retornar status 404 Not Found

---

### Rotas de Empresa

#### Cenário: GET `/api/company` retorna 200 e lista de empresas

  Quando realizar uma requisição GET para `/api/company`
  Então o sistema deve retornar status 200
  E deve retornar a lista de empresas

#### Cenário: GET `/api/company/{id}` com id válido retorna 200 e Company data

  Dado que existe uma empresa previamente cadastrada
  Quando realizar uma requisição GET para `/api/company/{id}`
  Então o sistema deve retornar status 200
  E deve retornar Company data

#### Cenário: GET `/api/company/{id}` com id em formato inválido retorna 400 ou 500

  Quando realizar uma requisição GET para `/api/company/{id}` com identificador em formato inválido (ex.: string "invalid-id")
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: GET `/api/company/{id}` com id inexistente retorna 404

  Quando realizar uma requisição GET para `/api/company/{id}` com identificador numérico que não existe (ex.: 99999)
  Então o sistema deve retornar status 404 Not Found

#### Cenário: POST `/api/company/create` com payload válido retorna 201 e Created company data

  Quando realizar uma requisição POST para `/api/company/create` com body JSON contendo: `name` (string), `cnpj` (string), `adress` (objeto com `cep`, `country`, `city`, `street_location`, `number`, `district`)
  Então o sistema deve retornar status 201
  E deve retornar Created company data

#### Cenário: POST `/api/company/create` com payload inválido retorna 400 ou 500

  Quando realizar uma requisição POST para `/api/company/create` com payload inválido (ex.: ausência de `name`, `cnpj` ou `adress`, ou `adress` incompleto, ou body vazio)
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: PATCH `/api/company/{id}/update` com payload válido retorna 200 e Updated company data

  Dado que existe uma empresa previamente cadastrada
  Quando realizar uma requisição PATCH para `/api/company/{id}/update` com body JSON contendo: `name` (string), `cnpj` (string), `adress` (objeto com `cep`, `country`, `state`, `city`, `street`, `number`, `district`)
  Então o sistema deve retornar status 200
  E deve retornar Updated company data

#### Cenário: PATCH `/api/company/{id}/update` com payload inválido retorna 400 ou 500

  Dado que existe uma empresa previamente cadastrada
  Quando realizar uma requisição PATCH para `/api/company/{id}/update` com payload inválido (ex.: body vazio ou `adress` incompleto)
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: DELETE `/api/company/{id}/delete` retorna 200 e Deletion confirmation

  Dado que existe uma empresa previamente cadastrada
  Quando realizar uma requisição DELETE para `/api/company/{id}/delete`
  Então o sistema deve retornar status 200
  E deve retornar Deletion confirmation

#### Cenário: DELETE `/api/company/{id}/delete` com id em formato inválido retorna 400 ou 500

  Quando realizar uma requisição DELETE para `/api/company/{id}/delete` com identificador em formato inválido (ex.: string "invalid-id")
  Então o sistema deve retornar status 400 Bad request ou 500 Internal server error

#### Cenário: DELETE `/api/company/{id}/delete` com id inexistente retorna 404

  Quando realizar uma requisição DELETE para `/api/company/{id}/delete` com identificador numérico que não existe (ex.: 99999)
  Então o sistema deve retornar status 404 Not Found