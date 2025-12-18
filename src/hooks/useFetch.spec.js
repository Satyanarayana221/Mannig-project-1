 // src/hooks/useFetch.spec.js
import { renderHook } from "@testing-library/react-hooks";
import { useFetch } from "./useFetch";

describe("useFetch hook", () => {
  afterEach(() => {
    if (window.fetch && window.fetch.mockRestore) window.fetch.mockRestore();
  });

  it("should GET data successfully", async () => {
    const expected = { salesTotal: 899, subscriptionsTotal: 344 };
    jest.spyOn(window, "fetch").mockImplementationOnce(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve(expected) })
    );

    const { result, waitForNextUpdate } = renderHook(() => useFetch("/api/totals/"));

    // initial expectations depend on your hook's initial state
    expect(result.current.loading).toBeTruthy();

    await waitForNextUpdate();

    expect(result.current.data).toMatchObject(expected);
    expect(result.current.loading).toBeFalsy();
    expect(result.current.error).toBe("");
  });

  it("should handle fetch error", async () => {
    jest.spyOn(window, "fetch").mockImplementationOnce(() =>
      Promise.resolve({ ok: false, statusText: "500 Server error" })
    );

    const { result, waitForNextUpdate } = renderHook(() => useFetch("/api/totals/"));

    expect(result.current.loading).toBeTruthy();

    await waitForNextUpdate();

    expect(result.current.data).toEqual([]);
    expect(result.current.loading).toBeFalsy();
    expect(result.current.error).toEqual("500 Server error");
  });
});
