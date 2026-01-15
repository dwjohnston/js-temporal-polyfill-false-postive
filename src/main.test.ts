import { Temporal } from "@js-temporal/polyfill";
import { vi, describe, it, expect } from "vitest";

describe("main", () => {
  it("this test should not be passing, but it does", () => {
    const today = Temporal.Now.plainDateISO();
    const tomorrow = today.add({ days: 1 });
    expect(today).toEqual(tomorrow);
  });
});
