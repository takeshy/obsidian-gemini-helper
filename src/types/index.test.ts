import { describe, expect, it } from "vitest";
import {
  AVAILABLE_MODELS,
  FREE_MODELS,
  getDefaultModelForPlan,
  isModelAllowedForPlan,
  isImageGenerationModel,
  modelAcceptsPdf,
  migrateModelName,
  PAID_MODELS,
} from "./index";

describe("Gemini Helium", () => {
  it.each(["free", "paid"] as const)("is the default on the %s API plan", (plan) => {
    expect(getDefaultModelForPlan(plan)).toBe("gemini-helium");
    expect(isModelAllowedForPlan(plan, "gemini-helium")).toBe(true);
  });

  it("accepts native PDFs and is a text model", () => {
    expect(modelAcceptsPdf("gemini-helium")).toBe(true);
    expect(isImageGenerationModel("gemini-helium")).toBe(false);
  });
});

describe("saved model IDs", () => {
  it.each([
    ["gemini-4-hydrogen", "gemini-helium"],
    ["gemini-4-argon", "gemini-4-carbon"],
    ["gemini-3.1-pro-preview", "gemini-4-neon"],
    ["gemini-3.1-pro-preview-customtools", "gemini-4-neon"],
    ["gemini-3-pro-preview", "gemini-4-neon"],
    ["gemini-2.5-pro", "gemini-4-neon"],
    ["gemini-3-pro-image", "gemini-nano-banana-3"],
    ["gemini-3.1-flash-image", "gemini-nano-banana-3"],
    ["gemini-3.1-flash-image-preview", "gemini-nano-banana-3"],
    ["gemini-3-pro-image-preview", "gemini-nano-banana-3"],
    ["gemini-2.5-flash-image", "gemini-nano-banana-3"],
    ["gemini-2.5-flash", "gemini-3.8-flash"],
    ["gemini-3.1-flash-lite-preview", "gemini-3.5-flash-lite"],
  ])("replaces %s without exposing it in the picker", (old, replacement) => {
    const models = AVAILABLE_MODELS.map(model => model.name);
    expect(models).not.toContain(old);
    expect(migrateModelName(old)).toBe(replacement);
    expect(models).toContain(replacement);
  });

  it.each(["free", "paid"] as const)("retains both Gemma models on %s", plan => {
    for (const model of ["gemma-4-31b-it", "gemma-4-26b-a4b-it"] as const) {
      expect(isModelAllowedForPlan(plan, model)).toBe(true);
      expect(migrateModelName(model)).toBe(model);
    }
  });
});

describe.each(["gemini-4-carbon", "gemini-4-neon"] as const)("%s", (model) => {
  it("is selectable only on the paid API plan", () => {
    expect(isModelAllowedForPlan("paid", model)).toBe(true);
    expect(isModelAllowedForPlan("free", model)).toBe(false);
  });

  it("accepts native PDFs and is a text model", () => {
    expect(modelAcceptsPdf(model)).toBe(true);
    expect(isImageGenerationModel(model)).toBe(false);
  });
});

describe("Gemini 3.8 Flash", () => {
  it("is available on both API plans", () => {
    expect(PAID_MODELS.map(model => model.name)).toContain("gemini-3.8-flash");
    expect(FREE_MODELS.map(model => model.name)).toContain("gemini-3.8-flash");
  });

  it("replaces earlier Gemini Flash models in the model lists", () => {
    expect(AVAILABLE_MODELS.map(model => model.name as string)).not.toContain("gemini-3.7-flash");
    expect(AVAILABLE_MODELS.map(model => model.name as string)).not.toContain("gemini-3.6-flash");
  });

  it("does not expose superseded Gemini 3.5 Flash", () => {
    expect(AVAILABLE_MODELS.map(model => model.name as string)).not.toContain("gemini-3.5-flash");
  });

  it("does not expose retired Gemini 2.5 text models", () => {
    const models = AVAILABLE_MODELS.map(model => model.name as string);
    expect(models).not.toContain("gemini-2.5-flash");
    expect(models).not.toContain("gemini-2.5-pro");
  });
});

describe("Gemini image models", () => {
  const stableImageModels = [
    "gemini-nano-banana-3",
    "gemini-nano-banana-2.1",
    "gemini-3.1-flash-lite-image",
  ] as const;

  it.each(stableImageModels)("recognizes stable image model %s", (model) => {
    expect(isImageGenerationModel(model)).toBe(true);
    expect(isModelAllowedForPlan("paid", model)).toBe(true);
    expect(isModelAllowedForPlan("free", model)).toBe(false);
  });

  it("does not expose retired preview image models", () => {
    const modelNames = AVAILABLE_MODELS.map((model) => model.name as string);
    expect(modelNames).not.toContain("gemini-3-pro-image-preview");
    expect(modelNames).not.toContain("gemini-3.1-flash-image-preview");
  });
});

describe("model PDF capability", () => {
  it("sends PDFs natively only to models documented to accept them", () => {
    expect(modelAcceptsPdf("gemini-3.8-flash")).toBe(true);
    expect(modelAcceptsPdf("gemini-3.5-flash-lite")).toBe(true);
    // Gemma 4 documents image/video/audio input but not PDF.
    expect(modelAcceptsPdf("gemma-4-31b-it")).toBe(false);
    expect(modelAcceptsPdf("gemma-4-26b-a4b-it")).toBe(false);
    // Image-generation models never receive tool results at all.
    expect(modelAcceptsPdf("gemini-nano-banana-3")).toBe(false);
  });
});
