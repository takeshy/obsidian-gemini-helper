import { describe, expect, it } from "vitest";
import type { App } from "obsidian";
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
});
