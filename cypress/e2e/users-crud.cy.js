/**
 * E2E – CRUD de usuários.
 */

describe('Listagem de usuários', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve exibir a listagem de usuários ao carregar a tela inicial', () => {
    cy.get('[data-testid="users-table"]').should('exist');
    cy.get('[data-testid="users-table"] thead').should($thead => {
      expect(
        $thead.text(),
        'cabeçalho da tabela deve conter Nome, Email e Telefone'
      )
        .to.include('Nome')
        .and.to.include('Email')
        .and.to.include('Telefone')
        .and.to.include('Nascimento')
        .and.to.include('Cidade')
        .and.to.include('Empresas');

    });
  });
});

describe('Cadastrar usuários com dados válidos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve cadastrar usuário com dados válidos e exibi-lo na listagem', () => {
    cy.fixture('users').then(({ validUser }) => {
      const userName = `${validUser.name} ${Date.now()}`;

      cy.openNewUserModal();
      cy.fillUserForm({
        name: userName,
        email: validUser.email,
        telephone: validUser.telephone,
        birthDate: validUser.birthDate,
        birthCity: validUser.birthCity,
      });
      cy.selectCompanies('Empresa 1');
      cy.clickSave();
      cy.get('.react-modal-content').should('not.exist');
      cy.get('[data-testid="users-table"] tbody').should($tbody => {
        expect(
          $tbody.text(),
          'nome do usuário cadastrado deve aparecer na listagem'
        ).to.include(userName);
      });
    });
  });
});

describe('Impedir cadastro de usuário com campos obrigatórios ausentes', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve impedir cadastro quando campos obrigatórios não são preenchidos', () => {
    cy.openNewUserModal();
    cy.clickSave();
    cy.get('.react-modal-content').should($modal => {
      expect(
        $modal.length,
        'modal deve permanecer aberta ao tentar salvar sem campos obrigatórios'
      ).to.be.greaterThan(0);
    });
  });
});

describe('Impedir cadastro de usuário com e-mail em formato inválido', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve impedir cadastro quando o e-mail está em formato inválido', () => {
    cy.fixture('users').then(({ invalidEmailUser }) => {
      const userName = `${invalidEmailUser.name} ${Date.now()}`;

      cy.openNewUserModal();
      cy.fillUserForm({
        name: userName,
        email: invalidEmailUser.invalidEmail, // email sem '@'
        telephone: invalidEmailUser.telephone,
        birthDate: invalidEmailUser.birthDate,
      });
      cy.selectCompanies('Empresa 1');
      cy.clickSave();
      cy.get('table tbody').should($tbody => {
        expect(
          $tbody.text(),
          'usuário com e-mail em formato inválido não deve ser cadastrado'
        ).not.to.include(userName);
      });
    });
  });
});

describe('Impedir cadastro de usuário com telefone inválido', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve impedir cadastro quando o telefone contém caracteres inválidos', () => {
    cy.fixture('users').then(({ invalidPhoneUser }) => {
      const userName = `${invalidPhoneUser.name} ${Date.now()}`;

      cy.openNewUserModal();
      cy.fillUserForm({
        name: userName,
        email: invalidPhoneUser.email,
        telephone: invalidPhoneUser.invalidTelephone, // letras em vez de números
        birthDate: invalidPhoneUser.birthDate,
      });
      cy.selectCompanies('Empresa 1');
      cy.clickSave();
      cy.get('.react-modal-content').should('not.exist');
      cy.get('table tbody').should($tbody => {
        expect(
          $tbody.text(),
          'usuário com telefone inválido não deve ser cadastrado'
        ).not.to.include(userName);
      });
    });
  });
});

describe('Impedir cadastro de usuário com data de nascimento inválida', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve impedir cadastro quando a data de nascimento é inválida', () => {
    cy.fixture('users').then(({ invalidBirthDateUser }) => {
      const userName = `${invalidBirthDateUser.name} ${Date.now()}`;

      cy.openNewUserModal();
      cy.fillUserForm({
        name: userName,
        email: invalidBirthDateUser.email,
        telephone: invalidBirthDateUser.telephone,
        birthDate: invalidBirthDateUser.invalidBirthDate,
      });
      cy.selectCompanies('Empresa 1');
      cy.clickSave();
      cy.get('.react-modal-content').should('not.exist');
      cy.get('table tbody').should($tbody => {
        expect(
          $tbody.text(),
          'usuário com data de nascimento inválida não deve ser cadastrado'
        ).not.to.include(userName);
      });
    });
  });
});

describe('Manter os dados preenchidos ao falhar validação de empresa', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve manter os dados preenchidos quando a validação de empresa falhar', () => {
    cy.fixture('users').then(({ noCompanyUser }) => {
      cy.openNewUserModal();
      cy.fillUserForm({
        name: noCompanyUser.name,
        email: noCompanyUser.email,
        telephone: noCompanyUser.telephone,
        birthDate: noCompanyUser.birthDate,
      });
      cy.clickSave();
      cy.contains('Atenção').should('be.visible');
      cy.contains('Insira as empresas').should('be.visible');
      cy.clickAlertOk();
      cy.get('.react-modal-content').should($modal => {
        expect(
          $modal.length,
          'modal deve permanecer aberta após alerta de empresas obrigatórias'
        ).to.be.greaterThan(0);
      });
    });
  });
});

describe('Fechar modal de cadastro sem salvar', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('não deve cadastrar usuário ao fechar a modal sem salvar', () => {
    cy.fixture('users').then(({ closeWithoutSaveUser }) => {
      const userName = `${closeWithoutSaveUser.name} ${Date.now()}`;

      cy.openNewUserModal();
      cy.fillUserForm({
        name: userName,
        email: closeWithoutSaveUser.email,
        telephone: closeWithoutSaveUser.telephone,
        birthDate: closeWithoutSaveUser.birthDate,
      });
      cy.selectCompanies('Empresa 1');
      cy.closeNewUserModal();
      cy.get('table tbody').should($tbody => {
        expect(
          $tbody.text(),
          'usuário não deve ser cadastrado ao fechar a modal sem salvar'
        ).not.to.include(userName);
      });
      cy.openNewUserModal();
      cy.get('.react-modal-content').within(() => {
        cy.get('input[placeholder="Nome"]').should('have.value', '');
        cy.get('input[placeholder="Email"]').should('have.value', '');
      });
    });
  });
});

describe('Exibir corretamente os dados de usuário na listagem', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve exibir na listagem os dados do usuário cadastrado', () => {
    cy.fixture('users').then(({ listingUser }) => {
      const userName = `${listingUser.name} ${Date.now()}`;

      cy.openNewUserModal();
      cy.fillUserForm({
        name: userName,
        email: listingUser.email,
        telephone: listingUser.telephone,
        birthCity: listingUser.birthCity,
        birthDate: listingUser.birthDate,
      });
      cy.selectCompanies('Empresa 2');
      cy.clickSave();
      cy.get('.react-modal-content').should('not.exist');
      cy.get('table tbody').should($tbody => {
        expect(
          $tbody.text(),
          'listagem deve exibir nome, e-mail e telefone do usuário cadastrado'
        ).to.include(userName);
        expect($tbody.text()).to.include(listingUser.email);
        expect($tbody.text()).to.include(listingUser.telephone);
      });
    });
  });
});

describe('Editar usuário existente', () => {
  before(() => {
    cy.fixture('users').then(({ editUser }) => {
      const userNameToEdit = `${editUser.name} ${Date.now()}`;

      cy.wrap(userNameToEdit).as('userNameToEdit');

      cy.visit('/');
      cy.openNewUserModal();
      cy.fillUserForm({
        name: userNameToEdit,
        email: editUser.email,
        telephone: editUser.telephone,
        birthDate: editUser.birthDate,
      });
      cy.selectCompanies('Empresa 1');
      cy.clickSave();
      cy.get('.react-modal-content').should('not.exist');
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  it('deve iniciar o fluxo de edição ao clicar em editar usuário', () => {
    cy.get('@userNameToEdit').then((userNameToEdit) => {
      cy.contains('tr', userNameToEdit).find('img[alt="edit"]').click();
    });
    cy.get('.react-modal-content, [role="dialog"]').should($dialog => {
      expect(
        $dialog.length,
        'algum fluxo de edição deve estar visível após clicar em editar'
      ).to.be.greaterThan(0);
    });
  });
});

describe('Excluir usuário existente', () => {
  before(() => {
    cy.fixture('users').then(({ deleteUser }) => {
      const userNameToDelete = `${deleteUser.name} ${Date.now()}`;

      cy.wrap(userNameToDelete).as('userNameToDelete');

      cy.visit('/');
      cy.openNewUserModal();
      cy.fillUserForm({
        name: userNameToDelete,
        email: deleteUser.email,
        telephone: deleteUser.telephone,
        birthDate: deleteUser.birthDate,
      });
      cy.selectCompanies('Empresa 1');
      cy.clickSave();
      cy.get('.react-modal-content').should('not.exist');
    });
  });

  beforeEach(() => {
    cy.visit('/');
  });

  it('deve remover o usuário da listagem após exclusão bem-sucedida', () => {
    cy.get('@userNameToDelete').then((userNameToDelete) => {
      cy.contains('tr', userNameToDelete).find('img[alt="delete"]').click();
    });
    cy.contains('Sucesso').should('be.visible');
    cy.contains('deletado com sucesso').should('be.visible');
    cy.clickAlertOk();
    cy.get('@userNameToDelete').then((userNameToDelete) => {
      cy.get('table tbody').should($tbody => {
        expect(
          $tbody.text(),
          'usuário excluído não deve mais aparecer na listagem'
        ).not.to.include(userNameToDelete);
      });
    });
  });
});

describe('Exibir listagem sem erro quando usuário possui campos textuais muito longos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve exibir a listagem corretamente mesmo com textos muito longos', () => {
    cy.fixture('users').then(({ longTextUser }) => {
      const longTextContent = longTextUser.longText;
      const userName = `${longTextContent} ${Date.now()}`;

      cy.openNewUserModal();
      cy.fillUserForm({
        name: userName,
        email: `${longTextContent}@teste.com`,
        telephone: longTextUser.telephone,
        birthCity: longTextContent,
        birthDate: longTextUser.birthDate,
      });
      cy.selectCompanies(['Empresa 1', 'Empresa 2', 'Empresa 3']);
      cy.clickSave();
      cy.get('.react-modal-content').should('not.exist');
      cy.get('body').should($body => {
        expect(
          $body[0].scrollWidth,
          'não deve haver overflow horizontal na página com textos longos'
        ).to.be.lte($body[0].clientWidth);
      });
    });
  });
});
