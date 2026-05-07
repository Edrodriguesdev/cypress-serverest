describe('Teste de Login', () => {

  const email = `teste1778195200723@serverest.dev`

  it('Login com sucesso', () => {

    cy.login(email, 'Teste123@')

    cy.url().should('include', '/home')

  })

  it('Login com credenciais inválidas', () => {

    cy.login(email, 'SenhaInvalida123@')

    cy.contains('Email e/ou senha inválidos')
      .should('be.visible')

  })

  it('Login com dados vazios', () => {

    cy.login()

    cy.contains('Email é obrigatório')
      .should('be.visible')

    cy.contains('Password é obrigatório')
      .should('be.visible')

  })

  it('Link para página de cadastro funcionando', () => {

    cy.visit('https://front.serverest.dev/login')

    cy.get('[data-testid="cadastrar"]').click()

    cy.url().should('include', '/cadastrarusuarios')

  })

})