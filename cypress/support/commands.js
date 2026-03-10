
const modalSelector = '.react-modal-content';

/**
 * Abre a modal de cadastro clicando no botão "Novo Usuário".
 */
Cypress.Commands.add('openNewUserModal', () => {
  cy.get('[data-testid="new-user-button"]').click();
  cy.get(modalSelector).should('be.visible');
});

/**
 * Fecha a modal clicando no botão X.
 */
Cypress.Commands.add('closeNewUserModal', () => {
  cy.get(modalSelector).find('.react-modal-close').click();
  cy.get(modalSelector).should('not.exist');
});

/**
 * Preenche os campos do formulário.
 * name, email, telephone, birthDate, birthCity
 */
Cypress.Commands.add('fillUserForm', (fields = {}) => {
  cy.get(modalSelector).within(() => {
    if (fields.name != null) {
      cy.get('[data-testid="input-name"]').clear().type(fields.name);
    }
    if (fields.email != null) {
      cy.get('[data-testid="input-email"]').clear().type(fields.email);
    }
    if (fields.telephone != null) {
      cy.get('[data-testid="input-telephone"]').clear().type(fields.telephone);
    }
    if (fields.birthCity != null) {
      cy.get('[data-testid="input-birth-city"]').clear().type(fields.birthCity);
    }
    if (fields.birthDate != null) {
      cy.get('[data-testid="input-birth-date"]').clear().type(fields.birthDate);
    }
  });
});

/**
 * Seleciona empresa(s) no multiselect. Fecha o dropdown depoiss selecionar.
 * Nome(s): "Empresa 1", "Empresa 2", "Empresa 3"
 */
Cypress.Commands.add('selectCompanies', (companies = ['Empresa 1']) => {
  const list = Array.isArray(companies) ? companies : [companies];
  list.forEach(name => {
    cy.get(modalSelector)
      .find('[data-testid="companies-multiselect"]')
      .click({ force: true });
    cy.contains(name).click({ force: true });
    cy.get(modalSelector).find('h2').first().click({ force: true });
  });
});

/**
 * Clica no botão Salvar.
 */
Cypress.Commands.add('clickSave', () => {
  cy.get(modalSelector).within(() => {
    cy.get('[data-testid="button-save-user"]').click({ force: true });
  });
});

/**
 * Clica em OK no SweetAlert (Atenção, Sucesso, etc.)
 */
Cypress.Commands.add('clickAlertOk', () => {
  cy.get('.swal2-confirm').click();
});
