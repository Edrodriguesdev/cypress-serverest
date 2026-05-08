describe('Menu Administrativo', () => {

  beforeEach(function () {

    cy.fixture('admin').then((admin) => {
      this.admin = admin
    })

  })

  it.onlye('Administrador acessa menu de cadastro de usuários', function () {

    cy.login(
      this.admin.email,
      this.admin.senha
    )

    cy.get('[data-testid="cadastrar-usuarios"]')
      .click()

    cy.url()
      .should('include', '/admin/cadastrarusuarios')

  })

  it('Administrador acessa menu de listagem de usuários', function () {

    cy.login(
      this.admin.email,
      this.admin.senha
    )

    cy.get('[data-testid="listar-usuarios"]')
      .click()

    cy.url()
      .should('include', '/admin/listarusuarios')

  })

  it('Administrador acessa menu de cadastro de produtos', function () {

    cy.login(
      this.admin.email,
      this.admin.senha
    )

    cy.get('[data-testid="cadastrar-produtos"]')
      .click()

    cy.url()
      .should('include', '/admin/cadastrarprodutos')

  })

  it('Administrador acessa menu de listagem de produtos', function () {

    cy.login(
      this.admin.email,
      this.admin.senha
    )

    cy.get('[data-testid="listar-produtos"]')
      .click()

    cy.url()
      .should('include', '/admin/listarprodutos')

  })

})