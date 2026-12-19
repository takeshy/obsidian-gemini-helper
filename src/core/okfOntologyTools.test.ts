import { describe, expect, it } from "vitest";
import type { App, TFile } from "obsidian";
import { executeOkfOntologyTool, isOntologyToolName, ONTOLOGY_TOOLS } from "./okfOntologyTools";

const ontology = JSON.stringify({
  format: "onto-schema/1",
  prefix: "https://example.org/test#",
  properties: { price: { type: "integer" } },
  concepts: { Asset: {}, Cheap: { equivalentTo: [{ op: "dataSome", property: "price", range: { lt: 100 } }] } },
});

describe("OKF ontology tools", () => {
  it("offers the three ontology tools next to read_okf_document", () => {
    expect(ONTOLOGY_TOOLS.map(tool => tool.name)).toEqual(["describe_ontology", "classify_with_ontology", "validate_ontology"]);
    expect(isOntologyToolName("validate_ontology")).toBe(true);
    expect(isOntologyToolName("read_okf_document")).toBe(false);
  });

  it("validates a draft ontology without touching the vault", async () => {
    const result = await executeOkfOntologyTool({} as App, null, [], "validate_ontology", { ontology });
    expect(result.valid).toBe(true);
  });

  it("refuses bundles that are not active in the chat", async () => {
    const result = await executeOkfOntologyTool({} as App, "okf", ["tax"], "describe_ontology", { bundleId: "other" });
    expect(result.error).toBeTruthy();
  });

  it("saves the compact draft as JSON-LD and classifies the resulting note with no OKF root", async () => {
    const facts = JSON.stringify({ individuals: { item: { values: { price: 90 } } }, expected: { item: { Cheap: "refuted" } } });
    const draft = await executeOkfOntologyTool({} as App, null, [], "validate_ontology", { ontology, facts });
    expect(draft.document).toContain('"expected"');
    expect(draft.test).toMatchObject({ checks: [{ expected: "refuted", actual: "entailed" }] });
    expect(draft.document).toContain("```jsonld");
    expect(draft.document).toContain("xsd:maxExclusive");
    expect(draft.document).not.toContain("onto-schema/1");
    const file = { path: "Rules.md" } as TFile;
    const app = { vault: { getFileByPath: () => file, cachedRead: async () => draft.document } } as unknown as App;
    const args = { ontologyId: file.path, facts: JSON.stringify({ individuals: { item: { values: { price: 90 } } } }), concepts: ["Cheap"] };
    expect(await executeOkfOntologyTool(app, null, [], "classify_with_ontology", args, [file])).toMatchObject({
      status: "ok", individuals: [{ concepts: [{ status: "entailed" }] }],
    });
    expect(await executeOkfOntologyTool(app, null, [], "describe_ontology", args, [])).toHaveProperty("error");
  });
});
