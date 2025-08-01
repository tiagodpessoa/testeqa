// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add("criarLista", (nomeLista) => {
  cy.contains("Adicionar outra lista").click();
  cy.get(".sc-gsnTZi").type(`${nomeLista}{enter}`);
  cy.contains(nomeLista).should("exist");
});

Cypress.Commands.add("criarTarefa", (nomeTarefa) => {
  cy.criarLista("Backlog");

  cy.get("#BacklogCreateTask").click();

  cy.get(".sc-gsnTZi").type(`${nomeTarefa}{enter}`);

  cy.contains(nomeTarefa).should("exist");
});

Cypress.Commands.add("adicionarTagComCor", (nomeTarefa, nomeTag, corTag) => {
  cy.contains(nomeTarefa).click();

  cy.get(`#${corTag}Color`).click();

  cy.get("section > .custom-input > p").click();

  cy.get(".sc-gsnTZi").type(`${nomeTag}{enter}`);

  cy.get(".sc-gKXOVf").should("contain", nomeTag);
});
