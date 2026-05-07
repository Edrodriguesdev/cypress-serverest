describe('Teste de Registro', () => {

  it('Registro de dados válidos com sucesso', () => {

    // gera email único para evitar conflito
    const email = `teste${Date.now()}@serverest.dev`

    cy.registrarUsuario(
      'Usuário teste',
      email,
      'Teste123@'
    )

    cy.contains('Cadastro realizado com sucesso')
      .should('be.visible')

    cy.url().should('include', '/home')

  })

  it('Registro de dados válidos com modo administrador', () => {

    // gera email único para cadastro admin
    const email = `admin${Date.now()}@serverest.dev`

    cy.registrarUsuario(
      'Administrador',
      email,
      'Teste123@',
      true
    )

    cy.contains('Cadastro realizado com sucesso')
      .should('be.visible')

    cy.url().should('include', '/home')

  })

  it('Registro com email já utilizado', () => {

    // utiliza email já cadastrado no sistema
    cy.registrarUsuario(
      'Usuário teste',
      'teste1778195200723@serverest.dev',
      'Teste123@'
    )

    cy.contains('Este email já está sendo usado')
      .should('be.visible')

  })

  it('Registro com email e senha vazios', () => {

    // envia formulário sem email e senha
    cy.registrarUsuario(
      'Usuário teste'
    )

    cy.contains('Email é obrigatório')
      .should('be.visible')

    cy.contains('Password é obrigatório')
      .should('be.visible')

  })

  it('Registro com todos os campos vazios', () => {

    // envia formulário totalmente vazio
    cy.registrarUsuario()

    cy.contains('Nome é obrigatório')
      .should('be.visible')

    cy.contains('Email é obrigatório')
      .should('be.visible')

    cy.contains('Password é obrigatório')
      .should('be.visible')

  })

  it('Link para página de entrar funcionando', () => {

    cy.visit('https://front.serverest.dev/cadastrarusuarios')

    cy.get('[data-testid="entrar"]').click()

    cy.url().should('include', '/login')

  })

})