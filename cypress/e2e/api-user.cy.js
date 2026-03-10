/**
 * Testes de API – rotas de usuário e home.
 */

const apiUrl = Cypress.env('apiUrl');

describe('API Home', () => {
  it('GET / deve retornar 200 e corpo {"msg": "home"}', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/`,
    }).then((response) => {
      expect(response.status, 'status da home deve ser 200').to.eq(200);
      expect(response.body, 'corpo da home deve ser {"msg": "home"}').to.deep.eq({
        msg: 'home',
      });
    });
  });
});

describe('API User Routes', () => {
  it('GET /api/user deve retornar 200 e lista de usuários', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/user`,
    }).then((response) => {
      expect(response.status, 'status deve ser 200').to.eq(200);
      expect(response.body, 'corpo deve ser uma lista de usuários').to.be.an('array');
    });
  });

  it('GET /api/user/{id} com id válido deve retornar 200 e User data', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/user`,
    }).then((listResponse) => {
      const users = listResponse.body;
      expect(users.length, 'deve existir ao menos um usuário para o teste').to.be.greaterThan(0);
      const existingId = users[0].id_user || users[0].id || users[0].idUser;

      cy.request({
        method: 'GET',
        url: `${apiUrl}/api/user/${existingId}`,
      }).then((response) => {
        expect(response.status, 'status deve ser 200 para id válido').to.eq(200);
        expect(response.body, 'corpo deve conter dados do usuário').to.be.an('object');
      });
    });
  });

  it('GET /api/user/{id} com id em formato inválido deve retornar 400 ou 500', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/user/invalid-id`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        [400, 500],
        'id em formato inválido (string) deve retornar 400 ou 500'
      ).to.include(response.status);
    });
  });

  it('GET /api/user/{id} com id inexistente deve retornar 404', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/user/99999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        response.status,
        'id numérico inexistente deve retornar 404 Not Found'
      ).to.eq(404);
    });
  });

  it('POST /api/user/create com payload válido deve retornar 201 e Created user data', () => {
    const payload = {
      name: 'API User Válido',
      email: 'api.user.valido@empresa.com.br',
      telephone: '11988887777',
      birth_date: '1990-01-01',
      birth_city: 'São Paulo',
      companies: [4],
    };

    cy.request({
      method: 'POST',
      url: `${apiUrl}/api/user/create`,
      body: payload,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        response.status,
        'criação de usuário deve retornar 201'
      ).to.eq(201);
      expect(response.body, 'corpo deve conter dados do usuário criado').to.be.an('object');
    });
  });

  it('POST /api/user/create com payload inválido deve retornar 400 ou 500', () => {
    const invalidPayload = {
      // faltando campos obrigatórios como name e companies
      email: 'sem.campos.obrigatorios@empresa.com.br',
    };

    cy.request({
      method: 'POST',
      url: `${apiUrl}/api/user/create`,
      body: invalidPayload,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        [400, 500],
        'payload inválido deve retornar 400 ou 500 conforme doc'
      ).to.include(response.status);
    });
  });

  it('PATCH /api/user/{id}/update com payload válido deve retornar 200 e Updated user data', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/user`,
    }).then((listResponse) => {
      const users = listResponse.body;
      expect(users.length, 'deve existir ao menos um usuário para update').to.be.greaterThan(0);
      const existingId = users[0].id_user || users[0].id || users[0].idUser;

      const updatePayload = {
        name: 'API User Atualizado',
        email: 'api.user.atualizado@empresa.com.br',
        companies: [4],
      };

      cy.request({
        method: 'PATCH',
        url: `${apiUrl}/api/user/${existingId}/update`,
        body: updatePayload,
        failOnStatusCode: false,
      }).then((response) => {
        expect(
          response.status,
          'update válido deve retornar 200'
        ).to.eq(200);
        expect(response.body, 'corpo deve conter dados do usuário atualizado').to.be.an('object');
      });
    });
  });

  it('PATCH /api/user/{id}/update com payload inválido deve retornar 400 ou 500', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/user`,
    }).then((listResponse) => {
      const users = listResponse.body;
      expect(users.length, 'deve existir ao menos um usuário para update inválido').to.be.greaterThan(0);
      const existingId = users[0].id_user || users[0].id || users[0].idUser; //ajuste para id_user, id ou idUser conforme estrutura da resposta

      const invalidPayload = {};

      cy.request({
        method: 'PATCH',
        url: `${apiUrl}/api/user/${existingId}/update`,
        body: invalidPayload,
        failOnStatusCode: false,
      }).then((response) => {
        expect(
          [400],
          'payload inválido deve retornar 400 conforme doc'
        ).to.include(response.status);
      });
    });
  });

  it('DELETE /api/user/{id}/delete com id válido deve retornar 200 e Deletion confirmation', () => {
    // cria usuário via API para garantir id válido para exclusão
    const payload = {
      name: 'API User Para Deletar',
      email: `api.user.delete.${Date.now()}@empresa.com.br`,
      telephone: '11977776666',
      birth_date: '1991-02-02',
      birth_city: 'São Paulo',
      companies: [4],
    };

    cy.request({
      method: 'POST',
      url: `${apiUrl}/api/user/create`,
      body: payload,
      failOnStatusCode: false,
    }).then((createResponse) => {
      const createdUser = createResponse.body;
      const idToDelete =
        createdUser.id_user || createdUser.id || createdUser.idUser;

      cy.request({
        method: 'DELETE',
        url: `${apiUrl}/api/user/${idToDelete}/delete`,
        failOnStatusCode: false,
      }).then((deleteResponse) => {
        expect(
          deleteResponse.status,
          'delete válido deve retornar 200'
        ).to.eq(200);
      });
    });
  });

  it('DELETE /api/user/{id}/delete com id em formato inválido deve retornar 400 ou 500', () => {
    cy.request({
      method: 'DELETE',
      url: `${apiUrl}/api/user/invalid-id/delete`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        [400, 500],
        'id em formato inválido (string) deve retornar 400 ou 500'
      ).to.include(response.status);
    });
  });

  it('DELETE /api/user/{id}/delete com id inexistente deve retornar 404', () => {
    cy.request({
      method: 'DELETE',
      url: `${apiUrl}/api/user/99999/delete`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        response.status,
        'id numérico inexistente deve retornar 404 Not Found'
      ).to.eq(404);
    });
  });
});

