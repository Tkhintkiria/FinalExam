

describe('LogIn',()=>{
    beforeEach('successful log in', ()=>{
        cy.visit('https://testzootopia.loremipsum.ge');
    })
  it('should log in whith valid userdata', ()=>{
cy.login('Tamarakhin333@gmail.com', 'easypassword4321')
 
})
it.only('should not log in whith invalid userdata', ()=>{
cy.fixture('LOGdata').then((LOGdata) => {
  cy.login(LOGdata.invalidEmailUser.email, LOGdata.invalidEmailUser.password)
})
})
})