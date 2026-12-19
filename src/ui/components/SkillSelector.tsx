import { Plug, Sparkles } from "lucide-preact";
import { type App } from "obsidian";
import { ChipSelector } from "obsidian-llm-hub-common";
import type { SkillMetadata } from "src/core/skillsLoader";
import { isBuiltinSkillPath } from "src/core/builtinSkills";
import { isRuntimeSkillPath } from "src/core/runtimeSkills";
import { t } from "src/i18n";
import type { McpServerConfig } from "src/types";

const skillIdPrefix = "skill:";

interface SkillSelectorProps {
  servers: McpServerConfig[];
  onToggleServer: (name: string, enabled: boolean) => void;
  mcpDisabled: boolean;
  skills: SkillMetadata[];
  activeSkillPaths: string[];
  onToggleSkill: (folderPath: string) => void;
  disabled?: boolean;
  app: App;
}

export default function SkillSelector({
  skills,
  servers, onToggleServer, mcpDisabled,
  activeSkillPaths,
  onToggleSkill,
  disabled,
  app,
}: SkillSelectorProps) {
  const skillChoices = skills.map((skill) => {
    const bundled = isBuiltinSkillPath(skill.folderPath) || isRuntimeSkillPath(skill.folderPath);
    return {
      id: `${skillIdPrefix}${skill.folderPath}`, group: "skill", icon: <Sparkles size={12} />,
      name: skill.name,
      description: skill.description,
      chipTitle: skill.description,
      badge: isBuiltinSkillPath(skill.folderPath) ? "built-in" : isRuntimeSkillPath(skill.folderPath) ? "plugin" : undefined,
      // Bundled skills have no note to open, so their chips stay static.
      open: bundled ? undefined : {
        title: t("message.clickToOpen", { source: skill.name }),
        onOpen: () => {
          void app.workspace.openLinkText(skill.skillFilePath, "", false);
        },
      },
    };
  });
  const serverChoices = servers.map(server => ({
    id: `mcp:${server.name}`, name: server.name, group: "mcp", icon: <Plug size={12} />,
    description: server.toolHints?.join(", ") ?? "", chipTitle: t("input.mcpServerEnabled", { name: server.name }),
    removeTitle: t("input.mcpServerDisable", { name: server.name }), disabled: mcpDisabled,
  }));
  return (
    <ChipSelector
      classPrefix="gemini-helper"
      ownerDocument={activeDocument}
      icon={<Sparkles size={14} />}
      addLabel={t("input.skillsAndMcp")}
      activeIds={[...activeSkillPaths.map(path => `${skillIdPrefix}${path}`), ...servers.filter(s => s.enabled).map(s => `mcp:${s.name}`)]}
      onToggle={id => {
        if (id.startsWith(skillIdPrefix)) onToggleSkill(id.slice(skillIdPrefix.length));
        else {
          const server = servers.find(s => `mcp:${s.name}` === id);
          if (server && !mcpDisabled) onToggleServer(server.name, !server.enabled);
        }
      }}
      disabled={disabled}
      choices={[...skillChoices, ...serverChoices]}
      groups={{
        label: t("input.skillsAndMcp"), all: t("input.filterAll"),
        options: [{ id: "skill", label: t("input.filterSkills") }, { id: "mcp", label: "MCP" }],
      }}
    />
  );
}
