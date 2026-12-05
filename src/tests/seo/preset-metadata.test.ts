import { describe, it, expect } from "vitest";
import { TOOLS } from "@/data/tools-registry";
import { getPresetSeoData } from "@/lib/seo/preset-metadata";

describe("pSEO Preset Metadata & Localized Content", () => {
  it("generates unique title, description, worked example, and FAQ for every preset in TOOLS", () => {
    const seenTitles = new Set<string>();
    const seenDescriptions = new Set<string>();
    const seenSectionTitles = new Set<string>();
    const seenLeadParagraphs = new Set<string>();
    let totalPresets = 0;

    for (const tool of TOOLS) {
      for (const preset of tool.pSEOPresets) {
        totalPresets++;
        const data = getPresetSeoData(tool.slug, preset);

        expect(data, `Missing preset data for ${tool.slug}-${preset}`).not.toBeNull();
        if (!data) continue;

        expect(data.title.length, `${tool.slug}-${preset} title: ${data.title}`).toBeGreaterThan(20);
        expect(data.title.length, `${tool.slug}-${preset} title: ${data.title}`).toBeLessThanOrEqual(65);
        expect(data.description.length, `${tool.slug}-${preset} desc: ${data.description}`).toBeGreaterThanOrEqual(100);
        expect(data.description.length, `${tool.slug}-${preset} desc: ${data.description}`).toBeLessThanOrEqual(160);
        expect(data.ratesSummary.length).toBeGreaterThanOrEqual(3);
        expect(data.presetFaq.question.length).toBeGreaterThan(10);
        expect(data.presetFaq.answer.length).toBeGreaterThan(30);
        expect(data.uniqueParagraphs.length).toBe(3);
        expect(data.priceTierRows.length).toBe(4);
        expect(data.extraFaqs.length).toBeGreaterThanOrEqual(2);

        expect(seenTitles.has(data.title), `Duplicate title: ${data.title}`).toBe(false);
        expect(seenDescriptions.has(data.description), `Duplicate description: ${data.description}`).toBe(false);
        expect(seenSectionTitles.has(data.uniqueSectionTitle), `Duplicate section title: ${data.uniqueSectionTitle}`).toBe(false);
        expect(seenLeadParagraphs.has(data.uniqueParagraphs[0]), `Duplicate lead paragraph: ${data.uniqueParagraphs[0]}`).toBe(false);

        seenTitles.add(data.title);
        seenDescriptions.add(data.description);
        seenSectionTitles.add(data.uniqueSectionTitle);
        seenLeadParagraphs.add(data.uniqueParagraphs[0]);
      }
    }

    expect(totalPresets).toBe(73);
  });

  it("generates valid metadata for eBay categories including sneakers and electronics", () => {
    const sneakers = getPresetSeoData("ebay-fee-calculator", "sneakers");
    expect(sneakers?.h1).toContain("Sneakers");
    const electronics = getPresetSeoData("ebay-fee-calculator", "electronics");
    expect(electronics?.description).toContain("9.35%");
  });

  it("maps marketplace comparison and payment comparison presets to valid currencies", () => {
    const ukComp = getPresetSeoData("etsy-vs-shopify-vs-tiktok-shop-calculator", "uk");
    expect(ukComp?.mappedCurrency).toBe("gbp");

    const deComp = getPresetSeoData("etsy-vs-shopify-vs-tiktok-shop-calculator", "de");
    expect(deComp?.mappedCurrency).toBe("eur");

    const jpyPay = getPresetSeoData("stripe-vs-paypal-fee-calculator", "jpy");
    expect(jpyPay?.mappedCurrency).toBe("jpy");
  });

  it("returns null when presetId is missing or unknown", () => {
    expect(getPresetSeoData("etsy-fee-calculator")).toBeNull();
    expect(getPresetSeoData("etsy-fee-calculator", "unknown-country")).toBeNull();
    expect(getPresetSeoData("nonexistent-tool", "us")).toBeNull();
  });
});
