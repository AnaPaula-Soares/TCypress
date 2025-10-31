
class cadformlimparclass{ 

    cadastroformlimpar() { 

        cy.get('h1').should('have.text', 'Cadastro de Usuário')
        cy.get('#nomeCompleto').type('Ana Paula Silva', {delay: 70})
        cy.get('#email').type('ana.silva123@example.com', {delay: 70})
        cy.get('#senha').type('SenhaSegura123!', {delay: 70})
        cy.get('#confirmacaoSenha').type('SenhaSegura123!', {delay: 70})
        cy.get('#dataNascimento').type('15/05/1990', {delay: 70})
        cy.get('#generoFeminino').check({delay: 70})
        cy.get('#telefone').type('(11) 91234-5678', {delay: 70})
        cy.get('#pais').select('Brasil', {delay: 70})
        cy.get('#estado').select('SP', {delay: 70}) 
        cy.get('#aceiteTermos').check()
        cy.get('#btnLimpar').click()

                                
    }

}
export default new cadformlimparclass 