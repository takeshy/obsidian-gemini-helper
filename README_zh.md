# Gemini Helper for Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

**免费开源的** Obsidian AI 助手，提供由 Google Gemini 驱动的 **聊天**、**工作流自动化** 和 **RAG** 功能。

> **本插件完全免费。** 您只需要从 [ai.google.dev](https://ai.google.dev) 获取 Google Gemini API 密钥（免费或付费）。

## 主要特性

- **AI 聊天** - 流式响应、文件附件、仓库操作、斜杠命令
- **用量追踪** - 显示每次聊天和工作流运行的 API token 数与预估费用
- **Agent Skills** - 可用技能扩展聊天；内置了 Obsidian Markdown、Canvas、Bases 和 Dashboard 技能
- **外部技能** - 从官方 `takeshy/llm-hub-skills` 仓库安装受版本管理的技能
- **工作流构建器** - 使用可视化节点编辑器和 24 种节点类型自动化多步骤任务
- **MCP 支持** - 在工作流中使用 MCP 工具，并在 Obsidian 内渲染 MCP UI 资源
- **RAG** - 检索增强生成，在您的仓库中进行智能搜索
- **OKF 知识来源** - 将 Open Knowledge Format 捆绑包添加为简洁的聊天知识
- **[本体](#本体)** - 在聊天中应用规则，在本地运行已保存的测试
- **AI 文件夹访问** - 当您不希望 AI 访问整个仓库时，限制 AI 可自动读取的文件夹
- **加密与 Secret Manager** - 加密聊天历史和工作流日志，并从仪表板管理加密密钥
- **编辑历史** - 使用差异视图追踪和恢复 AI 所做的更改
- **仪表板** - 在响应式小组件网格中排列 Bases 视图、文件、阅读批注、网页、时间线、看板和工作流输出

![聊天界面](docs/images/chat.png)

## API 密钥

本插件需要 Google Gemini API 密钥。您可以选择：

| 功能 | 免费 API 密钥 | 付费 API 密钥 |
|---------|--------------|--------------|
| 基础聊天 | ✅ | ✅ |
| 仓库操作 | ✅ | ✅ |
| 网页搜索 | ✅ | ✅ |
| RAG | ✅ (有限制) | ✅ |
| 工作流 | ✅ | ✅ |
| 图像生成 | ❌ | ✅ |
| 模型 | Helium, Flash, Gemma | Helium, Neon, Carbon, Flash, Gemma, Image |
| 费用 | **免费** | 按使用付费 |

### 免费 API 密钥使用技巧

- **速率限制** 按模型计算，每日重置。切换模型可继续使用。
- **RAG 同步** 有限制。每天运行"同步仓库" - 已上传的文件会被跳过。

---

# AI 聊天

AI 聊天功能提供与 Google Gemini 的交互式对话界面，与您的 Obsidian 仓库深度集成。

![聊天中的图像生成](docs/images/chat_image.png)

## 打开聊天
- 点击功能区中的 Gemini 图标
- 命令："Gemini Helper: Open chat"
- 切换："Gemini Helper: Toggle chat / editor"

## 聊天控制
- **Enter** - 发送消息
- **Shift+Enter** - 换行
- **停止按钮** - 停止生成
- **+ 按钮** - 新建聊天
- **历史按钮** - 加载之前的聊天

## 语音输入与朗读

**朗读回复** — 在 Vault 工具菜单中打开「自动朗读回复」。开启时输入框上方会显示一个标签，点击其 ✕ 即可关闭。每条回复气泡上也有喇叭按钮，可随时朗读该条回复或中途停止。朗读速度可在开关正下方调整，也可在设置（设置 → 聊天）中调整（0.5 倍到 5 倍；实际能加速到多少取决于语音，Windows 的语音通常在约 4 倍以上就不再变快）。朗读开启时，系统提示会要求模型用简短的口语作答，而不是 Markdown、标题、列表、代码或网址。

**自动发送语音输入** — 在设置中打开「自动发送语音输入」，当粘贴或输入的文本以发送短语（中文默认为 `发送`，可按语言修改）结尾时自动发送。可配合系统听写、Aqua Voice 等工具使用。

**语音对话** — 安装 [speech-popup](https://github.com/takeshy/speech-popup) 后，发送按钮上方会出现麦克风按钮。它始终只是打开弹窗，因此关掉的弹窗一按即回。对话进行时：

- 说完后从弹窗发送，内容会直接作为提问发送。speech-popup 会为它粘贴的内容加上 `⟦voice-chat⟧` 标记（`show --append`），因此普通的剪贴板粘贴不会被发送，而是留在输入框中；在回复生成期间到达的内容同样留在输入框，不会丢失。
- 回复会被朗读（对话开始时会自动开启朗读），朗读结束约 2.5 秒后弹窗再次打开，避免麦克风录到自己的朗读声。
- 用朗读标签的 ✕ 只关闭朗读时，对话仍会继续：每次回复后弹窗依旧打开，只是不再朗读。
- **结束方式**：不说别的，只说发送短语（默认 `I'm done speaking`）即可。speech-popup 照常关闭，聊天收到一个空回合并将其理解为“我说完了”，完全不需要点击。在空的弹窗中按 Enter、点击标签的 ✕、或打开另一个聊天同样可以结束。
- 结束后弹窗仍然保持打开。之后它粘贴的内容只会去掉标记，文字进入输入框而不发送——需要分几次口述一段长文再自己发送时，就这样用。
- 如果 Obsidian 的 PATH 找不到该应用，请在设置 → 聊天 → 「speech-popup 命令」中填写完整路径。失败时会连同命令和错误内容一起提示。
- 在 Flatpak 版 Obsidian 上，先用 `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian` 授权一次宿主机通道，然后在上面的命令中填写宿主机上的完整路径（例如 `/home/you/.local/bin/speech-popup`）；命令会通过 `flatpak-spawn --host` 执行。Snap 版没有对应的通道，请改用 AppImage 或 Flatpak 版。

[在 YouTube 上观看语音对话演示](https://www.youtube.com/watch?v=w8uyateB-0s)

## 斜杠命令

创建可通过 `/` 触发的可复用提示词模板：

- 使用 `{selection}`（选中文本）和 `{content}`（当前笔记）定义模板
- 可为每个命令单独设置模型和搜索覆盖
- 输入 `/` 查看可用命令

**默认命令：** `/infographic` - 将内容转换为 HTML 信息图

![信息图示例](docs/images/chat_infographic.png)

## @ 提及

输入 `@` 来引用文件和变量：

- `{selection}` - 选中的文本
- `{content}` - 当前笔记内容
- 任意仓库文件 - 浏览并插入（仅路径；AI 通过工具读取内容）

> [!NOTE]
> **`{selection}` 和 `{content}` 的工作原理：** 当您从 Markdown 视图切换到聊天视图时，由于焦点变化，选择通常会被清除。为了保留您的选择，插件会在切换视图时捕获它，并在 Markdown 视图中用背景色高亮显示选中区域。`{selection}` 选项仅在有文本被选中时才会出现在 @ 建议中。
>
> `{selection}` 和 `{content}` 都**故意不在输入区域展开**——由于聊天输入框较小，展开长文本会使输入变得困难。内容会在您发送消息时展开，您可以通过查看聊天中已发送的消息来验证这一点。

> [!NOTE]
> 仓库文件的 @ 提及仅插入文件路径 — AI 通过工具读取内容。

## 文件附件

直接附加文件：图像（PNG、JPEG、GIF、WebP）、PDF、文本文件、音频（MP3、WAV、FLAC、AAC、Opus、OGG）、视频（MP4、WebM、MOV、AVI、MKV）

## 函数调用（仓库操作）

AI 可以使用以下工具与您的仓库交互：

| 工具 | 描述 |
|------|-------------|
| `read_note` | 读取笔记内容 |
| `create_note` | 创建新笔记 |
| `propose_edit` | 带确认对话框的编辑 |
| `propose_delete` | 带确认对话框的删除 |
| `bulk_propose_edit` | 带选择对话框的批量编辑多个文件 |
| `bulk_propose_delete` | 带选择对话框的批量删除多个文件 |
| `search_notes` | 按名称或内容搜索仓库 |
| `list_notes` | 列出文件夹中的笔记 |
| `rename_note` | 重命名/移动笔记 |
| `create_folder` | 创建新文件夹 |
| `list_folders` | 列出仓库中的文件夹 |
| `get_active_note_info` | 获取当前笔记的信息 |
| `get_rag_sync_status` | 检查 RAG 同步状态 |
| `bulk_propose_rename` | 通过选择对话框批量重命名多个文件 |

### Vault 工具模式

点击聊天输入框旁的数据库图标，选择 AI 可以使用的仓库工具。

| 模式 | 描述 | 可用工具 |
|------|------|----------|
| **Vault: 全部** | 完全访问 Vault | 所有工具 |
| **Vault: 无搜索** | 排除搜索工具 | 除 `search_notes`、`list_notes` 外的所有工具 |
| **Vault: 只读** | 防止修改笔记和文件夹 | 搜索和读取 |
| **Vault: 关闭** | 无 Vault 访问 | 无 |

<img src="docs/images/vault.png" width="492" alt="聊天中的仓库访问模式和自动工具选择">

**何时使用各模式：**

- **Vault: 全部** - 通用默认模式。AI 可以读取、写入和搜索您的 vault。
- **Vault: 无搜索** - 当您只想使用 RAG 搜索，或者已经知道目标文件时使用。这可以避免多余的 vault 搜索，节省 token 并提高响应速度。
- **Vault: 关闭** - 当您完全不需要访问 vault 时使用。

> **注意：** RAG、Web Search、Vault 工具和 MCP 都可以通过 Interactions API 同时使用。

### AI 文件夹访问

在 **设置 → 工作区 → AI 可自动访问的文件夹** 中，您可以选择 AI 可自动读取哪些文件夹。当您不希望 AI 读取某些目录，除非您明确附加或引用文件时，请使用此设置。

- 留空表示允许 AI 通过自动 Vault 操作访问整个仓库
- 输入相对于 Vault 的文件夹，例如 `Public` 或 `Shared/Docs`，用逗号分隔
- 根文件夹访问不使用 `/`、`.` 或空路径指定。空值表示不限制文件夹，允许访问整个仓库
- `.` 和 `..` 路径片段会被拒绝
- 此设置限制 Chat 和 AI 命令工作流中的自动 Vault 操作。它不限制 RAG 检索、手动文件附件、MCP 工具、脚本或直接的工作流 note 节点
- 对于 AI 永远不应读取的文件，请使用加密，而不要只依赖文件夹范围

## 安全编辑

当 AI 使用 `propose_edit` 时：
1. 确认对话框会显示建议的更改
2. 点击**应用**将更改写入文件
3. 点击**放弃**取消而不修改文件

> 在您确认之前，更改不会被写入。

## 编辑历史

追踪和恢复对笔记所做的更改：

- **自动追踪** - 所有 AI 编辑（聊天、工作流）和手动更改都会被记录
- **文件菜单访问** - 右键点击 markdown 文件可访问：
  - **快照** - 将当前状态保存为快照
  - **历史** - 打开编辑历史模态框

- **命令面板** - 也可通过"Show edit history"命令访问
- **差异视图** - 使用颜色编码的添加/删除准确显示更改内容
- **恢复** - 一键恢复到任何之前的版本
- **复制** - 将历史版本保存为新文件（默认名称：`{filename}_{datetime}.md`）
- **可调整大小的模态框** - 拖动移动，从角落调整大小

**差异显示：**
- `+` 行存在于旧版本中
- `-` 行是在新版本中添加的

**工作原理：**

编辑历史使用基于快照的方法：

1. **快照创建** - 当文件首次打开或被 AI 修改时，其内容的快照会被保存
2. **差异记录** - 当文件被修改时，新内容与快照之间的差异会作为历史条目记录
3. **快照更新** - 每次修改后，快照会更新为新内容
4. **恢复** - 要恢复到之前的版本，从快照反向应用差异

**何时记录历史：**
- AI 聊天编辑（`propose_edit` 工具）
- 工作流笔记修改（`note` 节点）
- 通过命令手动保存
- 打开文件时如果与快照不同则自动检测

**存储：** 编辑历史存储在内存中，Obsidian 重启时会被清除。持久的版本跟踪由 Obsidian 内置的文件恢复功能覆盖。

![编辑历史模态框](docs/images/edit_history.png)

## RAG

检索增强生成，用于智能仓库搜索：

- **支持的文件** - Markdown、PDF、Office 文档（Doc、Docx、XLS、XLSX、PPTX）
- **内部模式** - 将仓库文件同步到 Google File Search
- **外部模式** - 使用现有的存储 ID
- **增量同步** - 仅上传更改的文件
- **目标文件夹** - 指定要包含的文件夹
- **排除模式** - 使用正则表达式模式排除文件

![RAG 设置](docs/images/setting_rag.png)

## MCP 服务器

MCP（Model Context Protocol）服务器提供额外的工具，扩展 AI 在 Vault 操作之外的能力。

**设置：**

1. 打开插件设置 → **MCP 服务器**部分
2. 点击**添加服务器**
3. 输入服务器名称和 URL
4. 配置可选的认证头信息（JSON 格式）
5. 点击**测试连接**以验证并获取可用工具
6. 保存服务器配置

> **注意：** 保存前必须测试连接。这确保服务器可访问并显示可用工具。

![MCP 服务器设置](docs/images/setting_mcp.png)

**使用 MCP 工具：**

- **在聊天中：** 点击闪光图标旁的 **+**，选择技能和 MCP 服务器。按**全部**、**技能**或 **MCP** 筛选时，已勾选的项目会保留。
- **在工作流中：** 使用 `mcp` 节点调用 MCP 服务器工具。

<img src="docs/images/mcp_skills.png" width="498" alt="带搜索框和类型筛选的技能与 MCP 服务器选择面板">

**工具提示：** 连接测试成功后，可用工具名称会被保存，并在设置和聊天界面中显示以供参考。

### MCP Apps（交互式 UI）

一些 MCP 工具返回交互式 UI，允许您以可视化方式与工具结果进行交互。此功能基于 [MCP Apps 规范](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps)。

**工作原理：**

- 当 MCP 工具在响应元数据中返回 `ui://` 资源 URI 时，插件会获取并渲染 HTML 内容
- UI 在沙盒 iframe 中显示以确保安全（`sandbox="allow-scripts allow-forms"`）
- 交互式应用可以通过 JSON-RPC 桥接调用其他 MCP 工具并更新上下文

**在聊天中：**
- MCP Apps 在助手消息中内联显示，带有展开/折叠按钮
- 点击 ⊕ 展开为全屏，⊖ 折叠

**在工作流中：**
- MCP Apps 在工作流执行期间以模态对话框形式显示
- 工作流会暂停以允许用户交互，然后在关闭模态框后继续

> **安全性：** 所有 MCP App 内容都在具有受限权限的沙盒 iframe 中运行。iframe 无法访问父页面的 DOM、Cookie 或本地存储。仅启用 `allow-scripts` 和 `allow-forms`。

## 代理技能

通过自定义指令、参考资料和可执行工作流扩展 AI 的能力。技能遵循业界标准的代理技能模式（如 [OpenAI Codex](https://github.com/openai/codex) 的 `.codex/skills/`）。

- **内置技能** - 开箱即用的 Obsidian 专属知识（Markdown、Canvas、Bases）。基于 [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)
- **自定义指令** - 通过 `SKILL.md` 文件定义特定领域的行为
- **参考资料** - 在 `references/` 中包含风格指南、模板和检查清单
- **工作流集成** - 技能可以将工作流作为 Function Calling 工具公开
- **外部技能** - 从官方 `takeshy/llm-hub-skills` 仓库安装兼容的技能
- **斜杠命令** - 输入 `/folder-name` 即可立即调用技能并发送
- **选择性激活** - 按对话选择哪些技能处于活动状态
- **情境感知内置技能** - 当打开 Dashboard、Canvas 或 Base 文件时，聊天会自动使用匹配的内置技能，而不是通用的 Markdown 技能
- **可点击的技能标签** - 输入区和助手消息中显示的已激活技能标签可以点击打开对应的 `SKILL.md`（内置技能显示为静态标签）
- **工作流错误恢复** - 如果技能工作流在聊天中失败，失败的工具调用会显示 **打开工作流** 按钮，点击后会打开文件*并*将 Gemini 视图切换到 Workflow / skill 选项卡，您可以立即编辑并重新运行

创建技能的方式与工作流相同 — 选择 **+ New (AI)**，勾选 **"作为代理技能创建"**，然后描述您想要的功能。AI 会同时生成 `SKILL.md` 指令和工作流。若要编辑现有技能，请打开其 `SKILL.md` 并在 Workflow / skill 选项卡中点击 **使用 AI 修改技能** — AI 会同时更新指令正文和引用的工作流。

![外部技能设置](docs/images/external_skill.png)

外部技能从官方仓库导入并复制到您仓库的 `skills/` 文件夹。设置面板会显示可安装的技能、已安装的版本以及每个技能的更新检查。导入的技能使用与在仓库中创建的技能相同的选择器、斜杠命令、引用和工作流执行。

> **有关设置说明和示例，请咨询 Gemini Helper 聊天。内置的 OKF 知识来源包含当前的 Agent Skills 参考文档。**

## OKF 知识来源

Gemini Helper 可以将 Open Knowledge Format (OKF) 捆绑包作为聊天知识读取。在 **设置 → 知识来源** 中启用 **OKF**，然后将其指向仓库相对目录（如 `Knowledge` 或 `.Knowledge`）。

![OKF 设置](docs/images/okf.png)

OKF 最适合用于精心整理的领域上下文：概念、指标、数据集、术语表和操作手册。它会作为简洁的提示上下文注入，而技能仍然是可复用行为、引用和可执行工作流的场所。

Gemini Helper 还内置了一个介绍自身功能的 OKF 捆绑包。聊天可以使用这些内置知识回答有关插件设置、聊天工具、技能、工作流、RAG、OKF、MCP、仪表板、安全性和故障排除的问题，而无需单独配置 OKF 目录。

![OKF 示例](docs/images/okf_sample.png)

> **有关 OKF 结构和限制，请咨询 Gemini Helper 聊天，或浏览英文 OKF 捆绑包 [`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md)。**

## 本体

将[会员折扣示例笔记](docs/examples/member-discount.md)保存到仓库，保留 `type: Ontology` 属性。无需配置 OKF。打开聊天中的 **Knowledge → + → Ontologies**，选择 **Member discount**。点击输入框下方的笔记名称，即可查看根据 JSON-LD 代码块（`jsonld`）生成的关系图。点击 **Edit comments** 可以为整个本体和各个概念添加注释（`rdfs:comment`）。

<img src="docs/images/ontology-graph.png" alt="关系图展示购买者和订单分别需要满足哪些条件才能享受会员折扣" width="544">

对话框会自动从笔记的 `json` 代码块加载测试数据（`individuals`）和预期结果（`expected`）。点击 **Run locally**，即可在本地运行五项测试，无需调用 AI。由于 `orderC` 缺少购买者的累计购买次数，预期结果为 **Unknown**。

<img src="docs/images/ontology-tests.png" alt="五项测试的实际结果与预期结果全部一致" width="544">

打开 **Results and explanations**，展开 `ren` 下的 **Preferred member**。在 **Missing facts** 中可以看到，缺少的是累计购买次数。

<img src="docs/images/ontology-reason.png" alt="会员资格有效，但缺少购买次数，无法判断是否为优待会员" width="544">

选择 **Knowledge → + → Create an ontology → Draft with AI**，即可使用 `ontology` 技能创建独立笔记。描述规则后，通过 **Review and save → Save and use in chat** 保存验证通过的草稿。使用 OKF 时，选择知识包并启用 `okf-ontology` 技能，生成附有来源的规则。将 `ontology.md` 保存在 `index.md` 所在的文件夹中。两种技能都会要求 AI 生成边界值测试和预期结果。测试是可选的，请在保存前确认草稿中已包含这些内容。

---

# 工作流构建器

直接在 Markdown 文件中构建自动化多步骤工作流。**无需编程知识** - 只需用自然语言描述您想要的内容，AI 就会为您创建工作流。

![可视化工作流编辑器](docs/images/visual_workflow.png)

## 运行工作流

**从侧边栏：**
1. 在侧边栏中打开 **Workflow / skill** 标签
2. 打开包含 `workflow` 代码块的文件
3. 从下拉菜单中选择工作流（或选择 **Browse all workflows** 搜索仓库中的所有工作流）
4. 点击**运行**执行
5. 点击**历史**查看过去的运行记录

**从命令面板（Run Workflow）：**

使用"Gemini Helper: Run Workflow"命令从任何位置浏览和执行工作流：

1. 打开命令面板并搜索"Run Workflow"
2. 浏览所有包含工作流代码块的 Vault 文件（`workflows/` 文件夹中的文件优先显示）
3. 预览工作流内容和 AI 生成历史
4. 选择工作流并点击 **Run** 执行

![运行工作流模态框](docs/images/workflow_list.png)

这对于快速运行工作流而无需首先导航到工作流文件非常有用。

![工作流历史](docs/images/workflow_history.png)

## AI 驱动的工作流和技能创建

**您不需要学习 YAML 语法或节点类型。** 只需用自然语言描述您的工作流：

1. 在 Gemini 侧边栏中打开 **Workflow / skill** 标签
2. 从下拉菜单中选择 **+ New (AI)**
3. 描述您想要的内容：*"创建一个工作流，总结选中的笔记并保存到 summaries 文件夹"*
4. 如果要创建代理技能而非独立工作流，请勾选 **"作为代理技能创建"**
5. 选择模型并点击**生成**
6. AI 首先会用自然语言生成**计划** — 检查后点击 **OK** 继续，点击**重新规划**以反馈并重新生成计划，或点击**取消**中止
7. 生成后，AI 会对结果进行**审查**。如果发现问题，您可以选择 **OK**（带确认对话框）、**再修正**（使用审查反馈重新生成）或**取消**。没有问题的审查会自动继续
8. 确认最终预览后工作流会被保存

> **提示：** 在已有工作流的文件上使用下拉菜单中的 **+ New (AI)** 时，输出路径会默认设置为当前文件。生成的工作流将追加到该文件中。

**从任意文件创建工作流：**

当在没有工作流代码块的文件上打开 Workflow / skill 标签时，会显示 **"Create workflow with AI"** 按钮。点击它可以生成新的工作流（默认输出：`workflows/{{name}}.md`）。

**@ 文件引用：**

在描述字段中输入 `@` 以引用文件：
- `@{selection}` - 当前编辑器选择内容
- `@{content}` - 活动笔记内容
- `@path/to/file.md` - Vault 中的任意文件

点击生成时，文件内容会直接嵌入到 AI 请求中。YAML 前置信息会自动移除。

> **提示：** 这对于基于 Vault 中现有的工作流示例或模板创建工作流非常有用。

**文件附件：**

点击附件按钮可以附加文件（图像、PDF、文本文件）到您的工作流生成请求中。这对于向 AI 提供视觉上下文或示例非常有用。

**使用外部 LLM（复制提示词 / 粘贴响应）：**

您可以使用任何外部 LLM（Claude、GPT 等）来生成工作流：

1. 像往常一样填写工作流名称和描述
2. 点击 **Copy Prompt** - 完整提示词将复制到剪贴板
3. 将提示词粘贴到您喜欢的 LLM 中
4. 复制 LLM 的响应
5. 粘贴到出现的**粘贴响应**文本框中
6. 点击**应用**创建工作流

粘贴的响应可以是原始 YAML 或包含 `` ```workflow `` 代码块的完整 Markdown 文档。Markdown 响应将按原样保存，保留 LLM 包含的所有文档。

![使用 AI 创建工作流](docs/images/create_workflow_with_ai.png)

**模态框控制：**

AI 工作流模态框支持拖放定位和从角落调整大小，以提供更好的编辑体验。

**请求历史：**

每个 AI 生成的工作流都会在工作流代码块上方保存历史记录，包括：
- 时间戳和操作（已创建/已修改）
- 您的请求描述
- 引用的文件内容（在可折叠部分中）
**以同样的方式修改现有工作流：**
1. 加载任意工作流
2. 点击 **AI Modify** 按钮（星形图标）
3. 描述更改：*"添加一个步骤将摘要翻译成日语"*
4. 执行相同的计划 → 生成 → 审查流程。您可以对审查结果点击任意次**再修正**；每次再修正都会触发一次新的生成过程和一次新的审查，因此显示的审查始终与最终的 YAML 一致
5. 查看前后 diff
6. 点击**应用更改**进行更新

**使用 AI 修改技能：**

当活动文件为 `SKILL.md` 时，Workflow / skill 标签会显示 **"使用 AI 修改技能"** 按钮，替代（或同时显示）常规的工作流修改按钮。它会一次性编辑整个技能 — 同时编辑 SKILL.md 指令正文*和*引用的工作流文件 — 并保留技能的 frontmatter（name、description、workflows 条目）。

**执行历史引用：**

使用 AI 修改工作流时，您可以引用之前的执行结果来帮助 AI 理解问题：

1. 点击**引用执行历史**按钮
2. 从列表中选择一次执行运行（错误运行会高亮显示）
3. 选择要包含的步骤（错误步骤默认预选）
4. AI 会收到步骤的输入/输出数据，以了解哪里出了问题

这对于调试工作流特别有用 - 您可以告诉 AI"修复步骤 2 中的错误"，它会准确地看到是什么输入导致了失败。

**请求历史：**

重新生成工作流时（在预览中点击"否"），会话中所有之前的请求都会传递给 AI。这有助于 AI 理解您在多次迭代中修改的完整上下文。

**手动工作流编辑：**

使用拖放界面在可视化节点编辑器中直接编辑工作流。

![手动工作流编辑](docs/images/modify_workflow_manual.png)

**从文件重新加载：**
- 从下拉菜单中选择 **Reload from file** 以从 markdown 文件重新导入工作流

## 快速入门（手动）

您也可以手动编写工作流。在任意 Markdown 文件中添加工作流代码块：

````markdown
```workflow
name: Quick Summary
nodes:
  - id: input
    type: dialog
    title: Enter topic
    inputTitle: Topic
    saveTo: topic
  - id: generate
    type: command
    prompt: "Write a brief summary about {{topic.input}}"
    saveTo: result
  - id: save
    type: note
    path: "summaries/{{topic.input}}.md"
    content: "{{result}}"
    mode: create
```
````

在 Gemini 侧边栏中打开 **Workflow / skill** 标签来运行它。

## 可用节点类型

24 种节点类型可用于构建工作流：

| 类别 | 节点 |
|----------|-------|
| 变量 | `variable`, `set` |
| 控制 | `if`, `while` |
| LLM | `command` |
| 数据 | `http`, `json`, `script` |
| 笔记 | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| 文件 | `file-explorer`, `file-save` |
| 提示 | `prompt-file`, `prompt-selection`, `dialog` |
| 组合 | `workflow` |
| RAG | `rag-sync` |
| 外部 | `mcp`, `obsidian-command` |
| 实用工具 | `sleep` |

> **有关详细的节点规范和示例，请咨询 Gemini Helper 聊天。内置的 OKF 知识来源包含当前的工作流参考文档。**

## 快捷键模式

分配键盘快捷键以即时运行工作流：

1. 在工作流中添加 `name:` 字段
2. 打开工作流文件并从下拉菜单中选择工作流
3. 点击工作流面板页脚中的键盘图标（⌨️）
4. 前往设置 → 快捷键 → 搜索"Workflow: [您的工作流名称]"
5. 分配快捷键（例如 `Ctrl+Shift+T`）

通过快捷键触发时：
- `prompt-file` 自动使用当前文件（无对话框）
- `prompt-selection` 使用当前选择，如果没有选择则使用完整文件内容

## 事件触发器

工作流可以由 Obsidian 事件自动触发：

![事件触发器设置](docs/images/event_setting.png)

| 事件 | 描述 |
|-------|-------------|
| File Created | 创建新文件时触发 |
| File Modified | 保存文件时触发（5秒防抖） |
| File Deleted | 删除文件时触发 |
| File Renamed | 重命名文件时触发 |
| File Opened | 打开文件时触发 |

**事件触发器设置：**
1. 在工作流中添加 `name:` 字段
2. 打开工作流文件并从下拉菜单中选择工作流
3. 点击工作流面板页脚中的闪电图标（⚡）
4. 选择哪些事件应触发工作流
5. 可选择添加文件模式过滤器

**文件模式示例：**
- `**/*.md` - 任意文件夹中的所有 Markdown 文件
- `journal/*.md` - 仅 journal 文件夹中的 Markdown 文件
- `*.md` - 仅根文件夹中的 Markdown 文件
- `**/{daily,weekly}/*.md` - daily 或 weekly 文件夹中的文件
- `projects/[a-z]*.md` - 以小写字母开头的文件

**事件变量：** 当由事件触发时，以下变量会自动设置：

| 变量 | 描述 |
|----------|-------------|
| `_eventType` | 事件类型：`create`、`modify`、`delete`、`rename`、`file-open` |
| `_eventFilePath` | 受影响文件的路径 |
| `_eventFile` | 包含文件信息的 JSON（path、basename、name、extension） |
| `_eventFileContent` | 文件内容（用于 create/modify/file-open 事件） |
| `_eventOldPath` | 之前的路径（仅用于 rename 事件） |

> **注意：** `prompt-file` 和 `prompt-selection` 节点在由事件触发时会自动使用事件文件。`prompt-selection` 使用整个文件内容作为选择。

---

# 仪表板

请启用独立的 [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub) 插件来使用这些功能。

用响应式小组件网格构建你的个人**主页/概览页**。仪表板是一个 `.dashboard` 文件，它将 **Bases 视图**、**文件**、**阅读批注**、**网页**、**时间线**、**工作流输出**和**看板**排列在可拖拽和调整大小的网格中——像打开任何笔记一样打开它，即可看到实时可编辑的面板。

![仪表板](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-overview.png)

**创建仪表板：**
- 命令：**“Gemini Helper: 创建仪表板”** — 在 `Dashboards/` 下创建一个新面板并打开它
- 或在聊天中请求 AI（内置的 **dashboard** 智能体技能会为你创建 `.dashboard` 文件以及作为其基础的 `.base` 文件）

**编辑：** 仪表板不再需要单独的编辑模式。拖动小组件即可移动，拖动右下角的手柄可调整大小，点击每个小组件上的齿轮图标进行设置，并使用工具栏中的 **+ 添加小组件** 添加更多小组件。每个小组件还有一个最大化按钮；点击后只显示该小组件，点击还原图标即可返回正常网格视图。所有编辑都会自动保存。

![排列小组件](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-arrange.gif)

## 小组件类型

点击 **+ 添加小组件** 以选择类型：

| 小组件 | 显示 | 主要配置 |
|--------|-------|------------|
| **Base** | 通过 Obsidian 原生 Bases UI（表格 / 卡片 / 列表）显示 `.base` 文件的命名视图 | `base` 路径、`view` 名称 |
| **File** | 内联渲染仓库文件：Markdown/文本/HTML、图片、PDF、EPUB，以及带打开按钮的其他文件 | `path`, `showHeader` |
| **Web Embed** | iframe 中的网页，可显示可选标题栏和浏览器打开按钮 | `url`, `showHeader` |
| **Workflow** | 以无头方式运行工作流并将其输出渲染为 Markdown 或 HTML | `workflow` 路径、`output`、`refreshInterval` |
| **Kanban** | 将笔记显示为可拖拽的卡片，按状态列分组 | 可选 `.kanban` 文件、`tag`/`folder` 筛选、`statusProperty`、`columns`、`displayFields` |
| **Secret Manager** | 创建、搜索、查看、编辑和复制仓库中的加密密钥 | 包含 `.encrypted` 文件的可选文件夹 |
| **Timeline** | 带标签、图片附件、置顶、筛选、长帖折叠和 AI 辅助草稿改写的日期短帖 | `name`, `latestCount`, 折叠限制 |
| **MemoList** | `Dashboards/Memos/` 下 File 小组件阅读批注文件的索引 | 无 |

**File** 小组件是笔记和文档的阅读界面。Markdown/文本/HTML 文件会内联渲染，图片会直接显示，PDF/EPUB 则使用连续阅读视图。选中文本后右键可选择**复制**、**询问 AI** 或**添加到批注**。批注与仪表板数据一起存储在 `Dashboards/Memos/` 下，会尽可能保留指向引用文本的链接，并可以在批注面板中编辑或删除。点击某条批注引用会跳转回原文位置；批注面板打开时，文档中会高亮显示对应的批注范围。

![File 小组件批注](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-memos.gif)

**MemoList** 小组件列出整个仪表板中的批注文件。点击某一行不会跳转离开当前页面，而是将该小组件最大化，并打开所选文件及其批注面板。还原小组件即可返回 MemoList。

**Base** 和 **Workflow** 小组件包含 **用 AI 创建** 按钮，可在不离开设置面板的情况下创建作为基础的 `.base` 文件或工作流。Base 小组件还可以创建/选择 `.base` 文件，并直接在仪表板设置面板中编辑所选视图的显示类型、顺序、排序、限制、筛选器、卡片图片、列表缩进和原始 YAML。对于 AI 编辑，应用前会以 diff 显示建议的 `.base` 更改。

## 时间线

直接在仪表板上记录带日期的短帖。Timeline 小组件支持快速文本输入、图片附件、筛选、置顶帖子、内联编辑、长帖折叠以及 AI 辅助改写。

在新帖编辑器或内联编辑器中使用 **用 AI 编辑**，无需离开仪表板即可改写草稿：

## 看板

将笔记变成拖放式看板。卡片是匹配 **标签** 和/或 **文件夹** 筛选的笔记，按 frontmatter 中的 **状态属性** 分组到各列。将卡片拖到另一列即可更新该笔记的状态——直接写回笔记的 frontmatter。看板可直接在仪表板上完全交互。

看板定义会保存为 `Dashboards/Kanbans/` 下可复用的 `.kanban` YAML 文件。已有的内联定义会自动迁移到那里。多个仪表板可以共享同一定义；卡片顺序仍由每个仪表板小组件单独保存。

- **标题与新建** — 顶部显示可选的看板标题（当一个仪表板包含多个看板时很有用）以及 **新建** 按钮。新建按钮会打开一个对话框，用于输入标题并选择一列，然后创建一条已匹配看板筛选条件（文件夹、标签、状态）的笔记。
- **预览与打开** — 点击卡片可在对话框中预览其笔记；对话框中的打开图标会在新标签页中打开该笔记。
- **列** — 带颜色区分且完全可配置；可选的“未指定”列会收集状态与任何列都不匹配的卡片。
- **手动顺序** — 在列内上下拖动卡片，为该看板保存自定义顺序。
- **显示字段** — 列出额外的 frontmatter 属性（例如 `priority`、`due`），显示在每张卡片标题下方。

通过小组件设置进行全部配置：

## Secret Manager

Secret Manager 将每个值保存为仓库中独立的 `.encrypted` 文件。请先在**设置 → 加密**中配置密码；无需启用聊天或工作流日志的加密开关。

- 在可选的根文件夹（默认为 `Secrets`）中创建和整理密钥。
- 无需解密秘密值，即可按文件名、说明或公开元数据搜索。
- 解锁后可查看、编辑或复制值；密码会在当前会话中缓存。
- 可在详情对话框中编辑值、说明和公开元数据；文件会保持加密。
- 明文值仅在解锁时存在于内存中，绝不会以未加密形式保存到仓库。

> [!WARNING]
> 名称、说明、公开元数据和仓库路径存储在密文之外。密码和令牌只能填写在秘密值中。

> [!NOTE]
> **工作流小组件从缓存读取，而非实时运行。** 工作流小组件仅在以下情况运行：点击**运行**按钮、配置编辑器的测试运行，或在打开时缓存结果早于**自动刷新间隔**（分钟；`0` = 仅手动）时运行一次。结果作为普通仓库文件存储在 `Dashboards/Data/<encoded dashboard path>.json` 下，因此会像其他文件一样同步/版本管理，并包含在 push/pull 工作流中。工作流必须将其 Markdown/HTML 输出存储在一个变量中（默认 `result`）。

> **有关 `.dashboard` 文件格式、YAML 架构以及 AI 生成提示，请咨询 Gemini Helper 聊天。内置的 OKF 知识来源包含当前的仪表板参考文档。**

---

# 通用设置

## 支持的模型

### 付费计划
| 模型 | 描述 |
|-------|-------------|
| Gemini Helium | 默认模型 |
| Gemini 4 Carbon | 深度推理 |
| Gemini 4 Neon | 快速推理 |
| Gemini 3.8 Flash | 快速响应 |
| Gemini 3.5 Flash Lite | 低成本模型 |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | 图像生成和编辑 |
| Gemini Nano Banana 2.1 | 图像生成和编辑 |
| Gemini 3.1 Flash Lite (Image) | 最高 1K 图像生成 |

> **Thinking 模式：** 对于支持的 Gemini 模型，可在模型选择器旁边的下拉框中选择思考级别（`default` / `minimal` / `low` / `medium` / `high`）。`default` 表示交由 Gemini API 决定。Gemma 4 和图像模型没有思考选择器。该设置按模型记忆，消息中的关键词不再自动更改思考级别。

### 免费计划
| 模型 | 仓库操作 |
|-------|------------------|
| Gemini Helium | ✅ |
| Gemini 3.8 Flash | ✅ |
| Gemini 3.5 Flash Lite | ✅ |
| Gemma 4 (31B, 26B A4B MoE) | ✅ |

## 安装

### 社区插件（推荐）
1. 打开 Obsidian 的 **设置 → 社区插件**
2. 选择 **浏览**
3. 搜索 `Gemini Helper`
4. 安装并启用插件

### BRAT
如果您想直接从此仓库测试 beta 版本，请使用 BRAT。

1. 安装 [BRAT](https://github.com/TfTHacker/obsidian42-brat) 插件
2. 打开 BRAT 设置 → "Add Beta plugin"
3. 输入：`https://github.com/takeshy/obsidian-gemini-helper`
4. 在社区插件设置中启用该插件

### 手动安装
1. 从 releases 下载 `main.js`、`manifest.json`、`styles.css`
2. 在 `.obsidian/plugins/` 中创建 `gemini-helper` 文件夹
3. 复制文件并在 Obsidian 设置中启用

### 从源码构建
```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## 配置

### API 设置
1. 从 [ai.google.dev](https://ai.google.dev) 获取 API 密钥
2. 在插件设置中输入
3. 选择 API 计划（免费/付费）

![基础设置](docs/images/setting_basic.png)

### 工作区设置
- **系统提示词** - 额外的 AI 指令
- **工具限制** - 控制函数调用限制
- **AI 可自动访问的文件夹** - 自动 AI Vault 访问的可选文件夹白名单。留空表示允许整个仓库；对于 AI 永远不应读取的文件，请使用加密

![工具限制](docs/images/setting_tool_history.png)

### 加密

设置用于保护聊天历史、工作流日志、单个加密文件和 Secret Manager 的加密密钥。

**设置步骤：**

1. 在插件设置中设置密码（使用公钥加密安全存储）

![加密初始设置](docs/images/setting_initial_encryption.png)

2. 设置后，为每种日志类型切换加密：
   - **加密 AI 聊天历史** - 加密聊天对话文件
   - **加密工作流执行日志** - 加密工作流历史文件

![加密设置](docs/images/setting_encryption.png)

每个日志设置都可独立启用或禁用。加密文件编辑器和 Secret Manager 只需完成初始密码与密钥设置。

**功能：**
- **独立控制** - 选择要加密的日志（聊天、工作流或两者）
- **自动加密** - 根据设置，新文件在保存时加密
- **密码缓存** - 每个会话只需输入一次密码
- **专用查看器** - 加密文件在带预览的安全编辑器中打开
- **可搜索元数据** - 无需解密文件即可添加可选说明和明确公开的键值元数据
- **解密选项** - 需要时可从单个文件移除加密

**工作原理：**

```
【设置 - 设置密码时仅一次】
密码 → 生成密钥对（RSA） → 加密私钥 → 存储在设置中

【加密 - 每个文件】
文件内容 → 用新 AES 密钥加密 → 用公钥加密 AES 密钥
→ 保存到文件：加密数据 + 加密私钥（从设置复制） + salt

【解密】
密码 + salt → 恢复私钥 → 解密 AES 密钥 → 解密文件内容
```

- 密钥对只生成一次（RSA 生成较慢），AES 密钥为每个文件生成
- 每个文件存储：加密内容 + 加密私钥（从设置复制） + salt
- 文件是自包含的 — 仅需密码即可解密，无需插件依赖

<details>
<summary>Python 解密脚本（点击展开）</summary>

```python
#!/usr/bin/env python3
"""无需插件解密 Gemini Helper 加密文件"""
import base64, sys, re, getpass
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.asymmetric import padding

def decrypt_file(filepath: str, password: str) -> str:
    with open(filepath, 'r') as f:
        content = f.read()

    match = re.match(r'^---\n([\s\S]*?)\n---\n([\s\S]*)$', content)
    if not match:
        raise ValueError("无效的加密文件格式")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("frontmatter 中缺少 key 或 salt")

    enc_private_key = base64.b64decode(key_match.group(1).strip())
    salt = base64.b64decode(salt_match.group(1).strip())
    data = base64.b64decode(encrypted_data.strip())

    kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=100000)
    derived_key = kdf.derive(password.encode())

    iv, enc_priv = enc_private_key[:12], enc_private_key[12:]
    private_key_pem = AESGCM(derived_key).decrypt(iv, enc_priv, None)
    private_key = serialization.load_der_private_key(base64.b64decode(private_key_pem), None)

    key_len = (data[0] << 8) | data[1]
    enc_aes_key = data[2:2+key_len]
    content_iv = data[2+key_len:2+key_len+12]
    enc_content = data[2+key_len+12:]

    aes_key = private_key.decrypt(enc_aes_key, padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()), algorithm=hashes.SHA256(), label=None))

    return AESGCM(aes_key).decrypt(content_iv, enc_content, None).decode('utf-8')

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(f"用法: {sys.argv[0]} <加密文件>")
        sys.exit(1)
    password = getpass.getpass("密码: ")
    print(decrypt_file(sys.argv[1], password))
```

需要: `pip install cryptography`

</details>

> **警告：** 如果您忘记密码，加密文件将无法恢复。请妥善保管您的密码。

> **提示：** 要一次性加密目录中的所有文件，请使用工作流。请咨询 Gemini Helper 聊天获取当前的 `obsidian-command` 工作流示例。

![文件加密工作流](docs/images/enc.png)

**安全优势：**
- **受 AI 聊天保护** - 加密文件无法被 AI 仓库操作（`read_note` 工具）读取。这可以保护 API 密钥等敏感数据在聊天过程中不会意外泄露。
- **工作流通过密码访问** - 工作流可以使用 `note-read` 节点读取加密文件。访问时会弹出密码对话框，密码会在会话期间缓存。
- **安全存储机密** - 无需在工作流中直接写入 API 密钥，而是将其存储在加密文件中。工作流在密码验证后运行时读取密钥。

### 斜杠命令
- 定义通过 `/` 触发的自定义提示词模板
- 可为每个命令单独设置模型和搜索

![斜杠命令](docs/images/setting_slash_command.png)

## 系统要求

- Obsidian v0.15.0+
- Google AI API 密钥
- 支持桌面端和移动端

## 隐私

**本地存储的数据：**
- API 密钥（存储在 Obsidian 设置中）
- 聊天历史（Markdown 文件，可选加密）
- 工作流执行历史（可选加密）
- 加密密钥（私钥使用您的密码加密）

**发送到 Google 的数据：**
- 所有聊天消息和文件附件都会发送到 Google Gemini API 进行处理
- 启用 RAG 时，仓库文件会上传到 Google File Search
- 启用网页搜索时，查询会发送到 Google 搜索

**发送到第三方服务的数据：**
- 工作流 `http` 节点可以向工作流中指定的任何 URL 发送数据

**MCP 服务器（可选）：**
- MCP（模型上下文协议）服务器可以在插件设置中为工作流 `mcp` 节点配置
- MCP 服务器是提供额外工具和功能的外部服务

**安全注意事项：**
- 运行前请审查工作流 - `http` 节点可以将仓库数据传输到外部端点
- 工作流 `note` 节点在写入文件前会显示确认对话框（默认行为）
- 设置 `confirmEdits: false` 的斜杠命令将自动应用文件编辑，不显示应用/放弃按钮
- 敏感凭据：不要将 API 密钥或令牌直接存储在工作流 YAML 中（`http` 头、`mcp` 设置等）。请将它们存储在加密文件中，并使用 `note-read` 节点在运行时获取。工作流可以通过密码提示读取加密文件。

有关数据保留政策，请参阅 [Google AI 服务条款](https://ai.google.dev/terms)。

## 许可证

MIT

## 链接

- [Gemini API 文档](https://ai.google.dev/docs)
- [Obsidian 插件文档](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## 相关插件

> **从 v1.11.0 起，本插件专注于 Gemini 相关功能。**
> CLI 支持已被移除。已创建新插件 [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub)，支持 CLI 和多种 LLM 提供商（OpenAI、Claude、OpenRouter、Local LLM）。

| 插件 | 说明 |
|------|------|
| obsidian-gemini-helper | 专注于 Gemini（RAG 通过 File Search API） |
| obsidian-llm-hub | 多 LLM 支持，仅限桌面端（RAG 通过 Embedding，支持 gemini-embedding-2-preview） |
| obsidian-local-llm-hub | 仅限本地 LLM（RAG 仅通过本地 Embedding） |

## 支持

如果您觉得这个插件有用，请考虑请我喝杯咖啡！

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)
