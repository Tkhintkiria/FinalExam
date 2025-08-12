describe('cart actions', () => {

    beforeEach('visit homepage and log in ', () => {
        cy.visit('https://testzootopia.loremipsum.ge')
        cy.fixture('LOGdata').then((LOGdata) => {
            cy.login(LOGdata.validUser.email, LOGdata.validUser.password)

        })

    })
    it('adds several items in the cart ', () => {
        cy.get('.popmenu-burger > .burger-span').click()
        cy.get('[imgsrc="/uploads/ProductCategory/335031597313845.png"] > [href="javascript:void(0)"]').click()
        cy.get('.cat-down.active > .category-holder > :nth-child(1) > .category-drop-title').click()
        cy.get('.category-holder > .active > :nth-child(2) > a').click()
        cy.get('[for="last-prod-15-1537"]').click()
        cy.get(':nth-child(1) > .price-cart > .product-cart').click()
        cy.get(':nth-child(2) > .price-cart > .product-cart').click()
        cy.get(':nth-child(3) > .price-cart > .product-cart').click()
        //check out
        cy.get('.menu-pop > [href="https://testzootopia.loremipsum.ge/ka/cart"]').click()
        cy.get('.nice-select').click()
        cy.get('[data-value="8"]').click()
        cy.get('.location').type('Borjomi,Street3')
        cy.get('[for="gadaxda"]').click()
        cy.get('.cart-submit').click()
    })





})

