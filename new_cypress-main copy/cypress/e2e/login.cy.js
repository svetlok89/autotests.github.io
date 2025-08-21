describe('Проверка формы авторизации', function () {

   it('Успешная авторизация', function () {
        cy.visit('https://login.qa.studio/');//Зайти на сайт
        cy.get('#mail').type('german@dolnikov.ru');//Найти поле Логин и ввести правильный логин
        cy.get('#pass').type('iLoveqastudio1');//Найти поле Пароль и ввести правильный пароль
        cy.get('#loginButton').click();//Найти кнопку Войти и нажать ее
        cy.get('#messageHeader').contains('Авторизация прошла успешно');//Проверить нужный текст
        cy.get('#messageHeader').should('be.visible');//Убедиться, что текст виден
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Убедиться в наличии кнопки Крестик
       })


    it('Восстановление пароля', function () {
        cy.visit('https://login.qa.studio/');//Зайти на сайт
        cy.get('#forgotEmailButton').click();//Найти кнопку Забыли пароль и нажать ее
        cy.get('#mailForgot').type('german@dolnikov.ru');//Найти поле для почты и ввести любой емейл
        cy.get('#forgotForm').contains('Восстановите пароль');//Проверить нужный текст в форме по восстановлению пароля
        cy.get('#restoreEmailButton').contains('Отправить код');//Убедиться, что присутствует кнопка с текстом "Отправить код"
        cy.get('#exitRestoreButton').should('be.visible');//Убедиться в наличии кнопки Крестик
       })
    

    it('Негативный кейс авторизации (НЕправильный ЛОГИН)', function () {
        cy.visit('https://login.qa.studio/');//Зайти на сайт
        cy.get('#mail').type('germ@dolnikov.ru');//Найти поле Логин и ввести НЕправильный логин
        cy.get('#pass').type('iLoveqastudio1');//Найти поле Пароль и ввести правильный пароль
        cy.get('#loginButton').click();//Найти кнопку Войти и нажать ее
        cy.get('#messageHeader').contains('Такого логина или пароля нет');//Проверить нужный текст
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Убедиться в наличии кнопки Крестик
       })   


    it('Негативный кейс авторизации (НЕправильный ПАРОЛЬ)', function () {
        cy.visit('https://login.qa.studio/');//Зайти на сайт
        cy.get('#mail').type('german@dolnikov.ru');//Найти поле Логин и ввести правильный логин
        cy.get('#pass').type('iLoveqastudi');//Найти поле Пароль и ввести НЕправильный пароль
        cy.get('#loginButton').click();//Найти кнопку Войти и нажать ее
        cy.get('#messageHeader').contains('Такого логина или пароля нет');//Проверить нужный текст
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Убедиться в наличии кнопки Крестик
       })
    
    
    it('Негативный кейс валидации (логин без @)', function () {
        cy.visit('https://login.qa.studio/');//Зайти на сайт
        cy.get('#mail').type('germandolnikov.ru');//Найти поле Логин и ввести логин без @
        cy.get('#pass').type('iLoveqastudio1');//Найти поле Пароль и ввести правильный пароль
        cy.get('#loginButton').click();//Найти кнопку Войти и нажать ее
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');//Проверить нужный текст
       })

    it('Проверка на приведение к строчным буквам в логине', function () {
        cy.visit('https://login.qa.studio/');//Зайти на сайт
        cy.get('#mail').type('GerMan@Dolnikov.ru');//Найти поле Логин и ввести логин с заглавными и строчными буквами
        cy.get('#pass').type('iLoveqastudio1');//Найти поле Пароль и ввести правильный пароль
        cy.get('#loginButton').click();//Найти кнопку Войти и нажать ее
        cy.get('#messageHeader').contains('Авторизация прошла успешно');//Проверить нужный текст
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//Убедиться в наличии кнопки Крестик
       })
})








