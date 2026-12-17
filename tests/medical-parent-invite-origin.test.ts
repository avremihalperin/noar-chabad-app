import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveParentInviteAppOrigin } from "@/lib/medical/parentForm/appOrigin";

describe("resolveParentInviteAppOrigin", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("allows localhost outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000");
    expect(resolveParentInviteAppOrigin()).toBe("http://localhost:3000");
  });

  it("rejects missing or localhost origin in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "");
    expect(() => resolveParentInviteAppOrigin()).toThrow(/NEXT_PUBLIC_APP_URL/);

    vi.stubEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000");
    expect(() => resolveParentInviteAppOrigin()).toThrow(/localhost/);
  });

  it("accepts a real production origin", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://example.vercel.app/");
    expect(resolveParentInviteAppOrigin()).toBe("https://example.vercel.app");
  });
});
