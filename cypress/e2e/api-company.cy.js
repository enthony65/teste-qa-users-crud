/**
 * Testes de API – rotas de empresa.
 */

const apiUrl = Cypress.env('apiUrl');

describe('API Company Routes', () => {
  it('GET /api/company deve retornar 200 e lista de empresas', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/company`,
    }).then((response) => {
      expect(response.status, 'status deve ser 200').to.eq(200);
      expect(response.body, 'corpo deve ser uma lista de empresas').to.be.an('array');
    });
  });

  it('GET /api/company/{id} com id válido deve retornar 200 e Company data', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/company`,
    }).then((listResponse) => {
      const companies = listResponse.body;
      expect(companies.length, 'deve existir ao menos uma empresa para o teste').to.be.greaterThan(0);
      const existingId = companies[0].id_company || companies[0].id || companies[0].idCompany;

      cy.request({
        method: 'GET',
        url: `${apiUrl}/api/company/${existingId}`,
      }).then((response) => {
        expect(response.status, 'status deve ser 200 para id de empresa válido').to.eq(200);
        expect(response.body, 'corpo deve conter dados da empresa').to.be.an('object');
      });
    });
  });

  it('GET /api/company/{id} com id em formato inválido deve retornar 400 ou 500', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/company/invalid-id`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        [400, 500],
        'id em formato inválido (string) deve retornar 400 ou 500'
      ).to.include(response.status);
    });
  });

  it('GET /api/company/{id} com id inexistente deve retornar 404', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/company/99999`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        response.status,
        'id numérico inexistente deve retornar 404 Not Found'
      ).to.eq(404);
    });
  });

  it('POST /api/company/create com payload válido deve retornar 201 e Created company data', () => {
    const payload = {
      name: 'API Company Válida',
      cnpj: '12345678000199',
      adress: {
        cep: '01310000',
        country: 'Brasil',
        state: 'SP',
        city: 'São Paulo',
        street: 'Avenida Paulista',
        number: '1000',
        district: 'Bela Vista',
      },
    };

    cy.request({
      method: 'POST',
      url: `${apiUrl}/api/company/create`,
      body: payload,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        response.status,
        'criação de empresa deve retornar 201'
      ).to.eq(201);
      expect(response.body, 'corpo deve conter dados da empresa criada').to.be.an('object');
    });
  });

  it('POST /api/company/create com payload inválido deve retornar 400 ou 500', () => {
    const invalidPayload = {
      // faltndo campos obrigatórios como name, cnpj ou address
      name: '',
    };

    cy.request({
      method: 'POST',
      url: `${apiUrl}/api/company/create`,
      body: invalidPayload,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        [400, 500],
        'payload inválido deve retornar 400 ou 500 conforme doc'
      ).to.include(response.status);
    });
  });

  it('PATCH /api/company/{id}/update com payload válido deve retornar 200 e Updated company data', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/company`,
    }).then((listResponse) => {
      const companies = listResponse.body;
      expect(companies.length, 'deve existir ao menos uma empresa para update').to.be.greaterThan(0);
      const existingId = companies[0].id_company || companies[0].id || companies[0].idCompany;

      const updatePayload = {
        name: 'API Company Atualizada',
        cnpj: '98765432000188',
      };

      cy.request({
        method: 'PATCH',
        url: `${apiUrl}/api/company/${existingId}/update`,
        body: updatePayload,
        failOnStatusCode: false,
      }).then((response) => {
        expect(
          response.status,
          'update de empresa com payload válido deve retornar 200'
        ).to.eq(200);
        expect(response.body, 'corpo deve conter dados da empresa atualizada').to.be.an('object');
      });
    });
  });

  it('PATCH /api/company/{id}/update com payload inválido deve retornar 400 ou 500', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/api/company`,
    }).then((listResponse) => {
      const companies = listResponse.body;
      expect(companies.length, 'deve existir ao menos uma empresa para update inválido').to.be.greaterThan(0);
      const existingId = companies[0].id_company || companies[0].id || companies[0].idCompany;

      const invalidPayload = {};

      cy.request({
        method: 'PATCH',
        url: `${apiUrl}/api/company/${existingId}/update`,
        body: invalidPayload,
        failOnStatusCode: false,
      }).then((response) => {
        expect(
          [400, 500],
          'payload inválido deve retornar 400 ou 500 conforme doc'
        ).to.include(response.status);
      });
    });
  });

  it('DELETE /api/company/{id}/delete com id válido deve retornar 200 e Deletion confirmation', () => {
    const payload = {
      name: 'API Company Para Deletar',
      cnpj: `0000000000000${Date.now()}`.slice(-14),
      adress: {
        cep: '01310000',
        country: 'Brasil',
        state: 'SP',
        city: 'São Paulo',
        street: 'Rua de Deleção',
        number: '1',
        district: 'Centro',
      },
    };

    cy.request({
      method: 'POST',
      url: `${apiUrl}/api/company/create`,
      body: payload,
      failOnStatusCode: false,
    }).then((createResponse) => {
      const createdCompany = createResponse.body;
      const idToDelete =
        createdCompany.id_company || createdCompany.id || createdCompany.idCompany;

      cy.request({
        method: 'DELETE',
        url: `${apiUrl}/api/company/${idToDelete}/delete`,
        failOnStatusCode: false,
      }).then((deleteResponse) => {
        expect(
          deleteResponse.status,
          'delete de empresa com id válido deve retornar 200'
        ).to.eq(200);
      });
    });
  });

  it('DELETE /api/company/{id}/delete com id em formato inválido deve retornar 400 ou 500', () => {
    cy.request({
      method: 'DELETE',
      url: `${apiUrl}/api/company/invalid-id/delete`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        [400, 500],
        'id em formato inválido (string) deve retornar 400 ou 500'
      ).to.include(response.status);
    });
  });

  it('DELETE /api/company/{id}/delete com id inexistente deve retornar 404', () => {
    cy.request({
      method: 'DELETE',
      url: `${apiUrl}/api/company/99999/delete`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(
        response.status,
        'id numérico inexistente deve retornar 404 Not Found'
      ).to.eq(404);
    });
  });
});

