describe('Album Catalog - Interactions', () => {
  it('looks for songs when searching via search bar', () => {
    //Arrange
    const searchInput = "test";
    cy.visit("/");
    //Act
    cy.get('[data-cy="search-input"]').type(searchInput);
    cy.get('[data-cy="search-button"]').click();
    //Assert
    cy.location("pathname").should("equal", "/search");
    cy.location("search").should("equal", "?q=" + searchInput);
  });

  it('navigates to the first album detail on homepage', () => {
    //Arrange
    cy.visit("/");
    //Act
    cy.get('[data-cy="album-card"]').first().within(() => {
      cy.get('[data-cy="detail-button"]').click();
    });
    //Assert
    cy.location("pathname").should("equal", "/album/1");
  });

  it('navigates to home page after clicking on Spotify logo', () => {
    //Arrange
    cy.visit("/album/1");
    //Act
    cy.get('[data-cy="logo"]').click();
    //Assert
    cy.location("pathname").should("equal", "/");
  });

  it("navigates to the first author detail after clicking on author's name in the card", () => {
    //Arrange
    cy.visit("/");
    //Act
    cy.get('[data-cy="album-card"]').first().within(() => {
      cy.get('[data-cy="author-link"]').click();
    });
    //Assert
    cy.location("pathname").should("include", "/author/1");
  });

  it("navigates to album detail on the author page after clicking on album's name", () => {
    //Arrange
    cy.visit("/author/1");
    //Act
    cy.get('[data-cy="album-link"]').first().click();
    //Assert
    cy.location("pathname").should("include", "/album/");
  });

  it("shows 'No search query' when nothing is searched in search bar", () => {
    //Arrange
    cy.visit("/");
    //Act
    cy.get('[data-cy="search-button"]').click();
    //Assert
    cy.get('[data-cy="empty-search"]').should("be.visible");
  });
});
