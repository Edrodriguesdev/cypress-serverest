describe('Teste de Login', () => {

  beforeEach(function () {

    cy.fixture('user').then((user) => {
      this.user = user
    })

  })

  it('Login com sucesso', function () {

    cy.login(
      this.user.email,
      this.user.senha
    )

    cy.url().should('include', '/home')

  })

  it('Logout com sucesso', function () {

    cy.login(
      this.user.email,
      this.user.senha
    )

    cy.get('[data-testid="logout"]')
      .click()

    cy.url().should('include', '/login')

  })


  it('Login com credenciais inválidas', function () {

    cy.login(this.user.email, 'SenhaInvalida123@')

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