import React from "react";
import { render } from "@testing-library/react";
import SummaryContainer from "./SummaryContainer";

describe("SummaryContainer", () => {
  afterEach(() => {
    if (window.fetch && window.fetch.mockRestore) window.fetch.mockRestore();
  });

  it("renders totals after fetch", async () => {
    jest.spyOn(window, "fetch").mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ salesTotal: 899, subscriptionsTotal: 344 })
      })
    );

    const { findByText } = render(<SummaryContainer />);

    // wait for content to appear
    await findByText("$ 899");

    expect(await findByText("CellFast sales")).toBeTruthy();
    expect(await findByText("$ 899")).toBeTruthy();
    expect(await findByText("CellNow subscriptions")).toBeTruthy();
    expect(await findByText("$ 344")).toBeTruthy();
  });
});
