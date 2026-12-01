import type { App } from "obsidian";
import type { ChipSelectorProps } from "obsidian-llm-hub-common";
import { expect, it, vi } from "vitest";
import SkillSelector from "./SkillSelector";

it("toggles both the list choice and the active chip using the original skill folder path", () => {
  const folderPath = "runtime-skill:calendar/meeting";
  const onToggleSkill = vi.fn();
  const onToggleServer = vi.fn();
  vi.stubGlobal("activeDocument", {});
  try {
    const selector = SkillSelector({
      app: {} as App, activeSkillPaths: [folderPath], onToggleSkill,
      skills: [{ folderPath, name: "Meeting", description: "", skillFilePath: "", workflows: [], scripts: [] }],
      servers: [], onToggleServer, mcpDisabled: false,
    });
    const props: ChipSelectorProps = selector.props;
    props.onToggle(props.choices[0].id);
    props.onToggle(props.activeIds[0]);
    expect(onToggleSkill.mock.calls).toEqual([[folderPath], [folderPath]]);
    expect(onToggleServer).not.toHaveBeenCalled();
  } finally {
    vi.unstubAllGlobals();
  }
});
