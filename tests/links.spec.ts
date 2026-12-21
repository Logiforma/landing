// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

import { signupUrl } from "@/data/links";

function onHost(hostname: string) {
  vi.stubGlobal("location", { ...window.location, hostname });
}

afterEach(() => vi.unstubAllGlobals());

describe("signupUrl", () => {
  it("points at the broker on logiforma.dev", () => {
    onHost("logiforma.dev");
    expect(signupUrl("forge")).toBe("https://auth.logiforma.dev/?view=signup&product=forge");
  });

  it("drops www on production", () => {
    onHost("www.logiforma.com");
    expect(signupUrl("forge")).toBe("https://auth.logiforma.com/?view=signup&product=forge");
  });

  it("uses the dev broker on localhost", () => {
    onHost("localhost");
    expect(signupUrl("forge")).toBe("https://auth.logiforma.dev/?view=signup&product=forge");
  });
});
