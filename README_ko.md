# Gemini Helper for Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

Google Gemini 기반의 **Chat**, **Workflow 자동화**, **RAG** 기능을 제공하는 **무료 오픈소스** Obsidian AI 어시스턴트입니다.

> **이 플러그인은 완전히 무료입니다.** [ai.google.dev](https://ai.google.dev)에서 Google Gemini API 키(무료 또는 유료)만 있으면 됩니다.

## 주요 기능

- **AI Chat** - 스트리밍 응답, 파일 첨부, vault 작업, 슬래시 명령어
- **사용량 추적** - 각 채팅과 워크플로우 실행의 API 토큰 수와 예상 비용 표시
- **에이전트 스킬** - 스킬로 채팅을 확장할 수 있으며, Obsidian Markdown, Canvas, Bases, Dashboard 스킬이 기본 제공됩니다
- **외부 스킬** - 공식 `takeshy/llm-hub-skills` 저장소에서 버전 관리되는 스킬을 설치
- **Workflow Builder** - 비주얼 노드 편집기와 24개 노드 유형으로 다단계 작업 자동화
- **MCP 지원** - 워크플로우에서 MCP 도구를 사용하고 MCP UI 리소스를 Obsidian 안에서 렌더링
- **RAG** - vault 전체에서 지능적 검색을 위한 검색 증강 생성
- **OKF 지식 소스** - Open Knowledge Format 번들을 간결한 채팅 지식으로 추가
- **[온톨로지](#온톨로지)** - 채팅에서 규칙을 적용하고 저장한 테스트를 기기에서 실행
- **AI 폴더 접근** - AI가 vault 전체를 자동으로 읽지 않도록, 자동 접근 가능한 폴더를 제한
- **암호화 및 Secret Manager** - 채팅 기록과 워크플로우 로그를 암호화하고 대시보드에서 암호화된 비밀을 관리
- **Edit History** - AI가 만든 변경 사항을 diff 뷰로 추적하고 복원
- **대시보드** - Bases 뷰, 파일, 읽기 메모, 웹 페이지, 타임라인, 칸반 보드, 워크플로 출력을 반응형 위젯 그리드에 배치

![Chat Interface](docs/images/chat.png)

## API 키

이 플러그인은 Google Gemini API 키가 필요합니다. 다음 중 선택할 수 있습니다:

| 기능 | 무료 API 키 | 유료 API 키 |
|---------|--------------|--------------|
| 기본 채팅 | ✅ | ✅ |
| Vault 작업 | ✅ | ✅ |
| Web Search | ✅ | ✅ |
| RAG | ✅ (제한적) | ✅ |
| Workflow | ✅ | ✅ |
| Image Generation | ❌ | ✅ |
| 모델 | Helium, Flash, Gemma | Helium, Neon, Carbon, Flash, Gemma, Image |
| 비용 | **무료** | 사용량에 따라 과금 |

### 무료 API 키 팁

- **Rate limit**은 모델별로 적용되며 매일 초기화됩니다. 모델을 전환하여 계속 작업할 수 있습니다.
- **RAG 동기화**는 제한이 있습니다. 매일 "Sync Vault"를 실행하세요 - 이미 업로드된 파일은 건너뜁니다.

---

# AI Chat

AI Chat 기능은 Obsidian vault와 통합된 Google Gemini와의 대화형 인터페이스를 제공합니다.

![채팅에서 이미지 생성](docs/images/chat_image.png)

## 채팅 열기
- 리본에서 Gemini 아이콘 클릭
- 명령어: "Gemini Helper: Open chat"
- 토글: "Gemini Helper: Toggle chat / editor"

## 채팅 컨트롤
- **Enter** - 메시지 전송
- **Shift+Enter** - 새 줄
- **Stop 버튼** - 생성 중지
- **+ 버튼** - 새 채팅
- **History 버튼** - 이전 채팅 불러오기

## 음성 입력과 읽어 주기

**응답 읽어 주기** — Vault 도구 메뉴에서 *응답 자동으로 읽기*를 켭니다. 켜져 있는 동안에는 입력창 위에 칩이 표시되고, 칩의 ✕로 끌 수 있습니다. 각 응답 말풍선에도 스피커 버튼이 있어 그 응답만 읽거나 도중에 멈출 수 있습니다. 읽기 속도는 스위치 바로 아래에서도, 설정(설정 → 채팅)에서도 바꿀 수 있습니다(0.5배~5배. 실제로 얼마나 빨라지는지는 음성에 따라 다르며, Windows 음성은 대체로 4배를 넘으면 더 빨라지지 않습니다). 읽어 주는 동안에는 Markdown·제목·목록·코드·URL 대신 짧게 말하듯 답하도록 시스템 프롬프트가 모델에 지시합니다.

**받아쓴 문장 자동 전송** — 설정에서 *음성 입력 자동 전송*을 켜면, 붙여넣거나 입력된 텍스트가 전송 문구(한국어 기본값 `전송해 줘`, 언어별로 변경 가능)로 끝날 때 전송합니다. OS 받아쓰기, Aqua Voice 등에서 사용할 수 있습니다.

**음성 대화** — [speech-popup](https://github.com/takeshy/speech-popup)을 설치하면 전송 버튼 위에 마이크 버튼이 나타납니다. 이 버튼은 항상 팝업을 열기만 하므로, 팝업을 닫았어도 한 번만 누르면 됩니다. 대화 중에는:

- 말한 뒤 팝업에서 보내면 그대로 질문으로 전송됩니다. speech-popup이 붙여넣는 내용에 `⟦voice-chat⟧` 표시를 남기므로(`show --append`), 일반 클립보드 붙여넣기는 전송되지 않고 입력창에 남습니다. 응답을 생성하는 중에 도착한 경우에도 입력창에 남아 사라지지 않습니다.
- 응답은 읽어 주며(대화 시작 시 읽기가 켜집니다), 읽기가 끝난 뒤 약 2.5초 후에 팝업이 다시 열립니다. 자신의 음성이 마이크에 다시 녹음되지 않도록 하는 간격입니다.
- 읽기 칩의 ✕로 읽기만 꺼도 대화는 계속됩니다(응답마다 팝업은 열립니다).
- **종료**는 다른 말을 하지 않고 전송 문구(기본값 `I'm done speaking`)만 말하면 됩니다. speech-popup은 평소처럼 닫히고, 채팅은 빈 차례를 "말이 끝났다"로 받아들이므로 클릭이 필요 없습니다. 팝업에서 아무 말 없이 Enter, 칩의 ✕, 다른 채팅 열기로도 종료됩니다.
- 종료해도 팝업은 열린 채로 남습니다. 그 뒤에 붙여넣은 문장은 표시만 제거되어 입력창에 들어가고 전송되지 않습니다. 긴 문장을 여러 번에 나눠 말한 뒤 직접 보낼 때 이렇게 씁니다.
- Obsidian의 PATH에서 앱을 찾지 못하면 설정 → 채팅 → *speech-popup 명령*에 전체 경로를 입력하세요. 실패하면 명령과 오류 내용이 알림으로 표시됩니다.
- Flatpak 버전 Obsidian에서는 먼저 `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian`으로 호스트 포털을 한 번 허용하고, 위 명령 칸에 호스트의 전체 경로(예: `/home/you/.local/bin/speech-popup`)를 입력하세요. 명령은 `flatpak-spawn --host`를 거쳐 실행됩니다. Snap에는 해당하는 포털이 없으니 AppImage나 Flatpak을 사용하세요.

[음성 대화 데모를 YouTube에서 보기](https://www.youtube.com/watch?v=w8uyateB-0s)

## 슬래시 명령어

`/`로 시작하는 재사용 가능한 프롬프트 템플릿을 만들 수 있습니다:

- `{selection}` (선택된 텍스트) 및 `{content}` (활성 노트)로 템플릿 정의
- 명령어별로 모델 및 검색 설정 재정의 가능
- `/`를 입력하면 사용 가능한 명령어 목록 표시

**기본 제공:** `/infographic` - 콘텐츠를 HTML 인포그래픽으로 변환

![Infographic Example](docs/images/chat_infographic.png)

## @ 멘션

`@`를 입력하여 파일과 변수를 참조할 수 있습니다:

- `{selection}` - 선택된 텍스트
- `{content}` - 활성 노트 내용
- 모든 vault 파일 - 탐색 및 삽입 (경로만 삽입; AI가 도구를 통해 내용 읽기)

> [!NOTE]
> **`{selection}`과 `{content}` 작동 방식:** Markdown View에서 Chat View로 전환할 때, 포커스 변경으로 인해 선택이 해제됩니다. 선택을 유지하기 위해 플러그인은 뷰 전환 시 선택 내용을 캡처하고 Markdown View에서 선택된 영역을 배경색으로 강조 표시합니다. `{selection}` 옵션은 텍스트가 선택된 경우에만 @ 제안에 표시됩니다.
>
> `{selection}`과 `{content}` 모두 입력 영역에서는 의도적으로 **확장되지 않습니다**—채팅 입력창이 좁기 때문에 긴 텍스트를 확장하면 입력이 어려워집니다. 메시지를 보낼 때 내용이 확장되며, 채팅에서 보낸 메시지를 확인하면 이를 확인할 수 있습니다.

> [!NOTE]
> Vault 파일 @멘션은 파일 경로만 삽입하며 AI가 도구를 통해 내용을 읽습니다.

## 파일 첨부

파일을 직접 첨부할 수 있습니다: 이미지(PNG, JPEG, GIF, WebP), PDF, 텍스트 파일, 오디오(MP3, WAV, FLAC, AAC, Opus, OGG), 비디오(MP4, WebM, MOV, AVI, MKV)

## Function Calling (Vault 작업)

AI는 다음 도구를 사용하여 vault와 상호작용할 수 있습니다:

| 도구 | 설명 |
|------|-------------|
| `read_note` | 노트 내용 읽기 |
| `create_note` | 새 노트 생성 |
| `propose_edit` | 확인 대화상자와 함께 편집 |
| `propose_delete` | 확인 대화상자와 함께 삭제 |
| `bulk_propose_edit` | 선택 대화상자로 여러 파일 일괄 편집 |
| `bulk_propose_delete` | 선택 대화상자로 여러 파일 일괄 삭제 |
| `search_notes` | 이름 또는 내용으로 vault 검색 |
| `list_notes` | 폴더 내 노트 목록 |
| `rename_note` | 노트 이름 변경/이동 |
| `create_folder` | 새 폴더 생성 |
| `list_folders` | vault 내 폴더 목록 |
| `get_active_note_info` | 활성 노트 정보 가져오기 |
| `get_rag_sync_status` | RAG 동기화 상태 확인 |
| `bulk_propose_rename` | 선택 대화상자를 사용한 여러 파일 일괄 이름 변경 |

### Vault 도구 모드

채팅 입력란 옆의 데이터베이스 아이콘을 눌러 AI가 사용할 Vault 도구를 선택합니다.

| 모드 | 설명 | 사용 가능한 도구 |
|------|------|------------------|
| **Vault: 전체** | 전체 Vault 접근 | 모든 도구 |
| **Vault: 검색 제외** | 검색 도구 제외 | `search_notes`, `list_notes` 제외 전체 |
| **Vault: 읽기 전용** | 노트 및 폴더 변경 방지 | 검색 및 읽기 |
| **Vault: 끄기** | Vault 접근 없음 | 없음 |

<img src="docs/images/vault.png" width="492" alt="채팅의 Vault 접근 모드 및 자동 도구 선택 메뉴">

**각 모드 사용 시기:**

- **Vault: 전체** - 일반 사용을 위한 기본 모드입니다. AI가 vault를 읽고, 쓰고, 검색할 수 있습니다.
- **Vault: 검색 제외** - RAG로만 검색하고 싶거나, 이미 대상 파일을 알고 있을 때 사용합니다. 중복 vault 검색을 피하여 토큰을 절약하고 응답 시간을 개선합니다.
- **Vault: 끄기** - vault 접근이 전혀 필요 없을 때 사용합니다.

> **참고:** RAG, Web Search, Vault 도구, MCP는 모두 Interactions API를 통해 동시에 사용할 수 있습니다.

### AI 폴더 접근

**설정 → 워크스페이스 → AI가 자동으로 접근할 수 있는 폴더**에서 AI가 자동으로 읽을 수 있는 폴더를 선택할 수 있습니다. 명시적으로 파일을 첨부하거나 참조하지 않는 한 AI가 읽지 않아야 하는 디렉터리가 있을 때 사용하세요.

- 비워 두면 자동 Vault 작업을 통해 전체 vault 접근을 허용합니다
- `Public` 또는 `Shared/Docs` 같은 vault 기준 상대 폴더를 쉼표로 구분해 입력합니다
- 루트 폴더 접근은 `/`, `.`, 빈 경로로 지정하지 않습니다. 빈 값은 폴더 제한 없음, 즉 전체 vault 허용을 의미합니다
- `.` 및 `..` 경로 세그먼트는 거부됩니다
- 이 설정은 Chat 및 AI command workflows의 자동 Vault 작업만 제한합니다. RAG 검색, 수동 파일 첨부, MCP 도구, 스크립트, 직접 workflow note 노드는 제한하지 않습니다
- AI가 절대 읽으면 안 되는 파일에는 폴더 범위에만 의존하지 말고 암호화를 사용하세요

## 안전한 편집

AI가 `propose_edit`을 사용할 때:
1. 확인 대화상자에 제안된 변경 사항이 표시됩니다
2. **Apply**를 클릭하여 파일에 변경 사항 적용
3. **Discard**를 클릭하여 파일 수정 없이 취소

> 변경 사항은 확인하기 전까지 기록되지 않습니다.

## Edit History

노트에 대한 변경 사항을 추적하고 복원합니다:

- **자동 추적** - 모든 AI 편집(채팅, 워크플로우)과 수동 변경 사항이 기록됩니다
- **파일 메뉴 접근** - Markdown 파일을 우클릭하여 접근:
  - **Snapshot** - 현재 상태를 스냅샷으로 저장
  - **History** - 편집 히스토리 모달 열기

- **명령 팔레트** - "Show edit history" 명령어로도 사용 가능
- **Diff 뷰** - 색상으로 구분된 추가/삭제로 정확히 무엇이 변경되었는지 확인
- **복원** - 한 번의 클릭으로 이전 버전으로 되돌리기
- **복사** - 이전 버전을 새 파일로 저장 (기본 이름: `{filename}_{datetime}.md`)
- **크기 조절 가능한 모달** - 드래그하여 이동, 모서리에서 크기 조절

**Diff 표시:**
- `+` 줄은 이전 버전에 있었던 내용
- `-` 줄은 새 버전에 추가된 내용

**작동 방식:**

Edit history는 스냅샷 기반 접근 방식을 사용합니다:

1. **스냅샷 생성** - 파일이 처음 열리거나 AI에 의해 수정될 때 해당 내용의 스냅샷이 저장됩니다
2. **Diff 기록** - 파일이 수정되면 새 내용과 스냅샷 간의 차이가 히스토리 항목으로 기록됩니다
3. **스냅샷 업데이트** - 각 수정 후 스냅샷이 새 내용으로 업데이트됩니다
4. **복원** - 이전 버전으로 복원하려면 스냅샷에서 diff를 역순으로 적용합니다

**히스토리가 기록되는 시점:**
- AI 채팅 편집 (`propose_edit` 도구)
- 워크플로우 노트 수정 (`note` 노드)
- 명령어를 통한 수동 저장
- 파일 열기 시 스냅샷과 다른 경우 자동 감지

**저장:** 편집 기록은 메모리에 저장되며 Obsidian 재시작 시 삭제됩니다. 영구적인 버전 추적은 Obsidian의 내장 파일 복구 기능으로 커버됩니다.

![Edit History Modal](docs/images/edit_history.png)

## RAG

vault의 지능적 검색을 위한 검색 증강 생성:

- **지원 파일** - Markdown, PDF, Office 문서(Doc, Docx, XLS, XLSX, PPTX)
- **Internal 모드** - vault 파일을 Google File Search에 동기화
- **External 모드** - 기존 store ID 사용
- **증분 동기화** - 변경된 파일만 업로드
- **대상 폴더** - 포함할 폴더 지정
- **제외 패턴** - 파일 제외를 위한 정규식 패턴

![RAG Settings](docs/images/setting_rag.png)

## MCP 서버

MCP(Model Context Protocol) 서버는 Vault 작업 이외의 AI 기능을 확장하는 추가 도구를 제공합니다.

**설정:**

1. 플러그인 설정 → **MCP 서버** 섹션 열기
2. **서버 추가** 클릭
3. 서버 이름과 URL 입력
4. 인증을 위한 선택적 헤더 구성 (JSON 형식)
5. **연결 테스트** 클릭하여 확인하고 사용 가능한 도구 가져오기
6. 서버 구성 저장

> **참고:** 저장하기 전에 연결 테스트가 필요합니다. 이를 통해 서버에 접근할 수 있는지 확인하고 사용 가능한 도구를 표시합니다.

![MCP 서버 설정](docs/images/setting_mcp.png)

**MCP 도구 사용:**

- **채팅에서:** 반짝임 아이콘 옆의 **+**를 눌러 스킬과 MCP 서버를 선택합니다. **전체**, **스킬**, **MCP**로 목록을 필터링해도 선택은 유지됩니다.
- **워크플로우에서:** `mcp` 노드를 사용하여 MCP 서버 도구를 호출합니다.

<img src="docs/images/mcp_skills.png" width="498" alt="검색창과 유형 필터가 있는 스킬 및 MCP 서버 선택 창">

**도구 힌트:** 연결 테스트 성공 후 사용 가능한 도구 이름이 저장되어 설정과 채팅 UI 모두에 표시됩니다.

### MCP Apps (인터랙티브 UI)

일부 MCP 도구는 도구 결과와 시각적으로 상호작용할 수 있는 인터랙티브 UI를 반환합니다. 이 기능은 [MCP Apps 사양](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps)을 기반으로 합니다.

**작동 방식:**

- MCP 도구가 응답 메타데이터에서 `ui://` 리소스 URI를 반환하면, 플러그인이 HTML 콘텐츠를 가져와 렌더링합니다
- UI는 보안을 위해 샌드박스된 iframe 내에 표시됩니다 (`sandbox="allow-scripts allow-forms"`)
- 인터랙티브 앱은 JSON-RPC 브릿지를 통해 추가 MCP 도구를 호출하고 컨텍스트를 업데이트할 수 있습니다

**채팅에서:**
- MCP Apps는 어시스턴트 메시지 내에 인라인으로 표시되며 확장/축소 버튼이 있습니다
- ⊕를 클릭하면 전체 화면으로 확장, ⊖를 클릭하면 축소

**워크플로우에서:**
- MCP Apps는 워크플로우 실행 중 모달 대화상자로 표시됩니다
- 워크플로우는 사용자 상호작용을 위해 일시 중지되고, 모달이 닫히면 계속됩니다

> **보안:** 모든 MCP App 콘텐츠는 제한된 권한으로 샌드박스된 iframe 내에서 실행됩니다. iframe은 상위 페이지의 DOM, 쿠키 또는 로컬 스토리지에 접근할 수 없습니다. `allow-scripts`와 `allow-forms`만 활성화됩니다.

## 에이전트 스킬

맞춤 지시, 참조 자료, 실행 가능한 워크플로우로 AI의 기능을 확장합니다. 스킬은 [OpenAI Codex](https://github.com/openai/codex)의 `.codex/skills/` 등 업계 표준 에이전트 스킬 패턴을 따릅니다.

- **빌트인 스킬** - Obsidian 전용 지식(Markdown, Canvas, Bases)이 기본 제공됩니다. [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills) 기반
- **맞춤 지시** - `SKILL.md` 파일로 도메인별 동작 정의
- **참조 자료** - `references/`에 스타일 가이드, 템플릿, 체크리스트 포함
- **워크플로우 통합** - 스킬이 워크플로우를 Function Calling 도구로 노출 가능
- **외부 스킬** - 공식 `takeshy/llm-hub-skills` 저장소에서 호환되는 스킬을 설치
- **슬래시 명령어** - `/folder-name`을 입력하여 스킬을 즉시 실행하고 전송
- **선택적 활성화** - 대화별로 활성화할 스킬 선택
- **컨텍스트 인식 빌트인 스킬** - Dashboard, Canvas, Base 파일이 열려 있으면 채팅은 일반 Markdown 스킬 대신 해당하는 빌트인 스킬을 자동으로 사용합니다
- **클릭 가능한 스킬 칩** - 입력 영역과 어시스턴트 메시지에 표시된 활성 스킬 칩을 클릭하면 해당 `SKILL.md`가 열립니다 (기본 제공 스킬은 정적 레이블로 표시)
- **워크플로우 오류 복구** - 채팅 중 스킬 워크플로우가 실패하면 실패한 도구 호출에 **워크플로우 열기** 버튼이 표시됩니다. 클릭하면 파일이 열리고 Gemini 뷰가 Workflow / skill 탭으로 전환되어 즉시 편집하고 재실행할 수 있습니다

스킬도 워크플로우와 같은 방법으로 만들 수 있습니다 — **+ New (AI)**를 선택하고, **"에이전트 스킬로 만들기"**를 체크한 후 설명을 입력하세요. AI가 `SKILL.md` 지침과 워크플로우를 모두 생성합니다. 기존 스킬을 편집하려면 해당 `SKILL.md`를 열고 Workflow / skill 탭에서 **AI로 스킬 수정**을 클릭하세요. AI가 지침 본문과 참조된 워크플로우를 함께 업데이트합니다.

![외부 스킬 설정](docs/images/external_skill.png)

외부 스킬은 공식 저장소에서 가져와 vault의 `skills/` 폴더로 복사됩니다. 설정 패널에는 설치 가능한 스킬, 설치된 버전, 스킬별 업데이트 확인이 표시됩니다. 가져온 스킬은 vault에서 작성한 스킬과 동일한 선택기, 슬래시 명령, 참조, 워크플로우 실행을 사용합니다.

> **설정 방법과 예제는 Gemini Helper 채팅에 물어보세요. 내장 OKF 지식 소스에 최신 에이전트 스킬 참조 자료가 포함되어 있습니다.**

## OKF 지식 소스

Gemini Helper는 Open Knowledge Format (OKF) 번들을 채팅 지식으로 읽을 수 있습니다. **설정 → 지식 소스**에서 **OKF**를 활성화한 다음, `Knowledge` 또는 `.Knowledge`와 같은 vault 상대 디렉터리를 지정하세요.

![OKF 설정](docs/images/okf.png)

OKF는 엄선된 도메인 컨텍스트(개념, 지표, 데이터셋, 용어집, 플레이북)에 가장 적합합니다. 간결한 프롬프트 컨텍스트로 주입되며, 스킬은 재사용 가능한 동작, 참조, 실행 가능한 워크플로우를 위한 곳으로 남습니다.

Gemini Helper는 자체 기능에 대한 내장 OKF 번들도 제공합니다. 채팅은 별도의 OKF 디렉터리 없이도 이 내장 지식을 사용해 플러그인 설정, 채팅 도구, 스킬, 워크플로우, RAG, OKF, MCP, 대시보드, 보안, 문제 해결에 대한 질문에 답할 수 있습니다.

![OKF 샘플](docs/images/okf_sample.png)

> **OKF 구조와 제한 사항은 Gemini Helper 채팅에 물어보거나 [`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md)의 영어 OKF 번들을 참고하세요.**

## 온톨로지

[회원 할인 예제 노트](docs/examples/member-discount.md)를 `type: Ontology` 속성과 함께 보관함에 저장합니다. OKF 설정 없이 사용할 수 있습니다. 채팅에서 **Knowledge → + → Ontologies**를 열고 **Member discount**를 선택합니다. 입력란 아래의 노트 이름을 클릭하면 JSON-LD 블록(`jsonld`)에서 생성한 관계도가 열립니다. **Edit comments**에서 온톨로지 전체와 개별 개념에 설명(`rdfs:comment`)을 추가할 수 있습니다.

<img src="docs/images/ontology-graph.png" alt="회원 할인을 받기 위해 구매자와 주문이 충족해야 하는 조건을 보여 주는 관계도" width="544">

대화 상자는 노트의 `json` 블록에서 테스트 데이터(`individuals`)와 예상 결과(`expected`)를 자동으로 불러옵니다. **Run locally**를 클릭하면 AI 없이 5건을 테스트합니다. `orderC`는 구매자의 누적 구매 횟수가 없어 예상 결과가 **Unknown**입니다.

<img src="docs/images/ontology-tests.png" alt="테스트 5건 모두 실제 결과와 예상 결과가 일치하는 비교표" width="544">

**Results and explanations**에서 `ren` 아래의 **Preferred member**를 펼칩니다. **Missing facts**에서 누적 구매 횟수가 빠져 있음을 확인할 수 있습니다.

<img src="docs/images/ontology-reason.png" alt="회원 자격은 유효하지만 구매 횟수가 없어 우대 회원 여부를 판단할 수 없는 이유" width="544">

**Knowledge → + → Create an ontology → Draft with AI**를 선택하면 `ontology` 스킬로 독립 노트를 만들 수 있습니다. 규칙을 설명한 뒤 **Review and save → Save and use in chat**을 눌러 검증된 초안을 저장합니다. OKF를 사용하는 경우 번들을 선택하고 `okf-ontology` 스킬을 활성화하여 출처가 포함된 규칙을 생성합니다. `index.md`와 같은 폴더에 `ontology.md`로 저장합니다. 두 스킬 모두 경곗값 테스트와 예상 결과를 요청합니다. 테스트는 선택 사항이므로 저장하기 전에 포함되어 있는지 확인하세요.

---

# Workflow Builder

Markdown 파일에서 직접 자동화된 다단계 워크플로우를 구축합니다. **프로그래밍 지식이 필요 없습니다** - 자연어로 원하는 것을 설명하면 AI가 워크플로우를 생성합니다.

![Visual Workflow Editor](docs/images/visual_workflow.png)

## 워크플로우 실행

**사이드바에서:**
1. 사이드바에서 **Workflow / skill** 탭 열기
2. `workflow` 코드 블록이 있는 파일 열기
3. 드롭다운에서 워크플로우 선택 (또는 **Browse all workflows**를 선택하여 vault의 모든 워크플로우 검색)
4. **Run**을 클릭하여 실행
5. **History**를 클릭하여 과거 실행 보기

**명령 팔레트에서 (Run Workflow):**

"Gemini Helper: Run Workflow" 명령을 사용하여 어디서든 워크플로우를 탐색하고 실행할 수 있습니다:

1. 명령 팔레트를 열고 "Run Workflow" 검색
2. 워크플로우 코드 블록이 있는 모든 Vault 파일 탐색 (`workflows/` 폴더의 파일이 먼저 표시됨)
3. 워크플로우 내용과 AI 생성 기록 미리보기
4. 워크플로우를 선택하고 **Run**을 클릭하여 실행

![워크플로우 실행 모달](docs/images/workflow_list.png)

워크플로우 파일로 먼저 이동하지 않고도 빠르게 워크플로우를 실행할 수 있어 유용합니다.

![Workflow History](docs/images/workflow_history.png)

## AI 기반 워크플로우 & 스킬 생성

**YAML 문법이나 노드 유형을 배울 필요가 없습니다.** 일반 언어로 워크플로우를 설명하기만 하면 됩니다:

1. Gemini 사이드바에서 **Workflow / skill** 탭 열기
2. 드롭다운에서 **+ New (AI)** 선택
3. 원하는 것을 설명: *"선택한 노트를 요약하고 summaries 폴더에 저장하는 워크플로우 만들어줘"*
4. 독립 워크플로우 대신 에이전트 스킬을 만들려면 **"에이전트 스킬로 만들기"**를 체크
5. 모델을 선택하고 **Generate** 클릭
6. AI가 먼저 평이한 언어의 **계획**을 생성합니다 — 확인 후 **OK**로 진행, **재계획**으로 피드백을 주고 계획을 다시 생성, 또는 **취소**로 중단
7. 생성 후 AI가 결과에 대해 **리뷰**를 실행합니다. 문제가 발견되면 **OK**(확인 대화 포함), **재수정**(리뷰 피드백으로 다시 생성), **취소** 중 선택할 수 있습니다. 문제가 없는 리뷰는 자동으로 진행됩니다
8. 최종 미리보기를 승인하면 워크플로우가 저장됩니다

> **팁:** 이미 워크플로우가 있는 파일에서 드롭다운의 **+ New (AI)**를 사용하면 출력 경로가 현재 파일로 기본 설정됩니다. 생성된 워크플로우는 해당 파일에 추가됩니다.

**모든 파일에서 워크플로우 생성:**

워크플로우 코드 블록이 없는 파일에서 Workflow / skill 탭을 열면 **"Create workflow with AI"** 버튼이 표시됩니다. 클릭하여 새 워크플로우를 생성합니다 (기본 출력: `workflows/{{name}}.md`).

**@ 파일 참조:**

설명 필드에 `@`를 입력하여 파일을 참조할 수 있습니다:
- `@{selection}` - 현재 에디터 선택 영역
- `@{content}` - 활성 노트 내용
- `@path/to/file.md` - Vault 내 모든 파일

Generate를 클릭하면 파일 내용이 AI 요청에 직접 포함됩니다. YAML 프론트매터는 자동으로 제거됩니다.

> **팁:** Vault에 있는 기존 워크플로우 예제나 템플릿을 기반으로 워크플로우를 만들 때 유용합니다.

**파일 첨부:**

첨부 버튼을 클릭하여 워크플로우 생성 요청에 파일(이미지, PDF, 텍스트 파일)을 첨부할 수 있습니다. AI에 시각적 컨텍스트나 예시를 제공하는 데 유용합니다.

**외부 LLM 사용 (프롬프트 복사 / 응답 붙여넣기):**

외부 LLM(Claude, GPT 등)을 사용하여 워크플로우를 생성할 수 있습니다:

1. 평소처럼 워크플로우 이름과 설명을 입력
2. **Copy Prompt** 클릭 - 전체 프롬프트가 클립보드에 복사됩니다
3. 선호하는 LLM에 프롬프트를 붙여넣기
4. LLM의 응답을 복사
5. 표시된 **응답 붙여넣기** 텍스트 영역에 붙여넣기
6. **적용**을 클릭하여 워크플로우 생성

붙여넣는 응답은 원시 YAML 또는 `` ```workflow `` 코드 블록이 포함된 전체 Markdown 문서일 수 있습니다. Markdown 응답은 LLM이 포함한 문서를 보존하며 그대로 저장됩니다.

![Create Workflow with AI](docs/images/create_workflow_with_ai.png)

**모달 컨트롤:**

AI 워크플로우 모달은 드래그 앤 드롭 위치 조정과 모서리에서 크기 조절을 지원하여 더 나은 편집 환경을 제공합니다.

**요청 기록:**

AI로 생성된 워크플로우는 워크플로우 코드 블록 위에 기록 항목을 저장합니다:
- 타임스탬프와 작업 (생성됨/수정됨)
- 요청 설명
- 참조된 파일 내용 (접을 수 있는 섹션으로)
**기존 워크플로우도 같은 방식으로 수정:**
1. 아무 워크플로우나 로드
2. **AI Modify** 버튼 (반짝이 아이콘) 클릭
3. 변경 사항 설명: *"요약을 일본어로 번역하는 단계 추가해줘"*
4. 동일한 계획 → 생성 → 리뷰 흐름이 실행됩니다. 리뷰 결과는 몇 번이든 **재수정** 버튼을 눌러 반복할 수 있으며, 매번 새 생성 패스와 새 리뷰가 실행되므로 표시되는 리뷰는 항상 최종 YAML과 일치합니다
5. 변경 전/후 diff 검토
6. **Apply Changes**를 클릭하여 업데이트

**AI로 스킬 수정:**

활성 파일이 `SKILL.md`인 경우 Workflow / skill 탭에는 일반 워크플로우 수정 버튼 대신(또는 함께) **"AI로 스킬 수정"** 버튼이 표시됩니다. 스킬 전체 — SKILL.md 지침 본문 *및* 참조된 워크플로우 파일 — 를 한 번의 조작으로 편집하며 스킬의 frontmatter(name, description, workflows 항목)를 보존합니다.

**실행 기록 참조:**

AI로 워크플로우를 수정할 때 이전 실행 결과를 참조하여 AI가 문제를 이해하도록 도울 수 있습니다:

1. **실행 기록 참조** 버튼 클릭
2. 목록에서 실행 기록 선택 (오류가 있는 실행은 강조 표시)
3. 포함할 단계 선택 (오류 단계는 기본적으로 선택됨)
4. AI가 단계의 입력/출력 데이터를 받아 무엇이 잘못되었는지 이해

이것은 워크플로우 디버깅에 특히 유용합니다 - AI에게 "2단계의 오류를 수정해"라고 말하면 정확히 어떤 입력이 실패를 일으켰는지 볼 수 있습니다.

**요청 기록:**

워크플로우를 재생성할 때 (미리보기에서 "아니오" 클릭), 세션의 모든 이전 요청이 AI에 전달됩니다. 이를 통해 AI가 여러 반복에 걸친 수정의 전체 컨텍스트를 이해할 수 있습니다.

**수동 워크플로우 편집:**

드래그 앤 드롭 인터페이스로 비주얼 노드 편집기에서 직접 워크플로우를 편집합니다.

![Manual Workflow Editing](docs/images/modify_workflow_manual.png)

**파일에서 다시 로드:**
- 드롭다운에서 **Reload from file**을 선택하여 markdown 파일에서 워크플로우 다시 가져오기

## 빠른 시작 (수동)

워크플로우를 수동으로 작성할 수도 있습니다. Markdown 파일에 workflow 코드 블록을 추가하세요:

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

Gemini 사이드바에서 **Workflow / skill** 탭을 열어 실행하세요.

## 사용 가능한 노드 유형

워크플로우 구축에 24개 노드 유형을 사용할 수 있습니다:

| 카테고리 | 노드 |
|----------|-------|
| 변수 | `variable`, `set` |
| 제어 | `if`, `while` |
| LLM | `command` |
| 데이터 | `http`, `json`, `script` |
| 노트 | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| 파일 | `file-explorer`, `file-save` |
| 프롬프트 | `prompt-file`, `prompt-selection`, `dialog` |
| 구성 | `workflow` |
| RAG | `rag-sync` |
| 외부 | `mcp`, `obsidian-command` |
| 유틸리티 | `sleep` |

> **자세한 노드 사양과 예제는 Gemini Helper 채팅에 물어보세요. 내장 OKF 지식 소스에 최신 워크플로우 참조 자료가 포함되어 있습니다.**

## 단축키 모드

키보드 단축키를 할당하여 워크플로우를 즉시 실행할 수 있습니다:

1. 워크플로우에 `name:` 필드 추가
2. 워크플로우 파일을 열고 드롭다운에서 워크플로우 선택
3. Workflow 패널 하단의 키보드 아이콘 (⌨️) 클릭
4. 설정 → 단축키 → "Workflow: [워크플로우 이름]" 검색
5. 단축키 할당 (예: `Ctrl+Shift+T`)

단축키로 실행 시:
- `prompt-file`은 자동으로 활성 파일 사용 (대화상자 없음)
- `prompt-selection`은 현재 선택 영역 사용, 선택 없으면 전체 파일 내용 사용

## 이벤트 트리거

Obsidian 이벤트에 의해 워크플로우가 자동으로 트리거될 수 있습니다:

![Event Trigger Settings](docs/images/event_setting.png)

| 이벤트 | 설명 |
|-------|-------------|
| File Created | 새 파일이 생성될 때 트리거 |
| File Modified | 파일이 저장될 때 트리거 (5초 디바운스) |
| File Deleted | 파일이 삭제될 때 트리거 |
| File Renamed | 파일 이름이 변경될 때 트리거 |
| File Opened | 파일이 열릴 때 트리거 |

**이벤트 트리거 설정:**
1. 워크플로우에 `name:` 필드 추가
2. 워크플로우 파일을 열고 드롭다운에서 워크플로우 선택
3. Workflow 패널 하단의 번개 아이콘 (⚡) 클릭
4. 워크플로우를 트리거할 이벤트 선택
5. 선택적으로 파일 패턴 필터 추가

**파일 패턴 예제:**
- `**/*.md` - 모든 폴더의 모든 Markdown 파일
- `journal/*.md` - journal 폴더의 Markdown 파일만
- `*.md` - 루트 폴더의 Markdown 파일만
- `**/{daily,weekly}/*.md` - daily 또는 weekly 폴더의 파일
- `projects/[a-z]*.md` - 소문자로 시작하는 파일

**이벤트 변수:** 이벤트에 의해 트리거될 때 다음 변수가 자동으로 설정됩니다:

| 변수 | 설명 |
|----------|-------------|
| `_eventType` | 이벤트 유형: `create`, `modify`, `delete`, `rename`, `file-open` |
| `_eventFilePath` | 영향을 받는 파일의 경로 |
| `_eventFile` | 파일 정보가 포함된 JSON (path, basename, name, extension) |
| `_eventFileContent` | 파일 내용 (create/modify/file-open 이벤트용) |
| `_eventOldPath` | 이전 경로 (rename 이벤트에만 해당) |

> **참고:** `prompt-file` 및 `prompt-selection` 노드는 이벤트에 의해 트리거될 때 자동으로 이벤트 파일을 사용합니다. `prompt-selection`은 전체 파일 내용을 선택 영역으로 사용합니다.

---

# 대시보드

이 기능을 사용하려면 별도 플러그인인 [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub)를 활성화하세요.

위젯의 반응형 그리드로 나만의 **홈/개요 페이지**를 구성합니다. 대시보드는 `.dashboard` 파일로, **Bases 뷰**, **파일**, **읽기 메모**, **웹 페이지**, **타임라인**, **워크플로 출력**, **칸반 보드**를 드래그·리사이즈 가능한 그리드에 배치합니다. 일반 노트처럼 열기만 하면 실시간으로 편집 가능한 보드가 표시됩니다.

![대시보드](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-overview.png)

**대시보드 만들기:**
- 명령: **"Gemini Helper: 대시보드 만들기"** — `Dashboards/` 아래에 새 보드를 만들고 엽니다
- 또는 채팅에서 AI에 요청（내장 **dashboard** 에이전트 스킬이 `.dashboard` 파일과 그 기반이 되는 `.base` 파일을 만들어 줍니다）

**편집:** 대시보드는 더 이상 별도의 편집 모드가 필요하지 않습니다. 위젯을 드래그하여 이동하고, 오른쪽 아래 핸들을 드래그하여 크기를 조절하며, 각 위젯의 톱니바퀴 아이콘으로 설정에 접근하고, 툴바의 **+ 위젯 추가**로 위젯을 더 추가할 수 있습니다. 각 위젯에는 최대화 버튼도 있어, 클릭하면 해당 위젯만 표시되고 복원 아이콘을 클릭하면 일반 그리드로 돌아갑니다. 모든 편집은 자동으로 저장됩니다.

![위젯 배치](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-arrange.gif)

## 위젯 유형

**+ 위젯 추가**를 클릭하여 유형을 선택합니다:

| 위젯 | 표시 내용 | 주요 설정 |
|--------|-------|------------|
| **Base** | Obsidian 네이티브 Bases UI(테이블 / 카드 / 리스트)를 통한 `.base` 파일의 이름이 지정된 뷰 | `base` 경로, `view` 이름 |
| **File** | vault 파일을 인라인으로 렌더링: Markdown/텍스트/HTML, 이미지, PDF, EPUB, 그 외 파일은 열기 버튼으로 표시 | `path`, `showHeader` |
| **Web Embed** | 선택적 헤더와 브라우저 열기 버튼이 있는 iframe 웹 페이지 | `url`, `showHeader` |
| **Workflow** | 워크플로를 헤드리스로 실행한 출력을 Markdown 또는 HTML로 렌더링 | `workflow` 경로, `output`, `refreshInterval` |
| **Kanban** | 노트를 드래그 가능한 카드로 상태 열에 그룹화하여 표시 | 선택적 `.kanban` 파일, `tag`/`folder` 필터, `statusProperty`, `columns`, `displayFields` |
| **Secret Manager** | 암호화된 vault 비밀을 생성, 검색, 조회, 편집 및 복사 | `.encrypted` 파일이 있는 선택적 폴더 |
| **Timeline** | 태그, 이미지 첨부, 고정, 필터, 긴 게시물 접기, AI 기반 초안 리라이트가 있는 날짜 기반 짧은 게시물 | `name`, `latestCount`, 접기 제한 |
| **MemoList** | `Dashboards/Memos/` 아래의 File 위젯 읽기 메모 파일 색인 | 없음 |

**File** 위젯은 노트와 문서를 읽는 화면입니다. Markdown/텍스트/HTML 파일은 인라인으로 렌더링되고, 이미지는 그대로 표시되며, PDF/EPUB는 연속 읽기 보기를 사용합니다. 텍스트를 선택하고 우클릭하면 **복사**, **AI에게 질문**, **메모에 추가**를 할 수 있습니다. 메모는 대시보드 데이터 옆의 `Dashboards/Memos/`에 저장되며, 가능한 경우 인용된 텍스트로 돌아가는 링크를 유지하고, 메모 패널에서 편집하거나 삭제할 수 있습니다. 메모 인용문을 클릭하면 원본 위치로 이동하며, 메모 패널이 열려 있는 동안에는 문서에서 메모 범위가 강조 표시됩니다.

![File 위젯 메모](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-memos.gif)

**MemoList** 위젯은 대시보드 전체의 메모 파일을 목록으로 표시합니다. 행을 클릭해도 다른 곳으로 이동하지 않고, 해당 위젯이 최대화되며 선택한 파일이 메모 패널과 함께 열립니다. 위젯을 복원하면 다시 MemoList로 돌아갑니다.

**Base** 및 **Workflow** 위젯에는 설정 패널을 떠나지 않고 기반 `.base` 파일이나 워크플로를 만들 수 있는 **AI로 만들기** 버튼이 있습니다. Base 위젯은 `.base` 파일을 만들거나 선택하고, 선택한 뷰의 표시 유형, 순서, 정렬, 제한, 필터, 카드 이미지, 목록 들여쓰기, 원시 YAML을 대시보드 설정 패널에서 직접 편집할 수도 있습니다. AI 편집에서는 적용 전에 제안된 `.base` 변경 사항이 diff로 표시됩니다.

## 타임라인

날짜가 있는 짧은 게시물을 대시보드에서 바로 기록합니다. Timeline 위젯은 빠른 텍스트 입력, 이미지 첨부, 필터, 고정 게시물, 인라인 편집, 긴 게시물 접기, AI 기반 리라이트를 지원합니다.

composer 또는 인라인 편집기의 **AI로 편집** 으로 대시보드를 떠나지 않고 초안을 리라이트할 수 있습니다:

## 칸반 보드

노트를 드래그 앤 드롭 보드로 바꿉니다. 카드는 **태그** 및/또는 **폴더** 필터에 일치하는 노트이며, frontmatter의 **상태 속성**에 따라 열로 그룹화됩니다. 카드를 다른 열로 드래그하면 해당 노트의 상태가 업데이트되어 노트의 frontmatter에 직접 기록됩니다. 보드는 대시보드에서 바로 완전히 상호작용할 수 있습니다.

보드 정의는 `Dashboards/Kanbans/` 아래의 재사용 가능한 `.kanban` YAML 파일로 저장됩니다. 기존 인라인 정의는 자동으로 그곳으로 마이그레이션됩니다. 여러 대시보드가 같은 정의를 공유할 수 있으며 카드 순서는 각 대시보드 위젯에 개별적으로 유지됩니다.

- **제목 및 새로 만들기** — 헤더에는 선택적 보드 제목(하나의 대시보드에 여러 보드를 둘 때 유용)과 **새로 만들기** 버튼이 표시됩니다. 새로 만들기 버튼은 제목 입력과 열 선택 대화 상자를 열고, 보드의 필터(폴더, 태그, 상태)에 이미 일치하는 노트를 만듭니다.
- **미리보기 및 열기** — 카드를 클릭하면 대화 상자에서 노트를 미리 볼 수 있으며, 대화 상자의 열기 아이콘으로 새 탭에서 노트를 엽니다.
- **열** — 색상으로 구분되며 완전히 구성할 수 있습니다. 선택적 "미지정" 열은 상태가 어떤 열과도 일치하지 않는 카드를 모읍니다.
- **수동 순서** — 열 안에서 카드를 위/아래로 드래그하여 보드 전용 순서를 저장합니다.
- **표시 필드** — 각 카드의 제목 아래에 표시할 추가 frontmatter 속성(예: `priority`, `due`)을 나열합니다.

위젯 설정에서 모든 것을 구성할 수 있습니다:

## Secret Manager

Secret Manager는 각 값을 별도의 `.encrypted` vault 파일로 저장합니다. 먼저 **설정 → 암호화**에서 비밀번호를 설정하세요. 채팅 및 워크플로우 로그 암호화 스위치는 켤 필요가 없습니다.

- 선택적 루트 폴더(기본값 `Secrets`)에서 비밀을 생성하고 정리합니다.
- 비밀 값을 복호화하지 않고 파일 이름, 설명 또는 공개 메타데이터로 검색합니다.
- 값을 조회, 편집 또는 복사하려면 잠금을 해제합니다. 비밀번호는 현재 세션 동안 캐시됩니다.
- 상세 대화 상자에서 값, 설명, 공개 메타데이터를 편집합니다. 파일은 암호화된 상태로 유지됩니다.
- 평문 값은 잠금 해제 중 메모리에서만 사용되며 vault에 암호화되지 않은 상태로 저장되지 않습니다.

> [!WARNING]
> 이름, 설명, 공개 메타데이터 및 vault 경로는 암호문 외부에 저장됩니다. 비밀번호와 토큰은 반드시 비밀 값에만 입력하세요.

> [!NOTE]
> **워크플로 위젯은 실시간이 아니라 캐시에서 읽습니다.** 워크플로 위젯은 **실행** 버튼, 구성 편집기의 테스트 실행, 또는 캐시된 결과가 **자동 새로 고침 간격**(분; `0` = 수동 전용)보다 오래된 상태로 열 때 한 번만 실행됩니다. 결과는 `Dashboards/Data/<encoded dashboard path>.json` 아래의 일반 vault 파일로 저장되므로 다른 파일처럼 동기화/버전 관리되고 push/pull 워크플로에 포함됩니다. 워크플로는 Markdown/HTML 출력을 변수(기본값 `result`)에 저장해야 합니다.

> **`.dashboard` 파일 형식, YAML 스키마, AI 생성 팁은 Gemini Helper 채팅에 물어보세요. 내장 OKF 지식 소스에 최신 대시보드 참조 자료가 포함되어 있습니다.**

---

# 공통 사항

## 지원 모델

### 유료 플랜
| 모델 | 설명 |
|-------|-------------|
| Gemini Helium | 기본 모델 |
| Gemini 4 Carbon | 심층 추론 |
| Gemini 4 Neon | 빠른 추론 |
| Gemini 3.8 Flash | 빠른 응답 |
| Gemini 3.5 Flash Lite | 저비용 모델 |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | 이미지 생성 및 편집 |
| Gemini Nano Banana 2.1 | 이미지 생성 및 편집 |
| Gemini 3.1 Flash Lite (Image) | 최대 1K 이미지 생성 |

> **Thinking 모드:** 지원되는 Gemini 모델에서는 모델 선택기 옆의 선택기에서 사고 수준(`default` / `minimal` / `low` / `medium` / `high` / `xhigh`)을 선택할 수 있습니다. `default`는 Gemini API의 기본값에 맡깁니다. Gemma 4와 이미지 모델에는 사고 선택기가 없습니다. 설정은 모델별로 기억되며, 메시지의 키워드로 사고 수준이 자동으로 바뀌지 않습니다.

### 무료 플랜
| 모델 | Vault 작업 |
|-------|------------------|
| Gemini Helium | ✅ |
| Gemini 3.8 Flash | ✅ |
| Gemini 3.5 Flash Lite | ✅ |
| Gemma 4 (31B, 26B A4B MoE) | ✅ |

## 설치

### 커뮤니티 플러그인 (권장)
1. Obsidian에서 **설정 → 커뮤니티 플러그인**을 엽니다
2. **탐색**을 선택합니다
3. `Gemini Helper`를 검색합니다
4. 플러그인을 설치하고 활성화합니다

### BRAT
이 저장소에서 beta 버전을 직접 테스트하려면 BRAT을 사용하세요.

1. [BRAT](https://github.com/TfTHacker/obsidian42-brat) 플러그인 설치
2. BRAT 설정 열기 → "Add Beta plugin"
3. 입력: `https://github.com/takeshy/obsidian-gemini-helper`
4. 커뮤니티 플러그인 설정에서 플러그인 활성화

### 수동 설치
1. releases에서 `main.js`, `manifest.json`, `styles.css` 다운로드
2. `.obsidian/plugins/`에 `gemini-helper` 폴더 생성
3. 파일 복사 후 Obsidian 설정에서 활성화

### 소스에서 빌드
```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## 설정

### API 설정
1. [ai.google.dev](https://ai.google.dev)에서 API 키 받기
2. 플러그인 설정에 입력
3. API 플랜 선택 (Free/Paid)

![Basic Settings](docs/images/setting_basic.png)

### Workspace 설정
- **System Prompt** - 추가 AI 지시사항
- **Tool Limits** - function call 제한 설정
- **AI가 자동으로 접근할 수 있는 폴더** - 자동 AI Vault 접근을 위한 선택적 폴더 허용 목록입니다. 비워 두면 전체 vault를 허용합니다. AI가 절대 읽으면 안 되는 파일에는 암호화를 사용하세요

![Tool Limits](docs/images/setting_tool_history.png)

### 암호화

채팅 기록, 워크플로우 로그, 개별 암호화 파일 및 Secret Manager를 보호하는 암호화 키를 설정합니다.

**설정 방법:**

1. 플러그인 설정에서 비밀번호 설정 (공개키 암호화 방식으로 안전하게 저장)

![암호화 초기 설정](docs/images/setting_initial_encryption.png)

2. 설정 후 각 로그 유형의 암호화를 전환:
   - **AI 채팅 기록 암호화** - 채팅 대화 파일을 암호화
   - **워크플로우 실행 로그 암호화** - 워크플로우 기록 파일을 암호화

![암호화 설정](docs/images/setting_encryption.png)

각 로그 설정은 독립적으로 활성화하거나 비활성화할 수 있습니다. 암호화 파일 편집기와 Secret Manager에는 최초 비밀번호 및 키 설정만 필요합니다.

**기능:**
- **개별 제어** - 암호화할 로그 선택 (채팅, 워크플로우 또는 둘 다)
- **자동 암호화** - 설정에 따라 새 파일이 저장 시 암호화
- **비밀번호 캐싱** - 세션당 한 번만 비밀번호 입력
- **전용 뷰어** - 암호화된 파일은 미리보기가 있는 보안 편집기에서 열림
- **검색 가능한 메타데이터** - 파일을 복호화하지 않고 선택적 설명과 명시적으로 공개된 키/값 메타데이터 추가
- **복호화 옵션** - 필요시 개별 파일에서 암호화 제거

**작동 방식:**

```
[설정 - 비밀번호 설정 시 한 번만]
비밀번호 → 키 쌍 생성 (RSA) → 개인 키 암호화 → 설정에 저장

[암호화 - 각 파일]
파일 내용 → 새 AES 키로 암호화 → 공개 키로 AES 키 암호화
→ 파일에 저장: 암호화된 데이터 + 암호화된 개인 키 (설정에서 복사) + salt

[복호화]
비밀번호 + salt → 개인 키 복원 → AES 키 복호화 → 파일 내용 복호화
```

- 키 쌍은 한 번만 생성됨 (RSA 생성이 느림), AES 키는 파일별로 생성
- 각 파일에 저장: 암호화된 콘텐츠 + 암호화된 개인 키 (설정에서 복사) + salt
- 파일은 자체 완결형 — 비밀번호만으로 복호화 가능, 플러그인 의존성 없음

<details>
<summary>Python 복호화 스크립트 (클릭하여 펼치기)</summary>

```python
#!/usr/bin/env python3
"""플러그인 없이 Gemini Helper 암호화 파일 복호화"""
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
        raise ValueError("잘못된 암호화 파일 형식")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("frontmatter에 key 또는 salt 없음")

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
        print(f"사용법: {sys.argv[0]} <암호화_파일>")
        sys.exit(1)
    password = getpass.getpass("비밀번호: ")
    print(decrypt_file(sys.argv[1], password))
```

필요: `pip install cryptography`

</details>

> **경고:** 비밀번호를 잊으면 암호화된 파일을 복구할 수 없습니다. 비밀번호를 안전하게 보관하세요.

> **팁:** 디렉토리의 모든 파일을 한 번에 암호화하려면 워크플로우를 사용하세요. 최신 `obsidian-command` 워크플로우 예제는 Gemini Helper 채팅에 물어보세요.

![파일 암호화 워크플로우](docs/images/enc.png)

**보안 이점:**
- **AI 채팅으로부터 보호** - 암호화된 파일은 AI Vault 작업(`read_note` 도구)으로 읽을 수 없습니다. 이를 통해 API 키와 같은 민감한 데이터가 채팅 중 실수로 노출되는 것을 방지합니다.
- **비밀번호로 워크플로우 접근** - 워크플로우는 `note-read` 노드를 사용하여 암호화된 파일을 읽을 수 있습니다. 접근 시 비밀번호 대화 상자가 나타나고, 비밀번호는 세션 동안 캐시됩니다.
- **시크릿 안전하게 저장** - API 키를 워크플로우에 직접 작성하는 대신 암호화된 파일에 저장하세요. 워크플로우는 비밀번호 확인 후 런타임에 키를 읽습니다.

### 슬래시 명령어
- `/`로 시작하는 사용자 정의 프롬프트 템플릿 정의
- 명령어별로 모델 및 검색 설정 재정의 가능

![Slash Commands](docs/images/setting_slash_command.png)

## 요구 사항

- Obsidian v0.15.0+
- Google AI API 키
- 데스크톱 및 모바일 지원

## 개인정보 보호

**로컬에 저장되는 데이터:**
- API 키 (Obsidian 설정에 저장)
- 채팅 기록 (Markdown 파일, 선택적으로 암호화)
- 워크플로우 실행 기록 (선택적으로 암호화)
- 암호화 키 (개인 키는 비밀번호로 암호화)

**Google로 전송되는 데이터:**
- 모든 채팅 메시지와 파일 첨부는 처리를 위해 Google Gemini API로 전송됩니다
- RAG가 활성화되면 vault 파일이 Google File Search에 업로드됩니다
- Web Search가 활성화되면 쿼리가 Google Search / Tavily / Brave Search로 전송됩니다

**타사 서비스로 전송되는 데이터:**
- 워크플로우 `http` 노드는 워크플로우에 지정된 모든 URL로 데이터를 전송할 수 있습니다

**MCP 서버 (선택 사항):**
- MCP (Model Context Protocol) 서버는 워크플로우 `mcp` 노드에 대해 플러그인 설정에서 구성할 수 있습니다
- MCP 서버는 추가 도구와 기능을 제공하는 외부 서비스입니다

**보안 참고:**
- 워크플로우 실행 전 검토하세요 - `http` 노드가 vault 데이터를 외부 엔드포인트로 전송할 수 있습니다
- 워크플로우 `note` 노드는 파일 쓰기 전 확인 대화상자를 표시합니다 (기본 동작)
- `confirmEdits: false`가 설정된 슬래시 명령어는 Apply/Discard 버튼 없이 파일 편집을 자동 적용합니다
- 민감한 자격 증명: API 키나 토큰을 워크플로우 YAML에 직접 저장하지 마세요 (`http` 헤더, `mcp` 설정 등). 대신 암호화된 파일에 저장하고 `note-read` 노드를 사용하여 런타임에 가져오세요. 워크플로우는 비밀번호 프롬프트로 암호화된 파일을 읽을 수 있습니다.

데이터 보존 정책은 [Google AI 서비스 약관](https://ai.google.dev/terms)을 참조하세요.

## 라이선스

MIT

## 링크

- [Gemini API Docs](https://ai.google.dev/docs)
- [Obsidian Plugin Docs](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## 관련 플러그인

> **v1.11.0부터 이 플러그인은 Gemini 관련 기능에만 집중합니다.**
> CLI 지원이 제거되었습니다. CLI 및 다중 LLM 제공자 지원(OpenAI, Claude, OpenRouter, Local LLM)을 갖춘 새로운 플러그인 [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub)이 생성되었습니다.

| 플러그인 | 설명 |
|---------|------|
| obsidian-gemini-helper | Gemini 전용 (RAG: File Search API) |
| obsidian-llm-hub | 다중 LLM 지원, Desktop 전용 (RAG: Embedding, gemini-embedding-2-preview 지원) |
| obsidian-local-llm-hub | 로컬 LLM 전용 (RAG: 로컬 Embedding만) |

## 지원

이 플러그인이 유용하다면 커피 한 잔 사주세요!

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)
