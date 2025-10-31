import cadformclass from '../pages/cadastroform'


describe('template spec', () => {
  //it('passes', () => {
    //cy.visit('teste.com.br/eu nao existp')
  //})

  it('preencher formulário', () => {
    cy.visit('/')
    cadformclass.cadastroform()

  })
})