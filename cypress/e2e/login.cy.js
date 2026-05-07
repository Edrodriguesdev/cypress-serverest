describe('Teste de Login', () => {
  it('Login com sucesso', () => {
     const email = `teste1778195200723@serverest.dev`
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type(email)
    cy.get('[data-testid="senha"]').type('Teste123@')
    cy.get('[data-testid="entrar"]').click()
    cy.url().should('include', '/home')
  })
  it('Login com credenciais inválidas', () => {
     const email = `teste1778195200723@serverest.dev`
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type(email)
    cy.get('[data-testid="senha"]').type('SenhaInvalida123@')
    cy.get('[data-testid="entrar"]').click()
    cy.contains('Email e/ou senha inválidos').should('be.visible')
  })
  it('Login com dados vazios', () => {
     const email = `teste1778195200723@serverest.dev`
    cy.visit('https://front.serverest.dev/login')
    // cy.get('[data-testid="email"]').type(email) dados vazios
    // cy.get('[data-testid="senha"]').type('SenhaInvalida123@') dados vazios
    cy.get('[data-testid="entrar"]').click()
    cy.contains('Email é obrigatório').should('be.visible')
    cy.contains('Password é obrigatório').should('be.visible')
  })
  it('Link para página de cadastrar funcionando', () => {
    const email = `teste1778195200723@serverest.dev`
    cy.visit('https://front.serverest.dev/login')
    // cy.get('[data-testid="email"]').type(email) dados vazios
    // cy.get('[data-testid="senha"]').type('SenhaInvalida123@') dados vazios
    cy.get('[data-testid="cadastrar"]').click()
    cy.url().should('include', '/cadastrarusuarios')
  })
})