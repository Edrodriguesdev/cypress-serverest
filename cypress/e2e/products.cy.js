describe('Teste de Produtos', () => {

  beforeEach(function () {

    cy.fixture('user').then((user) => {
      this.user = user
    })

  })

  it('Usuário adiciona produto ao carrinho', function () {

    cy.login(
      this.user.email,
      this.user.senha
    )

    cy.url().should('include', '/home')

    cy.get('[data-testid="adicionarNaLista"]')
      .first()
      .click()

    cy.url()
      .should('include', '/minhaListaDeProdutos')

  })

  it('Usuário incrementa quantidade do produto', function () {

    cy.login(
      this.user.email,
      this.user.senha
    )

    cy.get('[data-testid="adicionarNaLista"]')
      .first()
      .click()

    cy.url()
      .should('include', '/minhaListaDeProdutos')

    // aumenta quantidade
    cy.get('[data-testid="product-increase-quantity"]')
      .click()

    // valida quantidade 2
    cy.get('[data-testid="shopping-cart-product-quantity"]')
      .should('contain', '2')

      // diminui quantidade
    cy.get('[data-testid="product-decrease-quantity"]')
      .click()

       // valida quantidade 
    cy.get('[data-testid="shopping-cart-product-quantity"]')
      .should('contain', '')
  })

   it.only('Usuário limpa o carrinho', function () {

    cy.login(
      this.user.email,
      this.user.senha
    )

    cy.get('[data-testid="adicionarNaLista"]')
      .first()
      .click()

    cy.url()
      .should('include', '/minhaListaDeProdutos')

    cy.get('[data-testid="limparLista"]')
      .click()

    cy.contains('Seu carrinho está vazio').should('be.visible')
  })

})