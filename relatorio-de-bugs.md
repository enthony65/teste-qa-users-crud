# Relatório de Bugs

## Modal de cadastro de usuário perde os dados preenchidos ao validar empresa obrigatória

- **Onde ocorre:** Tela inicial / Modal de cadastro de usuário
- **Passos para reproduzir:**
  1. Clicar no botão `+ Novo Usuário`
  2. Preencher os campos `Nome`, `Email` e `Data de nascimento`
  3. Não selecionar nenhuma `Empresa`
  4. Clicar em salvar
  5. Na mensagem `Atenção! Insira as empresas do usuário!`, clicar em `OK`
- **Resultado obtido:** após clicar em `OK`, a modal de criação de usuário é fechada e todas as informações digitadas são perdidas
- **Resultado esperado:** o sistema deve manter a modal de cadastro aberta e preservar os dados já preenchidos para que o usuário complemente apenas o campo pendente

## Campo de telefone aceita caracteres não numéricos e salva dados inválidos

- **Onde ocorre:** Tela inicial / Modal de cadastro de usuário / Campo `Telefone`
- **Passos para reproduzir:**
  1. Clicar no botão `+ Novo Usuário`
  2. Preencher o campo `Telefone` com letras ou caracteres não numéricos
  3. Preencher os demais campos obrigatórios
  4. Concluir o cadastro
  5. Verificar os dados salvos na listagem
- **Resultado obtido:** o sistema aceita caracteres não numéricos no campo `Telefone` e persiste o valor inválido após o cadastro
- **Resultado esperado:** o sistema deve validar o campo `Telefone`, aceitar apenas números no formato esperado e impedir a persistência de dados inválidos, exemplo de formato esperado ( `(11) 91234-5678`)

## Campo de email aceita valores fora do formato de email e salva dados inválidos

- **Onde ocorre:** Tela inicial / Modal de cadastro de usuário / Campo `Email`
- **Passos para reproduzir:**
  1. Clicar no botão `+ Novo Usuário`
  2. Preencher o campo `Email` com um valor inválido, exemplo(texto sem `@`)
  3. Preencher os demais campos obrigatórios
  4. Concluir o cadastro
  5. Verificar os dados salvos na listagem
- **Resultado obtido:** o sistema aceita qualquer conteúdo no campo `Email`, inclusive valores fora do formato válido, e persiste esse dado após o cadastro
- **Resultado esperado:** o sistema deve validar o formato do email antes de salvar e impedir a persistência de valores inválidos

## Sistema permite cadastrar data de nascimento inválida e quebra a listagem de usuários

- **Onde ocorre:** Tela inicial / Modal de cadastro de usuário / Listagem de usuários
- **Passos para reproduzir:**
  1. Clicar no botão `+ Novo Usuário`
  2. Preencher os campos obrigatórios do formulário
  3. Informar uma data inválida no campo `Data de nascimento`, por exemplo com ano `18888`
  4. Concluir o cadastro
  5. Observar a listagem de usuários após o salvamento
- **Resultado obtido:** o sistema permite salvar a data inválida e, ao carregar a listagem, a interface apresenta erro `RangeError: Invalid time value`
- **Resultado esperado:** o sistema deve validar a data de nascimento antes de salvar e impedir o cadastro com valores inválidos. Caso um dado inválido seja retornado, a interface não deve quebrar ao renderizá-lo

## Campos não possuem limite de caracteres e quebram o layout

- **Onde ocorre:** Tela inicial / Listagem de usuários
- **Passos para reproduzir:**
  1. Clicar no botão `+ Novo Usuário`
  2. Inserir uma quantidade muito grande de caracteres em campos textuais do formulário
  3. Concluir o cadastro do usuário
  4. Observar a listagem de usuários após a criação
- **Resultado obtido:** ao cadastrar um usuário com muitos caracteres, o layout da listagem de usuários quebra
- **Resultado esperado:** os campos devem possuir limite de caracteres e/ou a listagem deve se adaptar sem quebrar a interface



## Botão de editar usuário não executa nenhuma ação

- **Onde ocorre:** Tela inicial / Listagem de usuários / Ação `Editar`
- **Passos para reproduzir:**
  1. Acessar a listagem de usuários
  2. Localizar um usuário cadastrado
  3. Clicar no botão com ícone de editar
- **Resultado obtido:** ao clicar no botão de editar, nenhuma ação é executada
- **Resultado esperado:** o sistema deve abrir o fluxo de edição do usuário selecionado

## Usuário continua visível na listagem após mensagem de exclusão com sucesso

- **Onde ocorre:** Tela inicial / Listagem de usuários / Ação `Apagar`
- **Passos para reproduzir:**
  1. Acessar a listagem de usuários
  2. Localizar um usuário cadastrado
  3. Clicar no botão de apagar usuário
  4. Verificar a listagem de usuários após a exclusão
- **Resultado obtido:** o sistema exibe mensagem de sucesso, porém o usuário continua visível na listagem
- **Resultado esperado:** após a mensagem de sucesso, o usuário deve deixar de ser exibido na listagem

## API GET /api/user retorna usuários excluídos (show=0) na listagem

- **Onde ocorre:** API / Endpoint GET `/api/user`
- **Passos para reproduzir:**
  1. Excluir um usuário (o backend marca o usuário com `show = 0` na base)
  2. Realizar uma requisição GET para `/api/user` (ex.: Postman ou Insomnia)
  3. Verificar o corpo da resposta
- **Resultado obtido:** a API retorna status 200 e inclui na lista usuários com `show: "0"` (excluídos), que deveriam ser filtrados
- **Resultado esperado:** o endpoint GET `/api/user` deve retornar apenas usuários ativos (ex.: `show = 1`), de modo que a listagem no frontend não exiba usuários já excluídos
- **Observação:** este comportamento da API é a causa do bug "Usuário continua visível na listagem após mensagem de exclusão com sucesso" no frontend

## GET /api/user/{id} com id inexistente retorna 404 não documentado

- **Onde ocorre:** API / Endpoint GET `/api/user/{id}` / Documentação
- **Passos para reproduzir:**
  1. Consultar a documentação do endpoint GET `/api/user/{id}` (Possible Returns: 200, 400, 500)
  2. Realizar uma requisição GET para `/api/user/{id}` com um id que não existe (ex.: 99999)
  3. Verificar o status e o corpo da resposta
- **Resultado obtido:** a API retorna status **404 Not Found** e corpo `{"message": "requested data not found!"}`, a documentação informa apenas 400 Bad request e 500 Internal server error
- **Resultado esperado:** a documentação da API deve incluir 404 entre os retornos possíveis para id inexistente

## POST /api/user/create retorna 200 em vez de 201

- **Onde ocorre:** API / Endpoint POST `/api/user/create` / Documentação (README seção 5)
- **Passos para reproduzir:**
  1. Consultar a documentação do endpoint POST `/api/user/create` (Possible Returns: 201 Created user data)
  2. Realizar uma requisição POST para `/api/user/create` com payload válido (`name`, `email`, `companies`)
  3. Verificar o status da resposta
- **Resultado obtido:** a API retorna status **200 OK** e os dados do usuário criado, a documentação informa 201 para criação
- **Resultado esperado:** o endpoint deve retornar status **201** (Created) quando um usuário for criado com sucesso

## PATCH /api/user/{id}/update retorna 500 mesmo com payload válido

- **Onde ocorre:** API / Endpoint PATCH `/api/user/{id}/update`
- **Passos para reproduzir:**
  1. Realizar uma requisição PATCH para `/api/user/{id}/update` (id válido) com body JSON contendo `name`, `email`, `telephone`, `birth_date`, `birth_city`, `companies`, seguindo o formato descrito na documentação.
  2. Verificar a resposta.
- **Resultado obtido:** mesmo enviando o payload no formato esperado, a API responde com status **500 Internal Server Error**. A aplicação exibe a tela de erro do Slim com a mensagem:
  
  `TypeError: array_intersect(): Argument #1 ($array) must be of type array, null given`  
  (arquivo `/var/www/html/Classes/Util/ValidateArgs.php`, linha 29).
- **Resultado esperado:** quando o corpo da requisição está correto e o id é válido, o endpoint deveria retornar status 200 e Updated user data; em caso de problema de validação de entrada, o retorno esperado seria 400 ou 500 com tratamento adequado

## DELETE /api/user/{id}/delete com id inexistente retorna 404 não documentado

- **Onde ocorre:** API / Endpoint DELETE `/api/user/{id}/delete` / Documentação (README seção 5)
- **Passos para reproduzir:**
  1. Consultar a documentação do endpoint DELETE `/api/user/{id}/delete` (Possible Returns: 200, 400, 500)
  2. Realizar uma requisição DELETE para `/api/user/{id}/delete` com um id que não existe (ex.: 9999)
  3. Verificar o status e o corpo da resposta
- **Resultado obtido:** a API retorna status **404 Not Found** e corpo `{"message": "unable to delete data!"}`; a documentação informa apenas 400 Bad request e 500 Internal server error
- **Resultado esperado:** a documentação da API deve incluir 404 entre os retornos possíveis para id inexistente (recurso não encontrado para exclusão)

## GET /api/company/{id} com id inexistente retorna 404 não documentado

- **Onde ocorre:** API / Endpoint GET `/api/company/{id}` / Documentação (README seção 5)
- **Passos para reproduzir:**
  1. Consultar a documentação do endpoint GET `/api/company/{id}` (Possible Returns: 200, 400, 500)
  2. Realizar uma requisição GET para `/api/company/{id}` com um id que não existe (ex.: 3)
  3. Verificar o status e o corpo da resposta
- **Resultado obtido:** a API retorna status **404 Not Found** e corpo `{"message": "requested data not found!"}`, a documentação informa apenas 400 Bad request e 500 Internal server error
- **Resultado esperado:** a documentação da API deve incluir 404 entre os retornos possíveis para id inexistente

## DELETE /api/company/{id}/delete com id inexistente retorna 404 não documentado

- **Onde ocorre:** API / Endpoint DELETE `/api/company/{id}/delete` / Documentação (README seção 5)
- **Passos para reproduzir:**
  1. Consultar a documentação do endpoint DELETE `/api/company/{id}/delete` (Possible Returns: 200, 400, 500)
  2. Realizar uma requisição DELETE para `/api/company/{id}/delete` com um id que não existe (ex.: 20)
  3. Verificar o status e o corpo da resposta
- **Resultado obtido:** a API retorna status **404 Not Found** e corpo `{"message": "unable to delete data!"}`, a documentação informa apenas 400 Bad request e 500 Internal server error
- **Resultado esperado:** a documentação da API deve incluir 404 entre os retornos possíveis para id inexistente (recurso não encontrado para exclusão)

## PATCH /api/company/{id}/update retorna 500 mesmo com payload válido

- **Onde ocorre:** API / Endpoint PATCH `/api/company/{id}/update`
- **Passos para reproduzir:**
  1. Realizar uma requisição PATCH para `/api/company/{id}/update` com body JSON contendo `name`, `cnpj`, `id_adress` e `adress` (objeto com `cep`, `country`, `state`, `city`, `street`, `number`, `district`), seguindo o formato utilizado pela API.
  2. Verificar a resposta.
- **Resultado obtido:** mesmo com o payload seguindo o formato esperado, a API responde com status **500 Internal Server Error**. A aplicação apresenta a tela de erro do Slim com a mensagem:
  
  `TypeError: array_intersect(): Argument #1 ($array) must be of type array, null given`  
  (arquivo `/var/www/html/Classes/Util/ValidateArgs.php`, linha 29).
- **Resultado esperado:** quando o corpo da requisição está correto e o id é válido, o endpoint deveria retornar status 200 e Updated company data; se houvesse algum problema de validação de entrada, o retorno esperado seria 400 ou 500 com tratamento de erro apropriado, e não um erro interno desse tipo.

## Documentação de Create Company não descreve o body da requisição

- **Onde ocorre:** `README.md` da raiz do projeto (seção 5 – POST `/api/company/create` / Body)
- **Passos para reproduzir:**
  1. Consultar o item `Create Company` na seção 5 do `README.md` da raiz.
  2. Observar que o campo **Body** está vazio (sem exemplos ou lista de campos).
  3. Tentar montar uma requisição POST para `/api/company/create` apenas com base nessa documentação.
  4. Verificar na prática que a API exige um payload com campos como `name`, `cnpj` e um objeto de endereço `adress` contendo, por exemplo, `cep`, `country`, `state`, `city`, `street`, `number` e `district`.
- **Resultado obtido:** a documentação principal do teste não informa quais campos precisam ser enviados no body do `POST /api/company/create`; para descobrir o payload correto foi necessário consultar também o `backend/README.md`, comparar com o comportamento da API e fazer tentativas até chegar no payload aceito.
- **Resultado esperado:** a seção 5 do `README.md` da raiz deveria descrever explicitamente o body esperado para `POST /api/company/create` (nomes dos campos e estrutura mínima), de forma que seja possível montar a requisição correta usando apenas essa documentação.

## Nome do campo no body da API usa escrita incorreta ("adress" em vez de "address")

- **Onde ocorre:** API – Body das requisições POST `/api/company/create` e PATCH `/api/company/{id}/update` (objeto de endereço)
- **Passos para reproduzir:**
  1. Montar o body JSON para criar ou atualizar company conforme a documentação
  2. Observar que o objeto de endereço deve ser enviado com a chave **"adress"**
- **Resultado obtido:** a API exige **"adress"** como nome da chave do objeto de endereço no payload; em inglês a escrita correta é **"address"**
- **Resultado esperado:** a API deveria aceitar (e a documentação descrever) o campo com a escrita correta **"address"**, para não obrigar o uso de nomenclatura incorreta no payload
- **Impacto:** desenvolvedores podem usar o nome correto (`address`) por engano, causando falhas difíceis de diagnosticar e aumentando o retrabalho para ajustar payloads e código cliente.

## Documentação da API de usuário incompleta (Create/Update User)

- **Onde ocorre:** `README.md` da raiz do projeto (seção 5 – Body de Create/Update User)
- **Passos para reproduzir:**
  1. Consultar a documentação dos endpoints POST `/api/user/create` e PATCH `/api/user/{id}/update`
  2. Comparar o corpo (Body) documentado com o payload aceito pela API e enviado pelo frontend
- **Resultado obtido:** a documentação informa apenas os campos `name`, `email` e `companies`, enquanto na prática o modelo de usuário utilizado pelo sistema também inclui `telephone`, `birth_date` e `birth_city` (por exemplo, no frontend e em outras operações).
- **Resultado esperado:** a documentação da API deve refletir o modelo real de dados, descrevendo todos os campos aceitos no corpo da requisição, mesmo que alguns não sejam obrigatórios para o sucesso do `create`, para evitar dúvidas em casos de uso futuros.

## Campo de empresas exibe nomes genéricos e dificulta a identificação da empresa vinculada

- **Onde ocorre:** Tela inicial / Modal de cadastro de usuário / Campo `Empresas`
- **Passos para reproduzir:**
  1. Clicar no botão `+ Novo Usuário`
  2. Abrir o campo `Empresas`
  3. Observar as opções disponíveis para seleção
- **Resultado obtido:** o campo exibe apenas nomes genéricos como `Empresa 1`, `Empresa 2` e `Empresa 3`, dificultando a identificação correta da empresa selecionada
- **Resultado esperado:** o sistema deve exibir nomes que permitam identificar claramente cada empresa vinculada, reduzindo ambiguidades no cadastro

## Listagem de usuários não deixa claro quando há mais de uma empresa vinculada

- **Onde ocorre:** Tela inicial / Listagem de usuários
- **Passos para reproduzir:**
  1. Clicar no botão `+ Novo Usuário`
  2. Preencher os campos obrigatórios do usuário
  3. Selecionar mais de uma empresa no campo de empresas (ex.: `Empresa 1` e `Empresa 2`)
  4. Concluir o cadastro e observar a linha correspondente na listagem de usuários
- **Resultado obtido:** na tabela de usuários não fica visível que o usuário está vinculado a mais de uma empresa (as empresas não aparecem listadas de forma clara, ou aparecem de forma truncada/ambígua).
- **Resultado esperado:** a interface deve deixar claro quando o usuário possui múltiplas empresas vinculadas (por exemplo, exibindo todas as empresas, um resumo como “+N empresas” com detalhe em tooltip/modal, ou outro padrão visual que evidencie essa informação).

## Documentação do PATCH `/api/company/{id}/update` incompleta (id_adress)

- **Onde ocorre:** `README.md` da raiz do projeto (seção 5 – Body de Update Company)
- **Passos para reproduzir:**
  1. Consultar a documentação do endpoint PATCH `/api/company/{id}/update`
  2. Enviar requisição com body contendo apenas `name`, `cnpj` e `adress` (sem `id_adress`)
  3. Verificar o comportamento
- **Resultado obtido:** a API exige o campo `id_adress` no body para atualizar o endereço da empresa, sem ele, a atualização falha ou pode gerar erro. A documentação não menciona esse campo.
- **Resultado esperado:** a documentação deve informar que `id_adress` é obrigatório no body quando o objeto `adress` for enviado, indicando que o valor pode ser obtido via GET `/api/company/{id}`

