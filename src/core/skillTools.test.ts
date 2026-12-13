import { afterEach, describe, expect, it, vi } from "vitest";
import { Modal, type App } from "obsidian";
import { geminiToolParametersToJsonSchema } from "obsidian-llm-hub-common/core";
import { ExecutionHistoryManager, WorkflowExecutor } from "obsidian-llm-hub-common/workflow";
import { createGeminiSkillToolset } from "./skillTools";
import { discoverSkills, loadSkill, type LoadedSkill } from "./skillsLoader";

vi.mock("obsidian", async importOriginal => ({
  ...await importOriginal<typeof import("obsidian")>(), parseYaml: JSON.parse,
}));

const path = "workflows/workflow.md";
const workflow = { path, description: "Translate", inputVariables: ["text"] };
const skillBody = "Translate the text.\n```skill-capabilities\n" + JSON.stringify({ workflows: [workflow] }) + "\n```";
const source = "```workflow\n" + JSON.stringify({
  nodes: [{ id: "copy", type: "variable", name: "result", value: "{{text}}" }],
}) + "\n```";

async function setup() {
  const read = vi.fn(async (file: string) => file.endsWith("/SKILL.md") ? skillBody : source);
  const app = { vault: {
    getAbstractFileByPath: () => null,
    adapter: {
      exists: async () => true, read,
      list: async (dir: string) => ({ folders: dir === ".skills" ? [".skills/kobun"] : [], files: [] }),
    },
  } } as unknown as App;
  const metadata = (await discoverSkills(app, ".skills")).find(s => s.name === "kobun")!;
  const skill = loadSkill(app, metadata);
  read.mockClear();
  const tools = (...skills: LoadedSkill[]) => createGeminiSkillToolset(app, skills, ["Allowed"]);
  return { skill, tools, read };
}

afterEach(() => vi.restoreAllMocks());

describe("Chat and Live agent skill workflows", () => {
  it("publishes the registered IDs in the Gemini schema and only the requested skill's workflows in read_skill", async () => {
    const { skill, tools, read } = await setup();
    const set = tools(skill, { ...skill, name: "other" });
    const run = set.tools.find(tool => tool.name === "run_skill_workflow")!;
    expect(geminiToolParametersToJsonSchema(run.parameters)).toMatchObject({
      properties: { workflowId: { enum: ["kobun/workflows_workflow", "other/workflows_workflow"] } },
    });
    expect(set.has("read_skill")).toBe(true);
    expect(await set.execute("read_skill", { skillName: "missing" })).toHaveProperty("error");
    expect(read).not.toHaveBeenCalled();
    expect(await set.execute("read_skill", { skillName: "kobun" })).toMatchObject({
      instructions: skillBody, workflows: [{ ...workflow, workflowId: "kobun/workflows_workflow" }],
    });
    expect(tools({ ...skill, workflows: [] }).has("run_skill_workflow")).toBe(false);
  });

  it.each(["kobun/workflow", "kobun/workflows_workflow"])("executes %s once with the original variables and folder scope", async workflowId => {
    const { skill, tools, read } = await setup();
    vi.spyOn(Modal.prototype, "open").mockImplementation(function (this: Modal) {
      this.contentEl.querySelector = () => null;
    });
    vi.spyOn(ExecutionHistoryManager.prototype, "saveRecord").mockResolvedValue(undefined);
    const execute = vi.spyOn(WorkflowExecutor.prototype, "execute");
    const set = tools(skill, { ...skill, name: "other" });
    const result = await set.execute("run_skill_workflow", { workflowId, variables: '{"text":"春はあけぼの"}' });
    expect(result).toMatchObject({ success: true, workflowId: "kobun/workflows_workflow", variables: { result: "春はあけぼの" } });
    expect(execute).toHaveBeenCalledTimes(1);
    expect(execute.mock.calls[0][3]?.vaultToolAllowedFolders).toEqual(["Allowed"]);
    expect(read).toHaveBeenCalledWith(".skills/kobun/workflows/workflow.md");
  });

  it("rejects ambiguous or unknown short IDs and gives an exact ID priority", async () => {
    const { skill, tools, read } = await setup();
    const workflows = [workflow, { ...workflow, path: "alt/workflow.md" }];
    const set = tools({ ...skill, workflows });
    for (const workflowId of ["kobun/workflow", "missing/workflow", "kobun/unknown"]) {
      expect(await set.execute("run_skill_workflow", { workflowId })).toMatchObject({ error: expect.stringContaining("Unknown workflow ID") });
    }
    expect(read).not.toHaveBeenCalled();
    const exact = tools({ ...skill, workflows: [...workflows, { ...workflow, path: "workflow.md" }] });
    await exact.execute("run_skill_workflow", { workflowId: "kobun/workflow", variables: "invalid" });
    expect(read).toHaveBeenCalledWith(".skills/kobun/workflow.md");
  });
});
