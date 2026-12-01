import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello BOB' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });
  it("throws an error if I don't pass a string", () => {
    expect(() => sayHello(12 as any)).toThrow(ERROR_MESSAGES.stringErr);
  });

  it("throws when passed a boolean", () => {
    expect(() => sayHello(true as any)).toThrow(ERROR_MESSAGES.stringErr);
  });

  it("throws when passed null", () => {
    expect(() => sayHello(null as any)).toThrow(ERROR_MESSAGES.stringErr);
  });

  it("throws when passed no argument", () => {
    expect(() => (sayHello as any)()).toThrow(ERROR_MESSAGES.stringErr);
  });

  it("throws when passed an object", () => {
    expect(() => sayHello({ name: "Bob" } as any)).toThrow(ERROR_MESSAGES.stringErr);
  });
});
