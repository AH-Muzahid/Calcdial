import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { resolveFormBackend, submitForm, buildMailtoFallbackUrl } from "@/lib/forms/submit";

describe("Form Submission Helper", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;
    delete process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    delete process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    delete process.env.NEXT_PUBLIC_WEB3FORMS_NEWSLETTER_KEY;
    delete process.env.NEXT_PUBLIC_WEB3FORMS_CONTACT_KEY;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("uses default Web3Forms key when env vars are unset, and returns unconfigured when explicitly blank", async () => {
    expect(resolveFormBackend("newsletter")).toEqual({
      provider: "web3forms",
      url: "https://api.web3forms.com/submit",
      accessKey: "fa2d73ee-5dee-434c-b689-6301816fe29d",
    });

    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = "";
    expect(resolveFormBackend("newsletter")).toEqual({ provider: "unconfigured" });
    const res = await submitForm({ kind: "newsletter", email: "seller@example.com" });
    expect(res.ok).toBe(false);
    expect(res.provider).toBe("unconfigured");
  });

  it("submits to Web3Forms when NEXT_PUBLIC_WEB3FORMS_KEY is configured", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = "test-access-key";
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });

    const res = await submitForm(
      {
        kind: "newsletter",
        email: "seller@example.com",
        source: "homepage",
        toolSlug: "etsy-fee-calculator",
      },
      mockFetch as unknown as typeof fetch
    );

    expect(res).toEqual({ ok: true, provider: "web3forms" });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, init] = mockFetch.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    const parsed = JSON.parse(init.body);
    expect(parsed.access_key).toBe("test-access-key");
    expect(parsed.email).toBe("seller@example.com");
    expect(parsed.source).toBe("homepage");
  });

  it("prefers custom endpoint over Web3Forms when configured", async () => {
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT = "https://formspree.io/f/xyz123";
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = "ignored-key";

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });

    const res = await submitForm(
      {
        kind: "contact",
        name: "Alex",
        email: "alex@example.com",
        subject: "Fee Update",
        message: "Etsy changed UK fee rate.",
      },
      mockFetch as unknown as typeof fetch
    );

    expect(res).toEqual({ ok: true, provider: "endpoint" });
    expect(mockFetch.mock.calls[0][0]).toBe("https://formspree.io/f/xyz123");
  });

  it("drops bot submissions silently when honeypot is filled", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = "test-key";
    const mockFetch = vi.fn();

    const res = await submitForm(
      {
        kind: "contact",
        email: "bot@spam.test",
        botcheck: "http://spam.link",
      },
      mockFetch as unknown as typeof fetch
    );

    expect(res.ok).toBe(true);
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("handles API errors and network failures gracefully", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = "test-key";
    const failingApi = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, message: "Invalid key" }),
    });

    const apiRes = await submitForm(
      { kind: "newsletter", email: "user@example.com" },
      failingApi as unknown as typeof fetch
    );
    expect(apiRes.ok).toBe(false);
    expect(apiRes.error).toBe("Invalid key");

    const networkFail = vi.fn().mockRejectedValue(new Error("Offline"));
    const netRes = await submitForm(
      { kind: "contact", email: "user@example.com", message: "Hello there" },
      networkFail as unknown as typeof fetch
    );
    expect(netRes.ok).toBe(false);
    expect(netRes.error).toContain("Network error");
  });

  it("builds a clean mailto fallback URL", () => {
    const url = buildMailtoFallbackUrl({
      name: "Alex",
      email: "alex@example.com",
      subject: "Fee Correction",
      message: "Updated UK fee",
    });
    expect(url).toContain("mailto:support@calcdial.com");
    expect(url).toContain("Fee%20Correction");
  });
});
