import cadformlimparclass from '../pages/cadastroformlimpar'

describe('template spec', () => {
  //it('passes', () => {
    //cy.visit('teste.com.br/eu nao existp')
  //})

  it('preencher formulário', () => {
    cy.visit('/')
    cadformlimparclass.cadastroformlimpar()

  })
})