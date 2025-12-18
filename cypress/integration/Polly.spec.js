 describe("Polly dashboard", () => {
  it("should select Sales and call /api/sales/", () => {
    cy.intercept("GET", "/api/sales/", {
      statusCode: 200,
      body: [
        { timestamp: "2020-06-17T06:44:02.676475", amount: 1902 },
        { timestamp: "2020-06-17T06:45:30.983656", amount: 893 }
      ]
    }).as("getSales");

    cy.visit("/");
    cy.get("select").select("Sales");
    cy.wait("@getSales");
  });

  it("should select Subscriptions and call /api/subscriptions/", () => {
    cy.intercept("GET", "/api/subscriptions/", {
      statusCode: 200,
      body: [
        { timestamp: "2020-06-17T06:44:02.676475", amount: 4 },
        { timestamp: "2020-06-17T06:45:30.983656", amount: 2 },
        { timestamp: "2020-06-18T06:45:30.983656", amount: 4 }
      ]
    }).as("getSubscriptions");

    cy.visit("/");
    cy.get("select").select("Subscriptions");
    cy.wait("@getSubscriptions");
  });

  it("should show totals in SummaryContainer", () => {
    cy.intercept("GET", "/api/totals/", {
      statusCode: 200,
      body: { salesTotal: 2311, subscriptionsTotal: 381 }
    }).as("getTotals");

    cy.visit("/");
    cy.wait("@getTotals");
    cy.get(".card").children().as("cardsChildren");

    cy.get("@cardsChildren").eq(0).should("have.text", "CellFast sales");
    cy.get("@cardsChildren").eq(1).should("have.text", "$ 2311");
    cy.get("@cardsChildren").eq(2).should("have.text", "CellNow subscriptions");
    cy.get("@cardsChildren").eq(3).should("have.text", "$ 381");
  });
});
