Cypress Serverest

Projeto de automação de testes E2E utilizando Cypress na aplicação Serverest.

Os testes foram desenvolvidos com foco em:

autenticação
cadastro de usuários
fluxo administrativo
produtos
carrinho de compras
navegação por menu
validações negativas
observações QA encontradas durante os testes
Tecnologias utilizadas
JavaScript
Cypress
Node.js
Estrutura do projeto
cypress/
 ├── e2e/
 │    ├── login.cy.js
 │    ├── register.cy.js
 │    ├── products.cy.js
 │    ├── admin.cy.js
 │    └── menu.cy.js
 │
 ├── fixtures/
 │    ├── user.json
 │    ├── admin.json
 │    └── produto.png
 │
 └── support/
      └── commands.js
Cenários automatizados
Login
Login com sucesso
Login inválido
Login com campos vazios
Logout
Navegação para tela de cadastro
Registro de usuários
Cadastro com sucesso
Cadastro administrador
Validação de e-mail já existente
Campos obrigatórios
Navegação para login
Produtos
Adicionar produto ao carrinho
Incrementar quantidade
Navegação para lista de compras
Administração
Usuários
Cadastro de usuário comum
Cadastro de usuário administrador
Navegação para listagem de usuários
Produtos
Cadastro de produto
Validação de campos obrigatórios
Navegação para listagem de produtos
Exclusão de produto
Tentativa de edição de produto
Navegação por menu
Menu listar usuários
Menu cadastrar usuários
Menu listar produtos
Menu cadastrar produtos
Commands customizados

Foram utilizados custom commands para reutilização de ações como:

cy.login()
cy.registrarUsuario()
Observações encontradas durante os testes
A listagem de usuários permanece vazia durante os testes, mesmo após cadastro de usuários comuns e administradores.
O botão de edição de produtos não apresenta comportamento funcional esperado.
Algumas telas possuem carregamento assíncrono, sendo necessário aguardar renderização dos elementos.
Exclusão de produtos não apresenta mensagem de confirmação visual.
Como executar o projeto
Instalar dependências
npm install
Abrir Cypress
npx cypress open
Executar em modo headless
npx cypress run
Aplicação testada

Serverest Frontend

Autor

Projeto desenvolvido para estudos de automação de testes com Cypress.
