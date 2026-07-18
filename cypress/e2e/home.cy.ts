describe('Home page', () => {
  beforeEach(() => cy.visit('/'));

  it('has correct page title', () => {
    cy.title().should('contain', 'Nexus App');
  });

  it('passes basic accessibility audit', () => {
    cy.injectAxe();
    cy.checkA11y(undefined, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
    });
  });

  it('navbar is visible and contains links', () => {
    cy.get('[role="banner"]').should('be.visible');
    cy.contains('Características').should('be.visible');
  });

  it('hero heading is visible', () => {
    cy.get('h1').should('be.visible');
  });
});
