describe('Teste de Registro', () => {
  it('Registro dados válidos com sucesso', () => {
    const email = `teste${Date.now()}@serverest.dev` 
    // gerou um email único para o teste, mas como o teste de registro já foi executado uma vez, o email já existe no sistema, 
    // então para evitar isso, eu defini um email fixo para o teste de registro com sucesso.
    // const email = `teste1778195200723@serverest.dev`
    cy.visit('https://front.serverest.dev/cadastrarusuarios')
    cy.get('[data-testid="nome"]').type('Usuário teste')
    cy.get('[data-testid="email"]').type(email)
    cy.get('[data-testid="password"]').type('Teste123@')
    cy.get('[data-testid="cadastrar"]').click()
    cy.contains('Cadastro realizado com sucesso').should('be.visible')
    cy.url().should('include', '/home')
  })
  it.only('Registro dados válidos com modo administrador', () => {
    const email = `teste${Date.now()}@serverest.dev` 
    // gerou um email único para o teste, mas como o teste de registro já foi executado uma vez, o email já existe no sistema, 
    // então para evitar isso, eu defini um email fixo para o teste de registro com sucesso.
    // const email = `teste1778195200723@serverest.dev`
    cy.visit('https://front.serverest.dev/cadastrarusuarios')
    cy.get('[data-testid="nome"]').type('Usuário teste')
    cy.get('[data-testid="email"]').type(email)
    cy.get('[data-testid="password"]').type('Teste123@')
    cy.get('[data-testid="checkbox"]').check()
    cy.get('[data-testid="cadastrar"]').click()
    cy.contains('Cadastro realizado com sucesso').should('be.visible')
    cy.url().should('include', '/home')
  })
  it('Registro já utilizados', () => {
    // e=mail já registrado, para isso, eu utilizei o mesmo email do teste de registro com sucesso, 
    // para garantir que o email já existe no sistema.
    const email = `teste1778195200723@serverest.dev`
    cy.visit('https://front.serverest.dev/cadastrarusuarios')
    cy.get('[data-testid="nome"]').type('Usuário teste')
    cy.get('[data-testid="email"]').type(email)
    cy.get('[data-testid="password"]').type('Teste123@')
    cy.get('[data-testid="cadastrar"]').click()
    cy.contains('Este email já está sendo usado').should('be.visible')
  })
   it('Registro com nome e senha vazios', () => {
    cy.visit('https://front.serverest.dev/cadastrarusuarios')
    cy.get('[data-testid="nome"]').type('Usuário teste')
    // cy.get('[data-testid="email"]').type('') vazio
    // cy.get('[data-testid="password"]').type('') vazio
    cy.get('[data-testid="cadastrar"]').click()
    cy.contains('Email é obrigatório').should('be.visible')
    cy.contains('Password é obrigatório').should('be.visible')
  })
   it('Registro com nome e senha vazios', () => {
    cy.visit('https://front.serverest.dev/cadastrarusuarios')
    cy.get('[data-testid="nome"]').type('Usuário teste')
    // cy.get('[data-testid="email"]').type('') vazio
    // cy.get('[data-testid="password"]').type('') vazio
    cy.get('[data-testid="cadastrar"]').click()
    cy.contains('Email é obrigatório').should('be.visible')
    cy.contains('Password é obrigatório').should('be.visible')
  })
  it('Link para página de entrar funcionando', () => {
    cy.visit('https://front.serverest.dev/cadastrarusuarios')
    cy.get('[data-testid="entrar"]').click()
    cy.url().should('include', '/login')
   
  })
})