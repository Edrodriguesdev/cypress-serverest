describe('Teste de Administrador', () => {

  beforeEach(function () {

    cy.fixture('admin').then((admin) => {
      this.admin = admin
    })

  })

  it('Administrador cadastra usuário comum', function () {

    // gera email único
    const email = `usuario${Date.now()}@serverest.dev`

    // login admin
    cy.login(
      this.admin.email,
      this.admin.senha
    )

    cy.url().should('include', '/home')

    // acessa cadastro de usuários
    cy.get('[data-testid="cadastrarUsuarios"]')
      .click()

    cy.url()
      .should('include', '/admin/cadastrarusuarios')

    // preenche formulário
    cy.get('[data-testid="nome"]')
      .type('Usuário Comum')

    cy.get('[data-testid="email"]')
      .type(email)

    cy.get('[data-testid="password"]')
      .type('Teste123@')

    // cadastra usuário comum
    cy.get('[data-testid="cadastrarUsuario"]')
      .click()


  })

  it('Administrador cadastra usuário administrador', function () {

    // gera email único
    const email = `admin${Date.now()}@serverest.dev`

    // login admin
    cy.login(
      this.admin.email,
      this.admin.senha
    )

    cy.url().should('include', '/home')

    // acessa cadastro de usuários
    cy.get('[data-testid="cadastrarUsuarios"]')
      .click()

    cy.url()
      .should('include', '/admin/cadastrarusuarios')

    // preenche formulário
    cy.get('[data-testid="nome"]')
      .type('Administrador Teste')

    cy.get('[data-testid="email"]')
      .type(email)

    cy.get('[data-testid="password"]')
      .type('Teste123@')

    // marca usuário como administrador
    cy.get('[data-testid="checkbox"]')
      .check()

    // envia cadastro
    cy.get('[data-testid="cadastrarUsuario"]')
      .click()

  })

  it('Administrador acessa listagem de usuários', function () {

  // realiza login admin
  cy.login(
    this.admin.email,
    this.admin.senha
  )

  cy.url().should('include', '/home')

  // acessa listagem de usuários
  cy.get('[data-testid="listarUsuarios"]')
    .click()

  // valida redirecionamento
  cy.url()
    .should('include', '/admin/listarusuarios')

})

// adicionar produtos

it('Administrador cadastra produto', function () {

  // gera nome único para evitar conflito
  const produto = `Produto ${Date.now()}`

  // login admin
  cy.login(
    this.admin.email,
    this.admin.senha
  )

  cy.url().should('include', '/home')

  // acessa cadastro de produtos
  cy.get('[data-testid="cadastrarProdutos"]')
    .click()

  // valida página
  cy.url()
    .should('include', '/admin/cadastrarprodutos')

  // preenche formulário
  cy.get('[data-testid="nome"]')
    .type(produto)

  cy.get('[data-testid="preco"]')
    .type('100')

  cy.get('[data-testid="descricao"]')
    .type('Produto teste Cypress')

  cy.get('[data-testid="quantity"]')
    .type('10')

  // upload imagem
  cy.get('[data-testid="imagem"]')
    .selectFile('cypress/fixtures/produto.png')

  // envia cadastro
  cy.get('[data-testid="cadastarProdutos"]')
    .click()

})

it('Administrador tenta cadastrar produto sem preço', function () {

  // gera nome único
  const produto = `Produto ${Date.now()}`

  // login admin
  cy.login(
    this.admin.email,
    this.admin.senha
  )

  cy.url().should('include', '/home')

  // acessa cadastro de produtos
  cy.get('[data-testid="cadastrarProdutos"]')
    .click()

  // valida página
  cy.url()
    .should('include', '/admin/cadastrarprodutos')

  // preenche formulário sem preço
  cy.get('[data-testid="nome"]')
    .type(produto)

  // preço vazio

  cy.get('[data-testid="descricao"]')
    .type('Produto sem preço')

  cy.get('[data-testid="quantity"]')
    .type('10')

  // upload imagem
  cy.get('[data-testid="imagem"]')
    .selectFile('cypress/fixtures/produto.png')

  // envia cadastro
  cy.get('[data-testid="cadastarProdutos"]')
    .click()

  // valida mensagem de erro
  cy.contains('Preco é obrigatório')
    .should('be.visible')

})

it('Usuário incrementa quantidade do produto para 10', function () {

   // gera nome único para evitar conflito
  const produto = `Produto ${Date.now()}`

  // login admin
  cy.login(
    this.admin.email,
    this.admin.senha
  )

  cy.url().should('include', '/home')

  // acessa cadastro de produtos
  cy.get('[data-testid="cadastrarProdutos"]')
    .click()

  // valida página
  cy.url()
    .should('include', '/admin/cadastrarprodutos')

  // preenche formulário
  cy.get('[data-testid="nome"]')
    .type(produto)

  cy.get('[data-testid="preco"]')
    .type('100')

  cy.get('[data-testid="descricao"]')
    .type('Produto teste Cypress')

  cy.get('[data-testid="quantity"]')
    .type('30')

  // upload imagem
  cy.get('[data-testid="imagem"]')
    .selectFile('cypress/fixtures/produto.png')

  // envia cadastro
  cy.get('[data-testid="cadastarProdutos"]')
    .click()
})

it('Administrador acessa listagem de produtos', function () {

  // realiza login admin
  cy.login(
    this.admin.email,
    this.admin.senha
  )

  cy.url().should('include', '/home')

  // acessa listagem de produtos
  cy.get('[data-testid="listarProdutos"]')
    .click()

  // valida redirecionamento
  cy.url()
    .should('include', '/admin/listarprodutos')

})

// editar

it('Administrador tenta acessar edição de produto', function () {

  cy.login(
    this.admin.email,
    this.admin.senha
  )

  cy.get('[data-testid="listarProdutos"]')
    .click()

  cy.url()
    .should('include', '/admin/listarprodutos')

    cy.wait(4000)

  // acessa edição
  cy.get('.btn-info:visible')
  .not(':contains("Logout")')
  .first()
  .click()

//   botão editar não funciona, permanece na mesma página --- Bug de limitação ---

})

// excluir

it('Administrador exclui produto da listagem', function () {

  cy.login(
    this.admin.email,
    this.admin.senha
  )

  cy.url().should('include', '/home')

  // acessa listagem
  cy.get('[data-testid="listarProdutos"]')
    .click()

  cy.url()
    .should('include', '/admin/listarprodutos')

  // espera botão carregar
  cy.get('.btn.btn-danger', { timeout: 10000 })
    .should('be.visible')

  // exclui primeiro produto
  cy.get('.btn.btn-danger')
    .first()
    .click()

})

})