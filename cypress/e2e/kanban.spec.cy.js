describe("Kanban App", () => {
  beforeEach(() => {
    cy.visit("https://kanban-dusky-five.vercel.app/");
  });

  it("Deve criar uma nova lista", () => {
    cy.criarLista("Lista Cypress");
  });

  it("Deve adicionar uma nova tarefa na lista criada", () => {
    cy.criarTarefa("Tarefa teste Cypress");
  });

  it("Deve adicionar uma tag com cor roxa na tarefa", () => {
    cy.criarLista("Backlog");
    cy.criarTarefa("Tarefa teste Cypress");
    cy.adicionarTagComCor("Tarefa teste Cypress", "Tag Roxa", "1");
  });
});
