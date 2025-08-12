import Zregdata from '../fixtures/Zregdata.json'
describe('Registration', () => {
  it('Successful registration', () => {
    cy.visit('https://testzootopia.loremipsum.ge');

    //verify homepage
     cy.url().should('eq', 'https://testzootopia.loremipsum.ge/ka');
     cy.request('https://testzootopia.loremipsum.ge/ka').its('status').should('eq',200);
    
    //click on "შესვლა"
    cy.get('.menu-pop > .rprof').click()
    cy.get('.input-shablon > p > a').should('be.visible')
    cy.get('.input-shablon > p > a').click();

    //რეგისტრაცია
 cy.get('.bred > :nth-child(2) > a').contains('რეგისტრაცია')
    cy.get(':nth-child(1) > .ismile').type(Zregdata['nameAndSurname'])
    cy.get(':nth-child(2) > .imail').type(Zregdata['email'])
    cy.get('.ipir').type(Zregdata['IDnumber'])
    cy.get(':nth-child(4) > .itel').type(Zregdata['mobile'])
    cy.get(':nth-child(5) > .ipass').type(Zregdata['password'])
    cy.get('.reg-form-left > :nth-child(6) > .ipass').type(Zregdata['repetePassword'])
    cy.get('[for="profile2"]').click()
   cy.get('#Rectangle_517').click({ force: true })
    cy.get('.regsub').click()
    cy.contains('button', 'Go Home').click();

  })
})

