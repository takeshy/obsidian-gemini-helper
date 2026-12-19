# Gemini Helper para Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

Assistente de IA **gratuito e open-source** para Obsidian com **Chat**, **Automação de Workflows** e **RAG** alimentado pelo Google Gemini.

> **Este plugin é completamente gratuito.** Você só precisa de uma chave de API do Google Gemini (gratuita ou paga) de [ai.google.dev](https://ai.google.dev).

## Destaques

- **Chat com IA** - Respostas em streaming, anexos de arquivos, operações no vault, comandos de barra
- **Acompanhamento de uso** - Mostra tokens de API e custo aproximado por chat e execução de workflow
- **Agent Skills** - Skills reutilizáveis expandem o chat; os skills Markdown, Canvas, Bases e Dashboard para Obsidian vêm integrados
- **Skills externos** - Instale skills versionados a partir do repositório oficial `takeshy/llm-hub-skills`
- **Construtor de Workflows** - Automatize tarefas de múltiplas etapas com editor visual de nós e 24 tipos de nós
- **Suporte MCP** - Use ferramentas MCP em workflows e renderize recursos MCP UI dentro do Obsidian
- **RAG** - Geração Aumentada por Recuperação para busca inteligente em seu vault
- **Fontes de conhecimento OKF** - Adicione pacotes Open Knowledge Format como conhecimento de chat compacto
- **[Ontologias](#ontologias)** - Aplique regras no chat e execute os testes salvos no seu dispositivo
- **Acesso da IA a pastas** - Limite quais pastas a IA pode ler automaticamente quando você não quiser acesso ao vault inteiro
- **Criptografia e Secret Manager** - Criptografe o histórico de chat e os logs de workflows e gerencie segredos criptografados no dashboard
- **Histórico de Edições** - Rastreie e restaure alterações feitas pela IA com visualização de diff
- **Painel** - Organize visualizações de Bases, arquivos, memos de leitura, páginas web, timelines, quadros Kanban e a saída de workflows em uma grade de widgets responsiva

![Interface do Chat](docs/images/chat.png)

## Chave de API

Este plugin requer uma chave de API do Google Gemini. Você pode escolher entre:

| Recurso | Chave API Gratuita | Chave API Paga |
|---------|---------------------|-----------------|
| Chat básico | ✅ | ✅ |
| Operações no vault | ✅ | ✅ |
| Busca na Web | ✅ | ✅ |
| RAG | ✅ (limitado) | ✅ |
| Workflow | ✅ | ✅ |
| Geração de Imagens | ❌ | ✅ |
| Modelos | Helium, Flash, Gemma | Helium, Neon, Carbon, Flash, Gemma, Image |
| Custo | **Gratuito** | Pague por uso |

### Dicas para Chave de API Gratuita

- **Limites de taxa** são por modelo e reiniciam diariamente. Troque de modelo para continuar trabalhando.
- **Sincronização RAG** é limitada. Execute "Sync Vault" diariamente - arquivos já enviados são ignorados.
- **Modelos Gemma** não suportam operações no vault no Chat, mas **Workflows ainda podem ler/escrever notas** usando os tipos de nó `note`, `note-read` e outros. As variáveis `{content}` e `{selection}` também funcionam.

---

# Chat com IA

O recurso de Chat com IA fornece uma interface de conversação interativa com o Google Gemini, integrada ao seu vault do Obsidian.

![Geração de imagens no chat](docs/images/chat_image.png)

## Abrindo o Chat
- Clique no ícone do Gemini na ribbon
- Comando: "Gemini Helper: Open chat"
- Alternar: "Gemini Helper: Toggle chat / editor"

## Controles do Chat
- **Enter** - Enviar mensagem
- **Shift+Enter** - Nova linha
- **Botão Stop** - Parar geração
- **Botão +** - Novo chat
- **Botão History** - Carregar chats anteriores

## Entrada por voz e leitura em voz alta

**Ler as respostas** — Ative *Ler respostas automaticamente* no menu de ferramentas do Vault. Enquanto estiver ativo, um chip acima da entrada indica isso e o seu ✕ desativa. Cada balão de resposta também tem um botão de alto-falante para lê-la sob demanda ou interrompê-la no meio da frase. A velocidade da leitura pode ser ajustada logo abaixo do interruptor e em Configurações → Chat (de 0,5x a 5x; o quanto acelera de fato depende da voz: as vozes do Windows costumam parar de acelerar acima de cerca de 4x). Enquanto a leitura está ativa, o prompt do sistema pede ao modelo uma resposta falada e curta em vez de Markdown, títulos, listas, código ou URLs.

**Enviar o texto ditado** — Ative *Enviar automaticamente o texto ditado* nas configurações para enviar quando o texto colado ou ditado terminar com a frase de envio (`enviar` em português, editável por idioma). Funciona com o ditado do sistema, o Aqua Voice e ferramentas semelhantes.

**Conversa por voz** — Instale o [speech-popup](https://github.com/takeshy/speech-popup) e um botão de microfone aparece acima do botão de enviar. Ele apenas abre a janela, então uma janela fechada fica a um clique. Durante uma conversa:

- Fale e envie pela janela. O speech-popup marca o que cola com `⟦voice-chat⟧` (`show --append`), então o texto é enviado como sua mensagem; uma colagem comum da área de transferência permanece no campo de texto, assim como uma que chega enquanto uma resposta ainda está sendo gerada.
- A resposta é lida em voz alta (ativada junto com a conversa) e a janela reabre cerca de 2,5 segundos depois que a leitura termina, para que a sua própria voz sintetizada não seja gravada.
- Desativar a leitura pelo chip dela mantém a conversa: a janela continua reabrindo após cada resposta, em silêncio.
- **Para encerrar**: diga a frase de envio sem ditar mais nada (`I'm done speaking` por padrão). O speech-popup fecha como sempre, o chat recebe um turno vazio e o lê como "terminei", sem nenhum clique. Pressionar Enter com a janela vazia, o ✕ do chip e abrir outro chat também encerram.
- Ao encerrar, a janela continua aberta. O que ela colar depois perde apenas a marca: o texto fica no campo de texto sem ser enviado, que é como se dita uma mensagem longa em partes e se envia manualmente.
- Se o PATH do Obsidian não encontrar o aplicativo, informe o caminho completo em Configurações → Chat → *Comando speech-popup*. As falhas são informadas com o comando e o erro correspondente.
- No Obsidian em Flatpak, autorize o portal do host uma vez com `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian` e informe acima o caminho completo do executável no host (por exemplo `/home/you/.local/bin/speech-popup`); os comandos passam por `flatpak-spawn --host`. O Snap não tem um portal equivalente: use o AppImage ou o Flatpak.

[Assista à demonstração da conversa por voz no YouTube](https://www.youtube.com/watch?v=w8uyateB-0s)

## Comandos de Barra

Crie templates de prompts reutilizáveis acionados por `/`:

- Defina templates com `{selection}` (texto selecionado) e `{content}` (nota ativa)
- Modelo opcional e substituição de busca por comando
- Digite `/` para ver os comandos disponíveis

**Padrão:** `/infographic` - Converte conteúdo em infográfico HTML

![Exemplo de Infográfico](docs/images/chat_infographic.png)

## Menções com @

Referencie arquivos e variáveis digitando `@`:

- `{selection}` - Texto selecionado
- `{content}` - Conteúdo da nota ativa
- Qualquer arquivo do vault - Navegue e insira (somente caminho; a IA lê o conteúdo via ferramentas)

> [!NOTE]
> **Como `{selection}` e `{content}` funcionam:** Quando você muda da Visualização Markdown para a Visualização de Chat, a seleção normalmente seria apagada devido à mudança de foco. Para preservar sua seleção, o plugin a captura ao mudar de visualização e destaca a área selecionada com uma cor de fundo na Visualização Markdown. A opção `{selection}` só aparece nas sugestões @ quando há texto selecionado.
>
> Tanto `{selection}` quanto `{content}` **não são expandidos** intencionalmente na área de entrada—como a entrada do chat é compacta, expandir texto longo dificultaria a digitação. O conteúdo é expandido quando você envia a mensagem, o que pode ser verificado conferindo sua mensagem enviada no chat.

> [!NOTE]
> Menções de arquivos do vault com @ inserem apenas o caminho do arquivo — a IA lê o conteúdo via ferramentas.

## Anexos de Arquivos

Anexe arquivos diretamente: Imagens (PNG, JPEG, GIF, WebP), PDFs, Arquivos de texto, Áudio (MP3, WAV, FLAC, AAC, Opus, OGG), Vídeo (MP4, WebM, MOV, AVI, MKV)

## Chamada de Funções (Operações no Vault)

A IA pode interagir com seu vault usando estas ferramentas:

| Ferramenta | Descrição |
|------------|-----------|
| `read_note` | Ler conteúdo de nota |
| `create_note` | Criar novas notas |
| `propose_edit` | Editar com diálogo de confirmação |
| `propose_delete` | Excluir com diálogo de confirmação |
| `bulk_propose_edit` | Editar múltiplos arquivos em massa com diálogo de seleção |
| `bulk_propose_delete` | Excluir múltiplos arquivos em massa com diálogo de seleção |
| `search_notes` | Buscar no vault por nome ou conteúdo |
| `list_notes` | Listar notas em pasta |
| `rename_note` | Renomear/mover notas |
| `create_folder` | Criar novas pastas |
| `list_folders` | Listar pastas no vault |
| `get_active_note_info` | Obter informações sobre nota ativa |
| `get_rag_sync_status` | Verificar status de sincronização RAG |
| `bulk_propose_rename` | Renomear em massa múltiplos arquivos com diálogo de seleção |

### Modo de Ferramentas do Vault

Clique no ícone de banco de dados ao lado do campo de texto para escolher quais ferramentas do vault a IA pode usar.

| Modo | Descrição | Ferramentas Disponíveis |
|------|-----------|------------------------|
| **Vault: Tudo** | Acesso completo ao vault | Todas as ferramentas |
| **Vault: Sem pesquisa** | Excluir ferramentas de pesquisa | Todas exceto `search_notes`, `list_notes` |
| **Vault: Somente leitura** | Impede alterações em notas e pastas | Busca e leitura |
| **Vault: Desligado** | Sem acesso ao vault | Nenhuma |

<img src="docs/images/vault.png" width="492" alt="Modos de acesso ao vault e seleção automática de ferramentas no chat">

**Quando usar cada modo:**

- **Vault: Tudo** - Modo padrão para uso geral. A IA pode ler, escrever e pesquisar em seu vault.
- **Vault: Sem pesquisa** - Use quando quiser pesquisar apenas com RAG, ou quando já souber o arquivo alvo. Isso evita pesquisas redundantes no vault, economizando tokens e melhorando o tempo de resposta.
- **Vault: Desligado** - Use quando não precisar de acesso ao vault.

> **Nota:** RAG, Web Search, ferramentas do Vault e MCP podem ser todos usados simultaneamente via a API de Interactions.

### Acesso da IA a pastas

Em **Configurações → Workspace → Pastas que a IA pode acessar automaticamente**, você pode escolher opcionalmente quais pastas a IA pode ler automaticamente. Use isso quando houver diretórios que você não quer que a IA leia, a menos que você anexe ou referencie arquivos explicitamente.

- Deixe vazio para permitir que a IA acesse todo o vault por operações automáticas do Vault
- Insira pastas relativas ao vault, como `Public` ou `Shared/Docs`, separadas por vírgulas
- O acesso à pasta raiz não é especificado com `/`, `.` ou um caminho vazio. Vazio significa sem restrição de pasta, permitindo o vault inteiro
- Segmentos de caminho `.` e `..` são rejeitados
- Esta configuração limita operações automáticas do Vault no Chat e em workflows de comando de IA. Ela não limita recuperação RAG, anexos manuais, ferramentas MCP, scripts ou nós workflow note diretos
- Para arquivos que a IA nunca deve ler, use criptografia em vez de depender apenas do escopo de pastas

## Edição Segura

Quando a IA usa `propose_edit`:
1. Um diálogo de confirmação mostra as alterações propostas
2. Clique em **Apply** para gravar as alterações no arquivo
3. Clique em **Discard** para cancelar sem modificar o arquivo

> As alterações NÃO são gravadas até você confirmar.

## Histórico de Edições

Rastreie e restaure alterações feitas em suas notas:

- **Rastreamento automático** - Todas as edições de IA (chat, workflow) e alterações manuais são registradas
- **Acesso pelo menu de arquivo** - Clique com o botão direito em um arquivo markdown para acessar:
  - **Snapshot** - Salvar o estado atual como snapshot
  - **History** - Abrir modal de histórico de edições

- **Paleta de comandos** - Também disponível via comando "Show edit history"
- **Visualização de diff** - Veja exatamente o que mudou com adições/exclusões coloridas
- **Restaurar** - Reverta para qualquer versão anterior com um clique
- **Copiar** - Salva uma versão histórica como um novo arquivo (nome padrão: `{filename}_{datetime}.md`)
- **Modal redimensionável** - Arraste para mover, redimensione pelos cantos

**Exibição de diff:**
- Linhas `+` existiam na versão anterior
- Linhas `-` foram adicionadas na versão mais nova

**Como funciona:**

O histórico de edições usa uma abordagem baseada em snapshots:

1. **Criação do snapshot** - Quando um arquivo é aberto pela primeira vez ou modificado pela IA, um snapshot de seu conteúdo é salvo
2. **Registro de diff** - Quando o arquivo é modificado, a diferença entre o novo conteúdo e o snapshot é registrada como uma entrada de histórico
3. **Atualização do snapshot** - O snapshot é atualizado para o novo conteúdo após cada modificação
4. **Restaurar** - Para restaurar para uma versão anterior, os diffs são aplicados em reverso a partir do snapshot

**Quando o histórico é registrado:**
- Edições de chat da IA (ferramenta `propose_edit`)
- Modificações de notas de workflow (nó `note`)
- Salvamentos manuais via comando
- Auto-detecção quando o arquivo difere do snapshot ao abrir

**Armazenamento:** O histórico de edição é armazenado em memória e limpo ao reiniciar o Obsidian. O rastreamento persistente de versões é coberto pela recuperação de arquivos integrada do Obsidian.

![Modal de Histórico de Edições](docs/images/edit_history.png)

## RAG

Geração Aumentada por Recuperação para busca inteligente no vault:

- **Arquivos suportados** - Markdown, PDF, Documentos Office (Doc, Docx, XLS, XLSX, PPTX)
- **Modo interno** - Sincronizar arquivos do vault com o Google File Search
- **Modo externo** - Usar IDs de stores existentes
- **Sincronização incremental** - Enviar apenas arquivos alterados
- **Pastas de destino** - Especificar pastas a incluir
- **Padrões de exclusão** - Padrões regex para excluir arquivos

![Configurações RAG](docs/images/setting_rag.png)

## Servidores MCP

Os servidores MCP (Model Context Protocol) fornecem ferramentas adicionais que estendem as capacidades da IA além das operações do vault.

**Configuração:**

1. Abra as configurações do plugin → seção **Servidores MCP**
2. Clique em **Adicionar servidor**
3. Digite o nome e URL do servidor
4. Configure cabeçalhos opcionais (formato JSON) para autenticação
5. Clique em **Testar conexão** para verificar e obter as ferramentas disponíveis
6. Salve a configuração do servidor

> **Nota:** O teste de conexão é obrigatório antes de salvar. Isso garante que o servidor está acessível e exibe as ferramentas disponíveis.

![Configurações de Servidores MCP](docs/images/setting_mcp.png)

**Usando ferramentas MCP:**

- **No chat:** Clique em **+** ao lado do ícone de brilho para escolher skills e servidores MCP. A seleção é mantida ao filtrar por **Todos**, **Skills** ou **MCP**.
- **Em workflows:** Use o nó `mcp` para chamar ferramentas do servidor MCP.

<img src="docs/images/mcp_skills.png" width="498" alt="Seletor de skills e servidores MCP com busca e filtros">

**Dicas de ferramentas:** Após um teste de conexão bem-sucedido, os nomes das ferramentas disponíveis são salvos e exibidos tanto nas configurações quanto na interface do chat.

### MCP Apps (UI Interativa)

Algumas ferramentas MCP retornam UI interativa que permite interagir visualmente com os resultados da ferramenta. Este recurso é baseado na [especificação MCP Apps](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps).

**Como funciona:**

- Quando uma ferramenta MCP retorna um URI de recurso `ui://` nos metadados de resposta, o plugin busca e renderiza o conteúdo HTML
- A UI é exibida em um iframe sandboxed por segurança (`sandbox="allow-scripts allow-forms"`)
- Aplicativos interativos podem chamar ferramentas MCP adicionais e atualizar o contexto através de uma ponte JSON-RPC

**No Chat:**
- MCP Apps aparece inline nas mensagens do assistente com um botão expandir/recolher
- Clique em ⊕ para expandir para tela cheia, ⊖ para recolher

**Em Workflows:**
- MCP Apps é exibido em um diálogo modal durante a execução do workflow
- O workflow pausa para permitir a interação do usuário, depois continua quando o modal é fechado

> **Segurança:** Todo o conteúdo MCP App é executado em um iframe sandboxed com permissões restritas. O iframe não pode acessar o DOM da página pai, cookies ou armazenamento local. Apenas `allow-scripts` e `allow-forms` estão habilitados.

## Skills de Agente

Estenda as capacidades da IA com instruções personalizadas, materiais de referência e fluxos de trabalho executáveis. Os skills seguem o padrão da indústria para skills de agente (ex. [OpenAI Codex](https://github.com/openai/codex) `.codex/skills/`).

- **Skills integrados** - Conhecimento específico do Obsidian (Markdown, Canvas, Bases) incluído nativamente. Baseado em [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)
- **Instruções personalizadas** - Defina comportamento específico do domínio através de arquivos `SKILL.md`
- **Materiais de referência** - Inclua guias de estilo, modelos e checklists em `references/`
- **Integração com fluxos de trabalho** - Skills podem expor fluxos de trabalho como ferramentas de Function Calling
- **Skills externos** - Instale skills compatíveis a partir do repositório oficial `takeshy/llm-hub-skills`
- **Comando slash** - Digite `/folder-name` para invocar um skill instantaneamente e enviar
- **Ativação seletiva** - Escolha quais skills estão ativos por conversa
- **Built-ins sensíveis ao contexto** - Quando um arquivo Dashboard, Canvas ou Base está aberto, o chat usa automaticamente o skill integrado correspondente em vez do skill Markdown genérico
- **Chips de skill clicáveis** - Os chips de skills ativos na área de entrada e nas mensagens do assistente são clicáveis e abrem o `SKILL.md` correspondente (skills integrados são exibidos como rótulos estáticos)
- **Recuperação de erros de workflow** - Se um workflow de skill falhar durante um chat, a chamada de ferramenta com falha mostra um botão **Abrir workflow** que abre o arquivo *e* alterna a visão do Gemini para a aba Workflow / skill para que você possa editar e reexecutar imediatamente

Crie skills da mesma forma que workflows — selecione **+ New (AI)**, marque **"Criar como agent skill"** e descreva o que deseja. A AI gera tanto as instruções do `SKILL.md` quanto o workflow. Para editar um skill existente, abra o seu `SKILL.md` e clique em **Modificar skill com IA** na aba Workflow / skill — a IA atualiza juntos o corpo das instruções e o workflow referenciado.

![Configurações de skills externos](docs/images/external_skill.png)

Os skills externos são importados do repositório oficial e copiados para a pasta `skills/` do seu vault. O painel de configurações mostra os skills instaláveis, as versões instaladas e as verificações de atualização por skill. Os skills importados usam o mesmo seletor, comandos de barra, referências e execução de fluxos de trabalho que os skills criados no vault.

> **Para instruções de configuração e exemplos, pergunte ao chat do Gemini Helper. A fonte de conhecimento OKF integrada contém a referência atual de Agent Skills.**

## Fontes de conhecimento OKF

O Gemini Helper pode ler pacotes Open Knowledge Format (OKF) como conhecimento de chat. Ative **OKF** em **Configurações → Fontes de conhecimento** e aponte-o para um diretório relativo ao vault como `Knowledge` ou `.Knowledge`.

![Configurações de OKF](docs/images/okf.png)

OKF é ideal para contexto de domínio curado: conceitos, métricas, conjuntos de dados, glossários e manuais. Ele é injetado como contexto de prompt compacto, enquanto os skills continuam sendo o lugar para comportamento reutilizável, referências e fluxos de trabalho executáveis.

O Gemini Helper também vem com um pacote OKF integrado sobre seus próprios recursos. O chat pode usar esse conhecimento integrado para responder perguntas sobre configuração do plugin, ferramentas de chat, skills, workflows, RAG, OKF, MCP, painéis, segurança e solução de problemas, sem exigir um diretório OKF separado.

![Exemplo de OKF](docs/images/okf_sample.png)

> **Para a estrutura e os limites do OKF, pergunte ao chat do Gemini Helper ou navegue pelo pacote OKF em inglês em [`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md).**

## Ontologias

Salve a [nota de exemplo sobre o desconto para associados](docs/examples/member-discount.md) no seu cofre e mantenha a propriedade `type: Ontology`. Você pode usar a nota sem configurar o OKF. No chat, abra **Knowledge → + → Ontologies** e selecione **Member discount**. Clique no nome abaixo do campo de texto para ver o diagrama gerado a partir do bloco JSON-LD (`jsonld`). Use **Edit comments** para adicionar comentários (`rdfs:comment`) à ontologia e a cada conceito.

<img src="docs/images/ontology-graph.png" alt="Condições que o comprador e o pedido devem atender para obter o desconto" width="544">

A janela carrega os casos de teste (`individuals`) e os resultados esperados (`expected`) do bloco `json` da nota. Clique em **Run locally** para executar os cinco testes sem IA. Como o número de compras anteriores não foi informado em `orderC`, o resultado esperado é **Unknown**.

<img src="docs/images/ontology-tests.png" alt="Os cinco resultados correspondem aos valores esperados" width="544">

Abra **Results and explanations** e expanda **Preferred member** em `ren`. A seção **Missing facts** mostra que falta o número de compras anteriores.

<img src="docs/images/ontology-reason.png" alt="A associação está ativa, mas o número de compras é desconhecido." width="544">

Para criar uma nota independente com a habilidade `ontology`, escolha **Knowledge → + → Create an ontology → Draft with AI**. Descreva as regras e salve o rascunho validado com **Review and save → Save and use in chat**. Se usar OKF, selecione o pacote e ative `okf-ontology` para gerar as regras com as respectivas fontes. Salve `ontology.md` na mesma pasta de `index.md`. As duas habilidades solicitam testes de valores limite e resultados esperados. Como os testes são opcionais, confira se estão no rascunho antes de salvar.

---

# Construtor de Workflows

Construa workflows automatizados de múltiplas etapas diretamente em arquivos Markdown. **Não é necessário conhecimento de programação** - apenas descreva o que você quer em linguagem natural, e a IA criará o workflow para você.

![Editor Visual de Workflows](docs/images/visual_workflow.png)

## Executando Workflows

**Da Barra Lateral:**
1. Abra a aba **Workflow / skill** na barra lateral
2. Abra um arquivo com bloco de código `workflow`
3. Selecione o workflow no dropdown (ou escolha **Browse all workflows** para pesquisar todos os workflows do vault)
4. Clique em **Run** para executar
5. Clique em **History** para ver execuções anteriores

**Da Paleta de Comandos (Run Workflow):**

Use o comando "Gemini Helper: Run Workflow" para navegar e executar workflows de qualquer lugar:

1. Abra a paleta de comandos e pesquise "Run Workflow"
2. Navegue por todos os arquivos do vault com blocos de código workflow (arquivos na pasta `workflows/` são mostrados primeiro)
3. Visualize o conteúdo do workflow e o histórico de geração por AI
4. Selecione um workflow e clique em **Run** para executar

![Modal Executar Workflow](docs/images/workflow_list.png)

Isso é útil para executar rapidamente workflows sem precisar navegar primeiro até o arquivo do workflow.

![Histórico de Workflow](docs/images/workflow_history.png)

## Criação de Workflows e Skills com IA

**Você não precisa aprender sintaxe YAML ou tipos de nós.** Simplesmente descreva seu workflow em linguagem simples:

1. Abra a aba **Workflow / skill** na barra lateral do Gemini
2. Selecione **+ New (AI)** no menu dropdown
3. Descreva o que você quer: *"Crie um workflow que resuma a nota selecionada e salve em uma pasta de resumos"*
4. Marque **"Criar como agent skill"** se deseja criar um agent skill em vez de um workflow independente
5. Selecione um modelo e clique em **Generate**
6. A IA produz primeiro um **plano** em linguagem simples — revise e clique em **OK** para prosseguir, **Replanejar** para dar feedback e regenerar o plano, ou **Cancelar**
7. Após a geração, a IA executa uma **revisão** do resultado. Se forem encontrados problemas, você pode escolher **OK** (com diálogo de confirmação), **Refinar** (regenerar usando o feedback da revisão) ou **Cancelar**. Revisões limpas avançam automaticamente
8. O workflow é salvo após você aceitar a pré-visualização final

> **Dica:** Ao usar **+ New (AI)** no dropdown em um arquivo que já tem workflows, o caminho de saída é definido como o arquivo atual por padrão. O workflow gerado será adicionado a esse arquivo.

**Criar workflow de qualquer arquivo:**

Ao abrir a aba Workflow / skill com um arquivo que não tem bloco de código workflow, um botão **"Create workflow with AI"** é exibido. Clique para gerar um novo workflow (saída padrão: `workflows/{{name}}.md`).

**Referências de Arquivos com @:**

Digite `@` no campo de descrição para referenciar arquivos:
- `@{selection}` - Seleção atual do editor
- `@{content}` - Conteúdo da nota ativa
- `@path/to/file.md` - Qualquer arquivo do vault

Quando você clica em Generate, o conteúdo do arquivo é incorporado diretamente na solicitação da IA. O frontmatter YAML é automaticamente removido.

> **Dica:** Isso é útil para criar workflows baseados em exemplos ou templates de workflow existentes em seu vault.

**Anexos de Arquivos:**

Clique no botão de anexo para anexar arquivos (imagens, PDFs, arquivos de texto) à sua solicitação de geração de workflow. Isso é útil para fornecer contexto visual ou exemplos para a IA.

**Usando LLMs Externos (Copiar Prompt / Colar Resposta):**

Você pode usar qualquer LLM externo (Claude, GPT, etc.) para gerar workflows:

1. Preencha o nome e a descrição do workflow normalmente
2. Clique em **Copy Prompt** - o prompt completo é copiado para a área de transferência
3. Cole o prompt no seu LLM preferido
4. Copie a resposta do LLM
5. Cole na área de texto **Colar Resposta** que aparece
6. Clique em **Aplicar** para criar o workflow

A resposta colada pode ser YAML puro ou um documento Markdown completo com blocos de código `` ```workflow ``. Respostas em Markdown são salvas como estão, preservando qualquer documentação incluída pelo LLM.

![Criar Workflow com IA](docs/images/create_workflow_with_ai.png)

**Controles do Modal:**

O modal de workflow com IA suporta posicionamento por arrastar e soltar e redimensionamento pelos cantos para uma melhor experiência de edição.

**Histórico de Solicitações:**

Cada workflow gerado por IA salva uma entrada de histórico acima do bloco de código do workflow, incluindo:
- Timestamp e ação (Criado/Modificado)
- Sua descrição da solicitação
- Conteúdos de arquivos referenciados (em seções recolhíveis)
**Modifique workflows existentes da mesma forma:**
1. Carregue qualquer workflow
2. Clique no botão **AI Modify** (ícone de brilho)
3. Descreva as alterações: *"Adicione uma etapa para traduzir o resumo para japonês"*
4. O mesmo fluxo de plano → geração → revisão é executado. Você pode **Refinar** o resultado da revisão quantas vezes quiser; cada Refinar dispara uma nova passagem de geração e uma revisão nova para que a revisão exibida sempre corresponda ao YAML final
5. Revise o diff antes/depois
6. Clique em **Apply Changes** para atualizar

**Modificar Skill com IA:**

Quando o arquivo ativo é um `SKILL.md`, a aba Workflow / skill mostra um botão **"Modificar skill com IA"** em vez de (ou junto com) o modificador de workflow regular. Ele edita o skill como um todo — tanto o corpo de instruções do SKILL.md *quanto* o arquivo de workflow referenciado — em uma única passagem, preservando o frontmatter do skill (name, description, entradas de workflows).

**Referência ao Histórico de Execução:**

Ao modificar um workflow com IA, você pode referenciar resultados de execuções anteriores para ajudar a IA a entender problemas:

1. Clique no botão **Referenciar histórico de execução**
2. Selecione uma execução da lista (execuções com erros são destacadas)
3. Escolha quais passos incluir (passos com erros são pré-selecionados)
4. A IA recebe os dados de entrada/saída do passo para entender o que deu errado

Isso é especialmente útil para depurar workflows - você pode dizer à IA "Corrija o erro no passo 2" e ela verá exatamente qual entrada causou a falha.

**Histórico de Solicitações:**

Ao regenerar um workflow (clicando em "Não" na prévia), todas as solicitações anteriores da sessão são passadas para a IA. Isso ajuda a IA a entender o contexto completo das suas modificações ao longo de múltiplas iterações.

**Edição Manual de Workflow:**

Edite workflows diretamente no editor visual de nós com interface drag-and-drop.

![Edição Manual de Workflow](docs/images/modify_workflow_manual.png)

**Recarregar do Arquivo:**
- Selecione **Reload from file** no dropdown para reimportar o workflow do arquivo markdown

## Início Rápido (Manual)

Você também pode escrever workflows manualmente. Adicione um bloco de código workflow a qualquer arquivo Markdown:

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

Abra a aba **Workflow / skill** na barra lateral do Gemini para executá-lo.

## Tipos de Nós Disponíveis

24 tipos de nós estão disponíveis para construção de workflows:

| Categoria | Nós |
|-----------|-----|
| Variáveis | `variable`, `set` |
| Controle | `if`, `while` |
| LLM | `command` |
| Dados | `http`, `json`, `script` |
| Notas | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| Arquivos | `file-explorer`, `file-save` |
| Prompts | `prompt-file`, `prompt-selection`, `dialog` |
| Composição | `workflow` |
| RAG | `rag-sync` |
| Externo | `mcp`, `obsidian-command` |
| Utilitário | `sleep` |

> **Para especificações detalhadas de nós e exemplos, pergunte ao chat do Gemini Helper. A fonte de conhecimento OKF integrada contém a referência atual de workflows.**

## Modo de Atalho

Atribua atalhos de teclado para executar workflows instantaneamente:

1. Adicione um campo `name:` ao seu workflow
2. Abra o arquivo de workflow e selecione o workflow no dropdown
3. Clique no ícone de teclado (⌨️) no rodapé do painel Workflow
4. Vá para Settings → Hotkeys → pesquise "Workflow: [Nome do Seu Workflow]"
5. Atribua um atalho (ex.: `Ctrl+Shift+T`)

Quando acionado por atalho:
- `prompt-file` usa o arquivo ativo automaticamente (sem diálogo)
- `prompt-selection` usa a seleção atual, ou o conteúdo completo do arquivo se não houver seleção

## Gatilhos de Eventos

Workflows podem ser acionados automaticamente por eventos do Obsidian:

![Configurações de Gatilho de Evento](docs/images/event_setting.png)

| Evento | Descrição |
|--------|-----------|
| File Created | Acionado quando um novo arquivo é criado |
| File Modified | Acionado quando um arquivo é salvo (debounce de 5s) |
| File Deleted | Acionado quando um arquivo é excluído |
| File Renamed | Acionado quando um arquivo é renomeado |
| File Opened | Acionado quando um arquivo é aberto |

**Configuração de gatilho de evento:**
1. Adicione um campo `name:` ao seu workflow
2. Abra o arquivo de workflow e selecione o workflow no dropdown
3. Clique no ícone de raio (⚡) no rodapé do painel Workflow
4. Selecione quais eventos devem acionar o workflow
5. Opcionalmente adicione um filtro de padrão de arquivo

**Exemplos de padrão de arquivo:**
- `**/*.md` - Todos os arquivos Markdown em qualquer pasta
- `journal/*.md` - Arquivos Markdown somente na pasta journal
- `*.md` - Arquivos Markdown somente na pasta raiz
- `**/{daily,weekly}/*.md` - Arquivos nas pastas daily ou weekly
- `projects/[a-z]*.md` - Arquivos começando com letra minúscula

**Variáveis de evento:** Quando acionado por um evento, estas variáveis são definidas automaticamente:

| Variável | Descrição |
|----------|-----------|
| `_eventType` | Tipo de evento: `create`, `modify`, `delete`, `rename`, `file-open` |
| `_eventFilePath` | Caminho do arquivo afetado |
| `_eventFile` | JSON com informações do arquivo (path, basename, name, extension) |
| `_eventFileContent` | Conteúdo do arquivo (para eventos create/modify/file-open) |
| `_eventOldPath` | Caminho anterior (somente para eventos rename) |

> **Nota:** Os nós `prompt-file` e `prompt-selection` usam automaticamente o arquivo do evento quando acionados por eventos. `prompt-selection` usa o conteúdo inteiro do arquivo como seleção.

---

# Painel

Para usar esses recursos, ative o plugin separado [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub).

Crie uma **página inicial / visão geral** pessoal a partir de uma grade responsiva de widgets. Um painel é um arquivo `.dashboard` que organiza **visualizações de Bases**, **arquivos**, **memos de leitura**, **páginas web**, **timelines**, **saída de workflow** e **quadros Kanban** em uma grade que pode ser arrastada e redimensionada — abra-o como qualquer nota para ver um quadro ativo e editável.

![Painel](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-overview.png)

**Criar um painel:**
- Comando: **"Gemini Helper: Criar painel"** — cria um novo quadro em `Dashboards/` e o abre
- Ou peca a IA no chat (a skill de agente integrada **dashboard** cria os arquivos `.dashboard` e os arquivos `.base` subjacentes para voce)

**Edição:** Os painéis não exigem mais um modo de edição separado. Arraste os widgets para movê-los, arraste a alça no canto inferior direito para redimensionar, use a engrenagem em cada widget para configurá-lo e use **+ Adicionar widget** na barra de ferramentas para adicionar mais. Cada widget também tem um botão de maximizar; clicar nele mostra apenas aquele widget, e o ícone de restaurar volta para a grade normal. Todas as alterações são salvas automaticamente.

![Organizar widgets](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-arrange.gif)

## Tipos de widget

Clique em **+ Adicionar widget** para escolher um tipo:

| Widget | Mostra | Configuracao principal |
|--------|-------|------------|
| **Base** | Uma visualizacao nomeada de um arquivo `.base` pela UI nativa de Bases do Obsidian (tabela / cartoes / lista) | caminho `base`, nome de `view` |
| **File** | Um arquivo do vault renderizado inline: Markdown/texto/HTML, imagens, PDF, EPUB e outros arquivos com um botão para abrir | `path`, `showHeader` |
| **Web Embed** | Uma pagina web em um iframe, com cabecalho opcional e botao para abrir no navegador | `url`, `showHeader` |
| **Workflow** | A saida de um workflow, executado headless e renderizado como Markdown ou HTML | caminho `workflow`, `output`, `refreshInterval` |
| **Kanban** | Notas como cartoes arrastaveis agrupados em colunas de status | arquivo `.kanban` opcional, filtro `tag`/`folder`, `statusProperty`, `columns`, `displayFields` |
| **Secret Manager** | Cria, pesquisa, visualiza, edita e copia segredos criptografados do vault | pasta opcional com arquivos `.encrypted` |
| **Timeline** | Publicacoes datadas com tags, imagens anexas, fixacao, filtros, posts longos recolhiveis e reescrita de rascunho com IA | `name`, `latestCount`, limites de recolhimento |
| **MemoList** | Um índice dos arquivos de memo de leitura do widget File em `Dashboards/Memos/` | nenhuma |

O widget **File** é a superfície de leitura para notas e documentos. Arquivos Markdown/texto/HTML são renderizados inline, imagens são renderizadas diretamente, e PDFs/EPUBs usam visualizações de leitura contínua. Selecione o texto e clique com o botão direito para **Copiar**, **Perguntar à IA** ou **Adicionar ao memo**. Os memos são armazenados junto com os dados do painel em `Dashboards/Memos/`, mantêm links de volta ao texto citado quando possível, e podem ser editados ou excluídos no painel de memos. Clicar em uma citação de memo salta de volta para o local de origem; enquanto o painel de memos está aberto, os trechos com memos são destacados no documento.

![Memo do widget File](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-memos.gif)

O widget **MemoList** lista os arquivos de memo do painel. Clicar em uma linha não navega para fora; ele maximiza aquele widget e abre o arquivo selecionado com seu painel de memos. Restaurar o widget volta para o MemoList.

Os widgets **Base** e **Workflow** incluem um botao **Criar com IA** para criar o arquivo `.base` ou o workflow subjacente sem sair do painel de configuracoes. Para uma base, a IA pode inspecionar suas notas com ferramentas somente leitura antes de criar, e **Editar com IA** mostra um diff com uma caixa de instrucoes adicionais para refinar antes de aplicar.

## Timeline

Capture publicacoes curtas com data diretamente em um painel. Widgets Timeline suportam entrada rapida de texto, imagens anexas, filtros, publicacoes fixadas, edicao inline, posts longos recolhiveis e reescrita assistida por IA.

Use **Editar com IA** no composer ou no editor inline para reescrever um rascunho sem sair do painel:

## Quadro Kanban

Transforme notas em um quadro de arrastar e soltar. Os cartoes sao notas que correspondem a um filtro de **tag** e/ou **pasta**, agrupados em colunas por uma **propriedade de status** do frontmatter. Arraste um cartao para outra coluna para atualizar o status dessa nota — gravado diretamente no frontmatter da nota. O quadro é totalmente interativo diretamente no painel.

As definições do quadro são salvas como arquivos YAML `.kanban` reutilizáveis em `Dashboards/Kanbans/`. Definições inline existentes são migradas para lá automaticamente. Vários dashboards podem compartilhar a mesma definição; a ordem dos cartões permanece local a cada widget.

- **Titulo e Novo** — o cabecalho mostra um titulo de quadro opcional (util quando um painel contem varios quadros) e um botao **Novo** que abre uma caixa de dialogo para inserir um titulo e escolher uma coluna, e entao cria uma nota que ja corresponde aos filtros do quadro (pasta, tag, status).
- **Previsualizar e abrir** — clique em um cartao para previsualizar sua nota em uma caixa de dialogo; o icone de abertura da caixa de dialogo salta para a nota em uma nova aba.
- **Colunas** — codificadas por cor e totalmente configuraveis; uma coluna opcional "Nao especificado" reune os cartoes cujo status nao corresponde a nenhuma coluna.
- **Ordem manual** — arraste cartoes para cima/baixo dentro de uma coluna para salvar uma ordem personalizada para o quadro.
- **Campos exibidos** — liste propriedades extras do frontmatter (por exemplo, `priority`, `due`) para mostrar em cada cartao abaixo do titulo.

Configure tudo nas configuracoes do widget:

## Secret Manager

O Secret Manager salva cada valor como um arquivo `.encrypted` separado no vault. Primeiro configure uma senha em **Configurações → Criptografia**; não é necessário ativar a criptografia dos logs de chat ou workflow.

- Crie e organize segredos em uma pasta raiz opcional (`Secrets` por padrão).
- Pesquise por nome, descrição ou metadados públicos sem descriptografar os valores secretos.
- Desbloqueie valores para visualizar, editar ou copiar; a senha fica em cache durante a sessão atual.
- Edite o valor, a descrição e os metadados públicos no diálogo de detalhes; o arquivo permanece criptografado.
- Valores em texto simples são usados apenas na memória e nunca são salvos sem criptografia no vault.

> [!WARNING]
> Nomes, descrições, metadados públicos e caminhos do vault ficam fora do texto cifrado. Coloque senhas e tokens somente no valor secreto.

> [!NOTE]
> **Os widgets de workflow leem de um cache, nao ao vivo.** Um widget de workflow so e executado pelo botao **Executar**, pela execucao de teste do editor de configuracao, ou uma vez ao abrir quando seu resultado em cache e mais antigo que o **intervalo de atualizacao automatica** (minutos; `0` = somente manual). Os resultados sao armazenados como arquivos normais do vault em `Dashboards/Data/<encoded dashboard path>.json`, portanto sincronizam/versionam como outros arquivos e entram nos workflows de push/pull. O workflow deve armazenar sua saida Markdown/HTML em uma variavel (padrao `result`).

> **Para o formato do arquivo `.dashboard`, o esquema YAML e dicas de geração com IA, pergunte ao chat do Gemini Helper. A fonte de conhecimento OKF integrada contém a referência atual de painéis.**

---

# Comum

## Modelos Suportados

### Plano Pago
| Modelo | Descrição |
|--------|-----------|
| Gemini Helium | Modelo padrão |
| Gemini 4 Carbon | Raciocínio aprofundado |
| Gemini 4 Neon | Raciocínio rápido |
| Gemini 3.8 Flash | Respostas rápidas |
| Gemini 3.5 Flash Lite | Baixo custo |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | Geração e edição de imagens |
| Gemini Nano Banana 2.1 | Geração e edição de imagens |
| Gemini 3.1 Flash Lite (Image) | Geração de imagens até 1K |

> **Modo Thinking:** Para os modelos Gemini compatíveis, escolha o nível de raciocínio no seletor ao lado do seletor de modelo (`default` / `minimal` / `low` / `medium` / `high` / `xhigh`). `default` deixa a escolha para a API do Gemini. Gemma 4 e os modelos de imagem não têm seletor. A configuração é lembrada por modelo, e as palavras-chave da mensagem não alteram mais automaticamente o nível de raciocínio.

### Plano Gratuito
| Modelo | Operações no Vault |
|--------|---------------------|
| Gemini Helium | ✅ |
| Gemini 3.8 Flash | ✅ |
| Gemini 3.5 Flash Lite | ✅ |
| Gemma 4 (31B, 26B A4B MoE) | ✅ |

## Instalação

### Community Plugins (Recomendado)
1. Abra **Configurações → Community plugins** no Obsidian
2. Selecione **Browse**
3. Pesquise por `Gemini Helper`
4. Instale e ative o plugin

### BRAT
Use o BRAT se quiser testar versões beta diretamente deste repositório.

1. Instale o plugin [BRAT](https://github.com/TfTHacker/obsidian42-brat)
2. Abra as configurações do BRAT → "Add Beta plugin"
3. Digite: `https://github.com/takeshy/obsidian-gemini-helper`
4. Ative o plugin nas configurações de Community plugins

### Manual
1. Baixe `main.js`, `manifest.json`, `styles.css` das releases
2. Crie a pasta `gemini-helper` em `.obsidian/plugins/`
3. Copie os arquivos e ative nas configurações do Obsidian

### A partir do Código-fonte
```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## Configuração

### Configurações de API
1. Obtenha a chave de API em [ai.google.dev](https://ai.google.dev)
2. Digite nas configurações do plugin
3. Selecione o plano de API (Gratuito/Pago)

![Configurações Básicas](docs/images/setting_basic.png)

### Configurações de Workspace
- **System Prompt** - Instruções adicionais para a IA
- **Tool Limits** - Controlar limites de chamadas de função
- **Pastas que a IA pode acessar automaticamente** - Lista opcional de pastas permitidas para acesso automático da IA ao vault. Deixe vazio para permitir todo o vault; use criptografia para arquivos que a IA nunca deve ler

![Limites de Ferramentas](docs/images/setting_tool_history.png)

### Criptografia

Configure as chaves que protegem o histórico de chat, os logs de workflows, arquivos criptografados individuais e o Secret Manager.

**Configuração:**

1. Defina uma senha nas configurações do plugin (armazenada com segurança usando criptografia de chave pública)

![Configuração Inicial de Criptografia](docs/images/setting_initial_encryption.png)

2. Após a configuração, ative a criptografia para cada tipo de log:
   - **Criptografar histórico de chat AI** - Criptografa arquivos de conversa de chat
   - **Criptografar logs de execução de workflows** - Criptografa arquivos de histórico de workflows

![Configurações de Criptografia](docs/images/setting_encryption.png)

Cada configuração de log pode ser ativada ou desativada separadamente. O editor de arquivos criptografados e o Secret Manager exigem apenas a configuração inicial de senha e chaves.

**Recursos:**
- **Controles separados** - Escolha quais logs criptografar (chat, workflow, ou ambos)
- **Criptografia automática** - Novos arquivos são criptografados ao salvar com base nas configurações
- **Cache de senha** - Digite a senha uma vez por sessão
- **Visualizador dedicado** - Arquivos criptografados abrem em um editor seguro com pré-visualização
- **Metadados pesquisáveis** - Adicione uma descrição e metadados chave/valor explicitamente públicos sem descriptografar o arquivo
- **Opção de descriptografia** - Remova a criptografia de arquivos individuais quando necessário

**Como funciona:**

```
[Configuração - uma vez ao definir a senha]
Senha → Gerar par de chaves (RSA) → Criptografar chave privada → Armazenar nas configurações

[Criptografia - para cada arquivo]
Conteúdo do arquivo → Criptografar com nova chave AES → Criptografar chave AES com chave pública
→ Salvar no arquivo: dados criptografados + chave privada criptografada (das configurações) + salt

[Descriptografia]
Senha + salt → Restaurar chave privada → Descriptografar chave AES → Descriptografar conteúdo
```

- Par de chaves é gerado uma vez (geração RSA é lenta), chave AES é gerada por arquivo
- Cada arquivo armazena: conteúdo criptografado + chave privada criptografada (copiada das configurações) + salt
- Os arquivos são autocontidos — descriptografáveis apenas com a senha, sem dependência do plugin

<details>
<summary>Script Python de descriptografia (clique para expandir)</summary>

```python
#!/usr/bin/env python3
"""Descriptografar arquivos Gemini Helper sem o plugin."""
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
        raise ValueError("Formato de arquivo criptografado inválido")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("Falta key ou salt no frontmatter")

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
        print(f"Uso: {sys.argv[0]} <arquivo_criptografado>")
        sys.exit(1)
    password = getpass.getpass("Senha: ")
    print(decrypt_file(sys.argv[1], password))
```

Requer: `pip install cryptography`

</details>

> **Aviso:** Se você esquecer sua senha, arquivos criptografados não podem ser recuperados. Mantenha sua senha em segurança.

> **Dica:** Para criptografar todos os arquivos em um diretório de uma vez, use um workflow. Pergunte ao chat do Gemini Helper sobre o exemplo atual de workflow `obsidian-command`.

![Fluxo de Criptografia de Arquivos](docs/images/enc.png)

**Benefícios de segurança:**
- **Protegido do chat com IA** - Arquivos criptografados não podem ser lidos pelas operações de IA no vault (ferramenta `read_note`). Isso mantém dados sensíveis como chaves de API seguros contra exposição acidental durante o chat.
- **Acesso via workflow com senha** - Workflows podem ler arquivos criptografados usando o nó `note-read`. Quando acessado, um diálogo de senha aparece, e a senha é armazenada em cache para a sessão.
- **Armazene segredos com segurança** - Em vez de escrever chaves de API diretamente nos workflows, armazene-as em arquivos criptografados. O workflow lê a chave em tempo de execução após a verificação da senha.

### Comandos de Barra
- Definir templates de prompt personalizados acionados por `/`
- Override opcional de modelo e busca por comando

![Comandos de Barra](docs/images/setting_slash_command.png)

## Requisitos

- Obsidian v0.15.0+
- Chave de API do Google AI
- Desktop e mobile suportados

## Privacidade

**Dados armazenados localmente:**
- Chave de API (armazenada nas configurações do Obsidian)
- Histórico de chat (como arquivos Markdown, opcionalmente criptografados)
- Histórico de execução de workflow (opcionalmente criptografado)
- Chaves de criptografia (chave privada criptografada com sua senha)

**Dados enviados ao Google:**
- Todas as mensagens de chat e anexos de arquivos são enviados à API do Google Gemini para processamento
- Quando RAG está habilitado, arquivos do vault são enviados ao Google File Search
- Quando Busca na Web está habilitada, consultas são enviadas ao Google Search / Tavily / Brave Search

**Dados enviados a serviços de terceiros:**
- Nós `http` de workflow podem enviar dados para qualquer URL especificada no workflow

**Servidores MCP (opcional):**
- Servidores MCP (Model Context Protocol) podem ser configurados nas configurações do plugin para nós `mcp` de workflows
- Servidores MCP são serviços externos que fornecem ferramentas e capacidades adicionais

**Notas de segurança:**
- Revise workflows antes de executar - nós `http` podem transmitir dados do vault para endpoints externos
- Nós `note` de workflow mostram um diálogo de confirmação antes de gravar arquivos (comportamento padrão)
- Comandos de barra com `confirmEdits: false` aplicarão edições de arquivo automaticamente sem mostrar botões Apply/Discard
- Credenciais sensíveis: Não armazene chaves de API ou tokens diretamente no YAML do workflow (headers `http`, configurações `mcp`, etc.). Em vez disso, armazene-os em arquivos criptografados e use o nó `note-read` para recuperá-los em tempo de execução. Workflows podem ler arquivos criptografados com solicitação de senha.

Veja os [Termos de Serviço do Google AI](https://ai.google.dev/terms) para políticas de retenção de dados.

## Licença

MIT

## Links

- [Documentação da API Gemini](https://ai.google.dev/docs)
- [Documentação de Plugins do Obsidian](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## Plugins Relacionados

> **Desde a v1.11.0, este plugin foca exclusivamente em funcionalidades relacionadas ao Gemini.**
> O suporte a CLI foi removido. Um novo plugin [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub) foi criado com suporte a CLI e múltiplos provedores de LLM (OpenAI, Claude, OpenRouter, Local LLM).

| Plugin | Descrição |
|--------|-----------|
| obsidian-gemini-helper | Focado no Gemini (RAG via File Search API) |
| obsidian-llm-hub | Suporte multi-LLM, apenas Desktop (RAG via Embedding, suporta gemini-embedding-2-preview) |
| obsidian-local-llm-hub | Apenas LLM local (RAG apenas via embeddings locais) |

## Apoie

Se você achar este plugin útil, considere me pagar um café!

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)
