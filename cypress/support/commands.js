// Comandos Login

Cypress.Commands.add('login', (email, senha) => {

  cy.visit('https://front.serverest.dev/login')

  if (email) {
    cy.get('[data-testid="email"]').type(email)
  }

  if (senha) {
    cy.get('[data-testid="senha"]').type(senha)
  }

  cy.get('[data-testid="entrar"]').click()

})
// Comandos Registro
Cypress.Commands.add(
  'registrarUsuario',
  (nome, email, senha, administrador = false) => {

    cy.visit('https://front.serverest.dev/cadastrarusuarios')

    if (nome) {
      cy.get('[data-testid="nome"]').type(nome)
    }

    if (email) {
      cy.get('[data-testid="email"]').type(email)
    }

    if (senha) {
      cy.get('[data-testid="password"]').type(senha)
    }

    if (administrador) {
      cy.get('[data-testid="checkbox"]').check()
    }

    cy.get('[data-testid="cadastrar"]').click()

})