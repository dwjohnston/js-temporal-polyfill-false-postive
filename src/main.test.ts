import { Temporal } from "@js-temporal/polyfill";
import { vi, describe, it, expect } from "vitest";
import * as foo from "./main";

vi.spyOn(foo, "foo"); // ❌ throws an error

describe("main", () => {
  it("this test should not be passing, but it does", () => {});
});
