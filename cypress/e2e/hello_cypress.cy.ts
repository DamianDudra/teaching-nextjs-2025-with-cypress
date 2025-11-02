describe('Album Catalog - Basic Checks', () => {
  it('opens the homepage and shows the title with text "Spotify"', () => {
    //Arrange
    cy.visit('/');
    //Assert
    cy.get('[data-cy="title"]').should('be.visible');
    cy.get('[data-cy="title"]').should('contain.text', 'Spotify');
  });

  it('displays the site title in the header', () => {
    //Arrange
    cy.visit("/");
    //Assert
    cy.get('[data-cy="logo"]').should("contain.text", "Spotify");
  });

  it('shows at least one album card', () => {
    //Arrange
    cy.visit("/");
    //Assert
    cy.get('[data-cy="album-card"]').should("have.length.at.least", 1);
  });

  it('album card has a title and price', () => {
    //Arrange
    cy.visit("/");
    //Act
    cy.get('[data-cy="album-card"]').first().within(() => {
    //Assert
    cy.get('[data-cy="album-title"]').should("be.visible");
    cy.get('[data-cy="album-price"]').should("be.visible");
    });
  });

  it('has a visible search input on the top', () => {
    //Arrange
    cy.visit("/");
    //Assert
    cy.get('[data-cy="search-input"]').should("be.visible");
  });

  it("shows at least three album cards", () => {
    //Arrange
    cy.visit("/");
    //Assert
    cy.get('[data-cy="album-card"]').should("have.length.at.least", 3);
  });

  it("shows the album grid", () => {
    //Arrange
    cy.visit("/");
    //Assert
    cy.get('[data-cy="album-grid"]').should("be.visible");
  });

  it("shows the navbar", () => {
    //Arrange
    cy.visit("/");
    //Assert
    cy.get('[data-cy="navbar"]').should("be.visible");
  });
});
