# Gemini Helper per Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

Assistente AI **gratuito e open-source** per Obsidian con **Chat**, **Automazione dei Workflow** e **RAG** basato su Google Gemini.

> **Questo plugin è completamente gratuito.** Hai solo bisogno di una chiave API Google Gemini (gratuita o a pagamento) da [ai.google.dev](https://ai.google.dev).

## Caratteristiche Principali

- **Chat AI** - Risposte in streaming, allegati, operazioni sul vault, comandi slash
- **Monitoraggio uso** - Mostra token API e costo approssimativo per ogni chat ed esecuzione workflow
- **Agent Skills** - Skill riutilizzabili estendono la chat; gli skill Markdown, Canvas, Bases e Dashboard per Obsidian sono integrati
- **Skill esterni** - Installa skill versionati dal repository ufficiale `takeshy/llm-hub-skills`
- **Workflow Builder** - Automatizza attività multi-step con editor visuale e 24 tipi di nodi
- **Supporto MCP** - Usa strumenti MCP nei workflow e renderizza risorse MCP UI dentro Obsidian
- **RAG** - Retrieval-Augmented Generation per ricerca intelligente nel tuo vault
- **Fonti di conoscenza OKF** - Aggiungi bundle Open Knowledge Format come conoscenza di chat compatta
- **[Ontologie](#ontologie)** - Applica le regole in chat ed esegui i test salvati sul tuo dispositivo
- **Accesso AI alle cartelle** - Limita quali cartelle l'AI puo leggere automaticamente quando non vuoi accesso all'intero vault
- **Crittografia e Secret Manager** - Crittografa cronologia chat e log dei workflow e gestisci segreti cifrati da una dashboard
- **Cronologia Modifiche** - Traccia e ripristina le modifiche fatte dall'AI con vista diff
- **Dashboard** - Disponi viste Bases, file, promemoria di lettura, pagine web, timeline, bacheche Kanban e output dei workflow in una griglia di widget responsiva

![Interfaccia Chat](docs/images/chat.png)

## Chiave API

Questo plugin richiede una chiave API Google Gemini. Puoi scegliere tra:

| Funzionalità | Chiave API Gratuita | Chiave API a Pagamento |
|--------------|---------------------|------------------------|
| Chat base | ✅ | ✅ |
| Operazioni sul vault | ✅ | ✅ |
| Ricerca Web | ✅ | ✅ |
| RAG | ✅ (limitato) | ✅ |
| Workflow | ✅ | ✅ |
| Generazione Immagini | ❌ | ✅ |
| Modelli | Helium, Flash, Gemma | Helium, Neon, Carbon, Flash, Gemma, Image |
| Costo | **Gratuito** | Pay per use |

### Suggerimenti per la Chiave API Gratuita

- I **limiti di frequenza** sono per modello e si resettano giornalmente. Cambia modello per continuare a lavorare.
- La **sincronizzazione RAG** è limitata. Esegui "Sync Vault" quotidianamente - i file già caricati vengono saltati.

---

# Chat AI

La funzionalità Chat AI fornisce un'interfaccia di conversazione interattiva con Google Gemini, integrata con il tuo vault Obsidian.

![Generazione di immagini nella chat](docs/images/chat_image.png)

## Aprire la Chat
- Clicca l'icona Gemini nel ribbon
- Comando: "Gemini Helper: Open chat"
- Toggle: "Gemini Helper: Toggle chat / editor"

## Controlli della Chat
- **Invio** - Invia messaggio
- **Shift+Invio** - Nuova riga
- **Pulsante Stop** - Ferma la generazione
- **Pulsante +** - Nuova chat
- **Pulsante Cronologia** - Carica chat precedenti

## Input vocale e lettura ad alta voce

**Leggere le risposte** — Attiva *Leggi automaticamente le risposte* nel menu degli strumenti del Vault. Mentre è attivo, un chip sopra l'input lo segnala e la sua ✕ lo disattiva. Ogni fumetto di risposta ha inoltre un pulsante altoparlante per leggerla su richiesta o interromperla a metà frase. La velocità di lettura si regola subito sotto l'interruttore e in Impostazioni → Chat (da 0,5x a 5x; quanto accelera davvero dipende dalla voce: le voci di Windows di solito smettono di accelerare oltre circa 4x). Durante la lettura, il prompt di sistema chiede al modello una risposta parlata e breve invece di Markdown, titoli, elenchi, codice o URL.

**Inviare il testo dettato** — Attiva *Invia automaticamente il testo dettato* nelle impostazioni: l'invio avviene quando il testo incollato o dettato termina con la frase di invio (`invia` in italiano, modificabile per lingua). Funziona con la dettatura di sistema, Aqua Voice e strumenti simili.

**Conversazione vocale** — Installa [speech-popup](https://github.com/takeshy/speech-popup) e sopra il pulsante di invio comparirà un microfono. Si limita sempre ad aprire la finestra, quindi una finestra chiusa è a un clic di distanza. Durante una conversazione:

- Parla e invia dalla finestra. speech-popup marca ciò che incolla con `⟦voice-chat⟧` (`show --append`), quindi viene inviato come il tuo messaggio; un normale incolla dagli appunti resta nel campo di testo, così come uno che arriva mentre una risposta è ancora in corso.
- La risposta viene letta ad alta voce (si attiva con la conversazione) e la finestra si riapre circa 2,5 secondi dopo la fine della lettura, così la tua stessa voce sintetizzata non viene registrata.
- Disattivando la lettura dal suo chip la conversazione prosegue: la finestra si riapre dopo ogni risposta, in silenzio.
- **Per terminare**: pronuncia la frase di invio senza dettare altro (`I'm done speaking` per impostazione predefinita). speech-popup si chiude come sempre, la chat riceve un turno vuoto e lo interpreta come "ho finito", senza alcun clic. Anche Invio con la finestra vuota, la ✕ del chip e l'apertura di un'altra chat la terminano.
- Al termine la finestra resta aperta. Ciò che incolla in seguito perde solo il contrassegno: il testo finisce nel campo di testo senza essere inviato, ed è così che si detta un messaggio lungo in più parti inviandolo da soli.
- Se il PATH di Obsidian non trova l'app, indica il percorso completo in Impostazioni → Chat → *Comando speech-popup*. Gli errori vengono mostrati con il comando e il relativo messaggio.
- Su Obsidian Flatpak consenti una volta il portale verso l'host con `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian`, poi indica sopra il percorso completo dell'eseguibile sull'host (ad esempio `/home/you/.local/bin/speech-popup`); i comandi passano per `flatpak-spawn --host`. Snap non ha un portale equivalente: usa l'AppImage o il Flatpak.

[Guarda la demo della conversazione vocale su YouTube](https://www.youtube.com/watch?v=w8uyateB-0s)

## Comandi Slash

Crea template di prompt riutilizzabili attivati con `/`:

- Definisci template con `{selection}` (testo selezionato) e `{content}` (nota attiva)
- Override opzionale di modello e ricerca per comando
- Digita `/` per vedere i comandi disponibili

**Default:** `/infographic` - Converte il contenuto in infografica HTML

![Esempio Infografica](docs/images/chat_infographic.png)

## Menzioni con @

Fai riferimento a file e variabili digitando `@`:

- `{selection}` - Testo selezionato
- `{content}` - Contenuto della nota attiva
- Qualsiasi file del vault - Sfoglia e inserisci (solo percorso; l'AI legge il contenuto tramite strumenti)

> [!NOTE]
> **Come funzionano `{selection}` e `{content}`:** Quando passi dalla Vista Markdown alla Vista Chat, la selezione verrebbe normalmente cancellata a causa del cambio di focus. Per preservare la tua selezione, il plugin la cattura durante il cambio di vista ed evidenzia l'area selezionata con un colore di sfondo nella Vista Markdown. L'opzione `{selection}` appare nei suggerimenti @ solo quando è stato selezionato del testo.
>
> Sia `{selection}` che `{content}` **non vengono espansi** intenzionalmente nell'area di input—poiché l'input della chat è compatto, espandere testo lungo renderebbe difficile la digitazione. Il contenuto viene espanso quando invii il messaggio, cosa che puoi verificare controllando il tuo messaggio inviato nella chat.

> [!NOTE]
> Le menzioni @ dei file del vault inseriscono solo il percorso del file — l'AI legge il contenuto tramite strumenti.

## Allegati

Allega file direttamente: Immagini (PNG, JPEG, GIF, WebP), PDF, file di testo, Audio (MP3, WAV, FLAC, AAC, Opus, OGG), Video (MP4, WebM, MOV, AVI, MKV)

## Function Calling (Operazioni sul Vault)

L'AI può interagire con il tuo vault usando questi strumenti:

| Strumento | Descrizione |
|-----------|-------------|
| `read_note` | Legge il contenuto di una nota |
| `create_note` | Crea nuove note |
| `propose_edit` | Modifica con dialogo di conferma |
| `propose_delete` | Elimina con dialogo di conferma |
| `bulk_propose_edit` | Modifica multipla di file con dialogo di selezione |
| `bulk_propose_delete` | Eliminazione multipla di file con dialogo di selezione |
| `search_notes` | Cerca nel vault per nome o contenuto |
| `list_notes` | Elenca le note in una cartella |
| `rename_note` | Rinomina/sposta note |
| `create_folder` | Crea nuove cartelle |
| `list_folders` | Elenca le cartelle nel vault |
| `get_active_note_info` | Ottiene informazioni sulla nota attiva |
| `get_rag_sync_status` | Controlla lo stato della sincronizzazione RAG |
| `bulk_propose_rename` | Rinomina in massa di più file con finestra di selezione |

### Modalità Strumenti Vault

Fai clic sull’icona del database accanto al campo di testo per scegliere gli strumenti del vault che l’IA può usare.

| Modalità | Descrizione | Strumenti Disponibili |
|----------|-------------|----------------------|
| **Vault: Tutti** | Accesso completo al vault | Tutti gli strumenti |
| **Vault: Senza ricerca** | Esclude gli strumenti di ricerca | Tutti tranne `search_notes`, `list_notes` |
| **Vault: Sola lettura** | Impedisce modifiche a note e cartelle | Ricerca e lettura |
| **Vault: Disattivato** | Nessun accesso al vault | Nessuno |

<img src="docs/images/vault.png" width="492" alt="Modalità di accesso al vault e selezione automatica degli strumenti nella chat">

**Quando usare ogni modalità:**

- **Vault: Tutti** - Modalità predefinita per uso generale. L'AI può leggere, scrivere e cercare nel tuo vault.
- **Vault: Senza ricerca** - Usala quando vuoi cercare solo con RAG, o quando conosci già il file di destinazione. Questo evita ricerche ridondanti nel vault, risparmiando token e migliorando il tempo di risposta.
- **Vault: Disattivato** - Usala quando non hai bisogno di accesso al vault.

> **Nota:** RAG, Web Search, strumenti Vault e MCP possono essere tutti usati contemporaneamente tramite l'API Interactions.

### Accesso AI alle cartelle

In **Impostazioni → Workspace → Cartelle a cui l'AI puo accedere automaticamente**, puoi scegliere opzionalmente quali cartelle l'AI puo leggere automaticamente. Usalo quando ci sono directory che non vuoi che l'AI legga a meno che tu non alleghi o riferisca esplicitamente i file.

- Lascia vuoto per consentire all'AI di accedere all'intero vault tramite operazioni Vault automatiche
- Inserisci cartelle relative al vault come `Public` o `Shared/Docs`, separate da virgole
- L'accesso alla cartella root non si specifica con `/`, `.` o un percorso vuoto. Vuoto significa nessuna restrizione di cartelle, quindi consente l'intero vault
- I segmenti di percorso `.` e `..` vengono rifiutati
- Questa impostazione limita le operazioni Vault automatiche in Chat e nei workflow di comando AI. Non limita recupero RAG, allegati manuali, strumenti MCP, script o nodi workflow note diretti
- Per file che l'AI non deve mai leggere, usa la crittografia invece di affidarti solo allo scope delle cartelle

## Modifica Sicura

Quando l'AI usa `propose_edit`:
1. Un dialogo di conferma mostra le modifiche proposte
2. Clicca **Applica** per scrivere le modifiche nel file
3. Clicca **Annulla** per cancellare senza modificare il file

> Le modifiche NON vengono scritte finché non confermi.

## Cronologia Modifiche

Traccia e ripristina le modifiche apportate alle tue note:

- **Tracciamento automatico** - Tutte le modifiche AI (chat, workflow) e le modifiche manuali vengono registrate
- **Accesso dal menu file** - Clicca con il tasto destro su un file markdown per accedere a:
  - **Snapshot** - Salva lo stato attuale come snapshot
  - **History** - Apri il modale della cronologia modifiche

- **Palette comandi** - Disponibile anche tramite il comando "Show edit history"
- **Vista diff** - Vedi esattamente cosa è cambiato con aggiunte/eliminazioni colorate
- **Ripristina** - Torna a qualsiasi versione precedente con un clic
- **Copia** - Salva una versione storica come nuovo file (nome predefinito: `{filename}_{datetime}.md`)
- **Modale ridimensionabile** - Trascina per spostare, ridimensiona dagli angoli

**Visualizzazione diff:**
- Le righe `+` esistevano nella versione precedente
- Le righe `-` sono state aggiunte nella versione più recente

**Come funziona:**

La cronologia modifiche usa un approccio basato su snapshot:

1. **Creazione snapshot** - Quando un file viene aperto per la prima volta o modificato dall'AI, viene salvato uno snapshot del suo contenuto
2. **Registrazione diff** - Quando il file viene modificato, la differenza tra il nuovo contenuto e lo snapshot viene registrata come voce della cronologia
3. **Aggiornamento snapshot** - Lo snapshot viene aggiornato al nuovo contenuto dopo ogni modifica
4. **Ripristino** - Per ripristinare una versione precedente, i diff vengono applicati al contrario dallo snapshot

**Quando viene registrata la cronologia:**
- Modifiche chat AI (strumento `propose_edit`)
- Modifiche note workflow (nodo `note`)
- Salvataggi manuali tramite comando
- Auto-rilevamento quando il file differisce dallo snapshot all'apertura

**Archiviazione:** La cronologia delle modifiche è memorizzata in memoria e viene cancellata al riavvio di Obsidian. Il tracciamento persistente delle versioni è coperto dal recupero file integrato di Obsidian.

![Modale Cronologia Modifiche](docs/images/edit_history.png)

## RAG

Retrieval-Augmented Generation per ricerca intelligente nel vault:

- **File supportati** - Markdown, PDF, Documenti Office (Doc, Docx, XLS, XLSX, PPTX)
- **Modalità interna** - Sincronizza i file del vault con Google File Search
- **Modalità esterna** - Usa ID di store esistenti
- **Sincronizzazione incrementale** - Carica solo i file modificati
- **Cartelle target** - Specifica le cartelle da includere
- **Pattern di esclusione** - Pattern regex per escludere file

![Impostazioni RAG](docs/images/setting_rag.png)

## Server MCP

I server MCP (Model Context Protocol) forniscono strumenti aggiuntivi che estendono le capacità dell'AI oltre le operazioni del vault.

**Configurazione:**

1. Apri le impostazioni del plugin → sezione **Server MCP**
2. Clicca su **Aggiungi server**
3. Inserisci il nome e l'URL del server
4. Configura gli header opzionali (formato JSON) per l'autenticazione
5. Clicca su **Test connessione** per verificare e recuperare gli strumenti disponibili
6. Salva la configurazione del server

> **Nota:** Il test di connessione è obbligatorio prima del salvataggio. Questo garantisce che il server sia raggiungibile e mostra gli strumenti disponibili.

![Impostazioni Server MCP](docs/images/setting_mcp.png)

**Utilizzo degli strumenti MCP:**

- **Nella chat:** Fai clic su **+** accanto all’icona delle scintille per scegliere le skill e i server MCP. La selezione viene mantenuta quando filtri per **Tutti**, **Skill** o **MCP**.
- **Nei workflow:** Usa il nodo `mcp` per chiamare gli strumenti del server MCP.

<img src="docs/images/mcp_skills.png" width="498" alt="Selettore di skill e server MCP con ricerca e filtri">

**Suggerimenti strumenti:** Dopo un test di connessione riuscito, i nomi degli strumenti disponibili vengono salvati e visualizzati sia nelle impostazioni che nell'interfaccia della chat.

### MCP Apps (UI Interattiva)

Alcuni strumenti MCP restituiscono UI interattiva che permette di interagire visivamente con i risultati dello strumento. Questa funzionalità è basata sulla [specifica MCP Apps](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps).

**Come funziona:**

- Quando uno strumento MCP restituisce un URI risorsa `ui://` nei metadati della risposta, il plugin recupera e renderizza il contenuto HTML
- L'UI viene visualizzata in un iframe sandboxed per sicurezza (`sandbox="allow-scripts allow-forms"`)
- Le applicazioni interattive possono chiamare strumenti MCP aggiuntivi e aggiornare il contesto tramite un bridge JSON-RPC

**Nella Chat:**
- MCP Apps appare inline nei messaggi dell'assistente con un pulsante espandi/comprimi
- Clicca su ⊕ per espandere a schermo intero, ⊖ per comprimere

**Nei Workflow:**
- MCP Apps viene visualizzato in una finestra di dialogo modale durante l'esecuzione del workflow
- Il workflow si mette in pausa per permettere l'interazione dell'utente, poi continua quando il modale viene chiuso

> **Sicurezza:** Tutto il contenuto MCP App viene eseguito in un iframe sandboxed con permessi limitati. L'iframe non può accedere al DOM della pagina padre, ai cookie o al localStorage. Solo `allow-scripts` e `allow-forms` sono abilitati.

## Skill dell'Agente

Estendi le capacità dell'IA con istruzioni personalizzate, materiali di riferimento e workflow eseguibili. Gli skill seguono il modello standard del settore per gli skill dell'agente (es. [OpenAI Codex](https://github.com/openai/codex) `.codex/skills/`).

- **Skill integrati** - Conoscenza specifica di Obsidian (Markdown, Canvas, Bases) inclusa immediatamente. Basato su [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)
- **Istruzioni personalizzate** - Definisci il comportamento specifico del dominio tramite file `SKILL.md`
- **Materiali di riferimento** - Includi guide di stile, modelli e checklist in `references/`
- **Integrazione dei workflow** - Gli skill possono esporre workflow come strumenti di Function Calling
- **Skill esterni** - Installa skill compatibili dal repository ufficiale `takeshy/llm-hub-skills`
- **Comando slash** - Digita `/folder-name` per invocare uno skill istantaneamente e inviare
- **Attivazione selettiva** - Scegli quali skill sono attivi per conversazione
- **Skill integrati contestuali** - Quando è aperto un file Dashboard, Canvas o Base, la chat usa automaticamente lo skill integrato corrispondente al posto dello skill Markdown generico
- **Chip skill cliccabili** - I chip degli skill attivi nell'area di input e sui messaggi dell'assistente sono cliccabili e aprono il `SKILL.md` corrispondente (gli skill integrati sono mostrati come etichette statiche)
- **Ripristino da errori di workflow** - Se un workflow di skill fallisce durante una chat, la chiamata dello strumento fallita mostra un pulsante **Apri workflow** che apre il file *e* sposta la vista Gemini sulla scheda Workflow / skill, cosi puoi modificare e rieseguire subito

Crea gli skill allo stesso modo dei workflow — seleziona **+ New (AI)**, attiva **"Crea come agent skill"** e descrivi cosa vuoi. L'AI genera sia le istruzioni del `SKILL.md` che il workflow. Per modificare uno skill esistente, apri il suo `SKILL.md` e clicca **Modifica skill con AI** nella scheda Workflow / skill — l'AI aggiorna insieme il corpo delle istruzioni e il workflow referenziato.

![Impostazioni skill esterni](docs/images/external_skill.png)

Gli skill esterni vengono importati dal repository ufficiale e copiati nella cartella `skills/` del tuo vault. Il pannello delle impostazioni mostra gli skill installabili, le versioni installate e i controlli di aggiornamento per ogni skill. Gli skill importati usano lo stesso selettore, gli stessi comandi slash, riferimenti ed esecuzione dei workflow degli skill creati nel vault.

> **Per le istruzioni di configurazione e gli esempi, chiedi alla chat di Gemini Helper. La fonte di conoscenza OKF integrata contiene il riferimento aggiornato per gli Agent Skills.**

## Fonti di conoscenza OKF

Gemini Helper puo leggere bundle Open Knowledge Format (OKF) come conoscenza di chat. Abilita **OKF** in **Impostazioni → Fonti di conoscenza**, quindi puntalo a una directory relativa al vault come `Knowledge` o `.Knowledge`.

![Impostazioni OKF](docs/images/okf.png)

OKF e ideale per un contesto di dominio curato: concetti, metriche, dataset, glossari e playbook. Viene iniettato come contesto di prompt compatto, mentre gli skill restano il luogo per comportamenti riutilizzabili, riferimenti e workflow eseguibili.

Gemini Helper include anche un bundle OKF integrato sulle proprie funzionalità. La chat può usare questa conoscenza integrata per rispondere a domande su configurazione del plugin, strumenti di chat, skill, workflow, RAG, OKF, MCP, dashboard, sicurezza e risoluzione dei problemi, senza richiedere una directory OKF separata.

![Esempio OKF](docs/images/okf_sample.png)

> **Per la struttura e i limiti di OKF, chiedi alla chat di Gemini Helper oppure sfoglia il bundle OKF in inglese in [`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md).**

## Ontologie

Salva la [nota di esempio sullo sconto per i soci](docs/examples/member-discount.md) nel vault mantenendo la proprietà `type: Ontology`. Puoi usarla senza configurare OKF. Nella chat apri **Knowledge → + → Ontologies** e seleziona **Member discount**. Fai clic sul nome sotto il campo di testo per vedere il diagramma generato dal blocco JSON-LD (`jsonld`). Con **Edit comments** puoi aggiungere commenti (`rdfs:comment`) all’ontologia e ai singoli concetti.

<img src="docs/images/ontology-graph.png" alt="Condizioni che l’acquirente e l’ordine devono soddisfare per ottenere lo sconto" width="544">

La finestra carica i casi di test (`individuals`) e i risultati attesi (`expected`) dal blocco `json` della nota. Seleziona **Run locally** per eseguire i cinque test senza IA. Per `orderC` manca il numero di acquisti precedenti, quindi il risultato atteso è **Unknown**.

<img src="docs/images/ontology-tests.png" alt="Tutti e cinque i risultati corrispondono a quelli attesi" width="544">

Apri **Results and explanations** ed espandi **Preferred member** sotto `ren`. In **Missing facts** puoi vedere che manca il numero di acquisti precedenti.

<img src="docs/images/ontology-reason.png" alt="L’iscrizione è attiva, ma il numero di acquisti è sconosciuto." width="544">

Per creare una nota autonoma con la skill `ontology`, scegli **Knowledge → + → Create an ontology → Draft with AI**. Descrivi le regole e salva la bozza convalidata con **Review and save → Save and use in chat**. Se usi OKF, seleziona il pacchetto e attiva `okf-ontology` per creare le regole con le relative fonti. Salva `ontology.md` accanto a `index.md`. Entrambe le skill richiedono test sui valori limite e risultati attesi. I test sono facoltativi, quindi verificane la presenza prima di salvare.

---

# Workflow Builder

Costruisci workflow automatizzati multi-step direttamente nei file Markdown. **Non è richiesta conoscenza di programmazione** - descrivi semplicemente ciò che vuoi in linguaggio naturale, e l'AI creerà il workflow per te.

![Editor Visuale dei Workflow](docs/images/visual_workflow.png)

## Esecuzione dei Workflow

**Dalla Sidebar:**
1. Apri la scheda **Workflow / skill** nella sidebar
2. Apri un file con blocco di codice `workflow`
3. Seleziona il workflow dal menu a tendina (o scegli **Browse all workflows** per cercare tutti i workflow nel vault)
4. Clicca **Run** per eseguire
5. Clicca **History** per vedere le esecuzioni passate

**Dalla Palette Comandi (Run Workflow):**

Usa il comando "Gemini Helper: Run Workflow" per navigare ed eseguire workflow da qualsiasi punto:

1. Apri la palette comandi e cerca "Run Workflow"
2. Naviga tra tutti i file del vault con blocchi di codice workflow (i file nella cartella `workflows/` sono mostrati per primi)
3. Visualizza l'anteprima del contenuto del workflow e la cronologia di generazione AI
4. Seleziona un workflow e clicca **Run** per eseguire

![Modal Esegui Workflow](docs/images/workflow_list.png)

Questo è utile per eseguire rapidamente workflow senza dover prima navigare al file del workflow.

![Cronologia Workflow](docs/images/workflow_history.png)

## Creazione di Workflow e Skill con AI

**Non hai bisogno di imparare la sintassi YAML o i tipi di nodo.** Descrivi semplicemente il tuo workflow in linguaggio naturale:

1. Apri la scheda **Workflow / skill** nella sidebar di Gemini
2. Seleziona **+ New (AI)** dal menu a tendina
3. Descrivi cosa vuoi: *"Crea un workflow che riassuma la nota selezionata e la salvi in una cartella summaries"*
4. Seleziona **"Crea come agent skill"** se vuoi creare un agent skill invece di un workflow autonomo
5. Seleziona un modello e clicca **Generate**
6. L'AI produce prima un **piano** in linguaggio semplice — controllalo e clicca **OK** per continuare, **Ripianifica** per dare feedback e rigenerare il piano, o **Annulla** per interrompere
7. Dopo la generazione, l'AI esegue una **revisione** del risultato. Se vengono trovati problemi puoi scegliere **OK** (con dialogo di conferma), **Affina** (rigenera con il feedback della revisione), o **Annulla**. Le revisioni pulite avanzano automaticamente
8. Il workflow viene salvato quando accetti l'anteprima finale

> **Suggerimento:** Quando usi **+ New (AI)** dal menu a tendina su un file che ha già workflow, il percorso di output viene impostato sul file corrente per default. Il workflow generato verrà aggiunto a quel file.

**Crea workflow da qualsiasi file:**

Quando apri la scheda Workflow / skill con un file che non ha un blocco di codice workflow, viene mostrato un pulsante **"Create workflow with AI"**. Cliccalo per generare un nuovo workflow (output predefinito: `workflows/{{name}}.md`).

**Riferimenti File con @:**

Digita `@` nel campo descrizione per riferire file:
- `@{selection}` - Selezione corrente dell'editor
- `@{content}` - Contenuto della nota attiva
- `@path/to/file.md` - Qualsiasi file del vault

Quando clicchi Generate, il contenuto del file viene incorporato direttamente nella richiesta AI. Il frontmatter YAML viene automaticamente rimosso.

> **Suggerimento:** Questo è utile per creare workflow basati su esempi o template di workflow esistenti nel tuo vault.

**Allegati File:**

Clicca il pulsante allegati per allegare file (immagini, PDF, file di testo) alla tua richiesta di generazione workflow. Questo è utile per fornire contesto visivo o esempi all'AI.

**Utilizzo di LLM Esterni (Copia Prompt / Incolla Risposta):**

Puoi utilizzare qualsiasi LLM esterno (Claude, GPT, ecc.) per generare workflow:

1. Compila il nome e la descrizione del workflow come al solito
2. Clicca **Copy Prompt** - il prompt completo viene copiato negli appunti
3. Incolla il prompt nel tuo LLM preferito
4. Copia la risposta del LLM
5. Incollala nell'area di testo **Incolla Risposta** che appare
6. Clicca **Applica** per creare il workflow

La risposta incollata può essere YAML grezzo o un documento Markdown completo con blocchi di codice `` ```workflow ``. Le risposte Markdown vengono salvate così come sono, preservando qualsiasi documentazione inclusa dal LLM.

![Crea Workflow con AI](docs/images/create_workflow_with_ai.png)

**Controlli del Modal:**

Il modal del workflow AI supporta il posizionamento drag-and-drop e il ridimensionamento dagli angoli per una migliore esperienza di modifica.

**Cronologia Richieste:**

Ogni workflow generato da AI salva una voce di cronologia sopra il blocco di codice del workflow, includendo:
- Timestamp e azione (Creato/Modificato)
- La tua descrizione della richiesta
- Contenuti dei file riferiti (in sezioni collassabili)
**Modifica i workflow esistenti allo stesso modo:**
1. Carica un workflow qualsiasi
2. Clicca il pulsante **AI Modify** (icona scintilla)
3. Descrivi le modifiche: *"Aggiungi uno step per tradurre il riassunto in giapponese"*
4. Si esegue lo stesso flusso piano → generazione → revisione. Puoi **Affinare** il risultato della revisione tutte le volte che vuoi; ogni Affina attiva una nuova passata di generazione e una nuova revisione, cosi la revisione mostrata corrisponde sempre allo YAML finale
5. Rivedi il diff prima/dopo
6. Clicca **Apply Changes** per aggiornare

**Modifica skill con AI:**

Quando il file attivo è un `SKILL.md`, la scheda Workflow / skill mostra un pulsante **"Modifica skill con AI"** al posto (o accanto) del modificatore di workflow standard. Modifica lo skill nel suo insieme — sia il corpo delle istruzioni SKILL.md *che* il file di workflow referenziato — in una sola passata, preservando il frontmatter dello skill (name, description, voci workflows).

**Riferimento alla Cronologia di Esecuzione:**

Quando modifichi un workflow con AI, puoi fare riferimento ai risultati delle esecuzioni precedenti per aiutare l'AI a capire i problemi:

1. Clicca il pulsante **Riferimento cronologia esecuzione**
2. Seleziona un'esecuzione dalla lista (le esecuzioni con errori sono evidenziate)
3. Scegli quali passaggi includere (i passaggi con errori sono preselezionati)
4. L'AI riceve i dati di input/output del passaggio per capire cosa è andato storto

Questo è particolarmente utile per il debug dei workflow - puoi dire all'AI "Correggi l'errore nel passaggio 2" e vedrà esattamente quale input ha causato l'errore.

**Cronologia Richieste:**

Quando rigeneri un workflow (cliccando "No" nell'anteprima), tutte le richieste precedenti della sessione vengono passate all'AI. Questo aiuta l'AI a capire il contesto completo delle tue modifiche attraverso più iterazioni.

**Modifica Manuale dei Workflow:**

Modifica i workflow direttamente nell'editor visuale dei nodi con interfaccia drag-and-drop.

![Modifica Manuale Workflow](docs/images/modify_workflow_manual.png)

**Ricarica da File:**
- Seleziona **Reload from file** dal menu a tendina per reimportare il workflow dal file markdown

## Guida Rapida (Manuale)

Puoi anche scrivere workflow manualmente. Aggiungi un blocco di codice workflow a qualsiasi file Markdown:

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

Apri la scheda **Workflow / skill** nella sidebar di Gemini per eseguirlo.

## Tipi di Nodo Disponibili

24 tipi di nodo sono disponibili per costruire workflow:

| Categoria | Nodi |
|-----------|------|
| Variabili | `variable`, `set` |
| Controllo | `if`, `while` |
| LLM | `command` |
| Dati | `http`, `json`, `script` |
| Note | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| File | `file-explorer`, `file-save` |
| Prompt | `prompt-file`, `prompt-selection`, `dialog` |
| Composizione | `workflow` |
| RAG | `rag-sync` |
| Esterni | `mcp`, `obsidian-command` |
| Utilità | `sleep` |

> **Per specifiche dettagliate sui nodi ed esempi, chiedi alla chat di Gemini Helper. La fonte di conoscenza OKF integrata contiene il riferimento aggiornato per i workflow.**

## Modalità Hotkey

Assegna scorciatoie da tastiera per eseguire workflow istantaneamente:

1. Aggiungi un campo `name:` al tuo workflow
2. Apri il file del workflow e seleziona il workflow dal menu a tendina
3. Clicca l'icona della tastiera (⌨️) nel footer del pannello Workflow
4. Vai in Impostazioni → Hotkeys → cerca "Workflow: [Nome del Tuo Workflow]"
5. Assegna un hotkey (es. `Ctrl+Shift+T`)

Quando attivato da hotkey:
- `prompt-file` usa automaticamente il file attivo (nessun dialogo)
- `prompt-selection` usa la selezione corrente, o il contenuto completo del file se non c'è selezione

## Trigger degli Eventi

I workflow possono essere attivati automaticamente dagli eventi di Obsidian:

![Impostazioni Trigger Eventi](docs/images/event_setting.png)

| Evento | Descrizione |
|--------|-------------|
| File Created | Attivato quando viene creato un nuovo file |
| File Modified | Attivato quando un file viene salvato (debounced 5s) |
| File Deleted | Attivato quando un file viene eliminato |
| File Renamed | Attivato quando un file viene rinominato |
| File Opened | Attivato quando un file viene aperto |

**Configurazione trigger eventi:**
1. Aggiungi un campo `name:` al tuo workflow
2. Apri il file del workflow e seleziona il workflow dal menu a tendina
3. Clicca l'icona del fulmine (⚡) nel footer del pannello Workflow
4. Seleziona quali eventi devono attivare il workflow
5. Opzionalmente aggiungi un filtro per pattern di file

**Esempi di pattern file:**
- `**/*.md` - Tutti i file Markdown in qualsiasi cartella
- `journal/*.md` - File Markdown solo nella cartella journal
- `*.md` - File Markdown solo nella cartella root
- `**/{daily,weekly}/*.md` - File nelle cartelle daily o weekly
- `projects/[a-z]*.md` - File che iniziano con lettera minuscola

**Variabili degli eventi:** Quando attivato da un evento, queste variabili vengono impostate automaticamente:

| Variabile | Descrizione |
|-----------|-------------|
| `_eventType` | Tipo di evento: `create`, `modify`, `delete`, `rename`, `file-open` |
| `_eventFilePath` | Percorso del file interessato |
| `_eventFile` | JSON con informazioni sul file (path, basename, name, extension) |
| `_eventFileContent` | Contenuto del file (per eventi create/modify/file-open) |
| `_eventOldPath` | Percorso precedente (solo per eventi rename) |

> **Nota:** I nodi `prompt-file` e `prompt-selection` usano automaticamente il file dell'evento quando attivati da eventi. `prompt-selection` usa l'intero contenuto del file come selezione.

---

# Dashboard

Per usare queste funzioni, attiva il plugin separato [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub).

Crea una **pagina home / panoramica** personale da una griglia responsiva di widget. Una dashboard è un file `.dashboard` che organizza **viste Bases**, **file**, **promemoria di lettura**, **pagine web**, **timeline**, **output di workflow** e **bacheche Kanban** in una griglia trascinabile e ridimensionabile — aprila come qualsiasi nota per vedere una bacheca live e modificabile.

![Dashboard](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-overview.png)

**Creare una dashboard:**
- Comando: **«Gemini Helper: Crea dashboard»** — crea una nuova board in `Dashboards/` e la apre
- Oppure chiedilo all'IA nella chat (la skill di agente integrata **dashboard** crea i file `.dashboard` e i file `.base` sottostanti per te)

**Modifica:** Le dashboard non richiedono più una modalità di modifica separata. Trascina i widget per spostarli, trascina la maniglia in basso a destra per ridimensionarli, usa l'icona a ingranaggio su ogni widget per le impostazioni e usa **+ Aggiungi widget** nella barra degli strumenti per aggiungerne altri. Ogni widget ha anche un pulsante di massimizzazione: cliccandolo viene mostrato solo quel widget, e l'icona di ripristino torna alla griglia normale. Tutte le modifiche vengono salvate automaticamente.

![Organizzare i widget](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-arrange.gif)

## Tipi di widget

Fai clic su **+ Aggiungi widget** per scegliere un tipo:

| Widget | Mostra | Configurazione chiave |
|--------|-------|------------|
| **Base** | Una vista con nome di un file `.base` tramite l'interfaccia Bases nativa di Obsidian (tabella / schede / elenco) | percorso `base`, nome `view` |
| **File** | Un file del vault renderizzato inline: Markdown/testo/HTML, immagini, PDF, EPUB e altri file con un pulsante di apertura | `path`, `showHeader` |
| **Web Embed** | Una pagina web in un iframe, con intestazione opzionale e pulsante per aprire nel browser | `url`, `showHeader` |
| **Workflow** | L'output di un workflow, eseguito in modalità headless e renderizzato come Markdown o HTML | percorso `workflow`, `output`, `refreshInterval` |
| **Kanban** | Note come schede trascinabili raggruppate in colonne di stato | file `.kanban` opzionale, filtro `tag`/`folder`, `statusProperty`, `columns`, `displayFields` |
| **Secret Manager** | Crea, cerca, visualizza, modifica e copia segreti cifrati del vault | cartella opzionale con file `.encrypted` |
| **Timeline** | Post datati con tag, immagini allegate, fissaggio, filtri, post lunghi comprimibili e riscrittura bozze assistita dall'IA | `name`, `latestCount`, limiti di compressione |
| **MemoList** | Un indice dei file di promemoria di lettura del widget File in `Dashboards/Memos/` | nessuna |

Il widget **File** è la superficie di lettura per note e documenti. I file Markdown/testo/HTML vengono renderizzati inline, le immagini vengono mostrate direttamente e i PDF/EPUB usano viste di lettura continua. Seleziona del testo e fai clic destro per **Copia**, **Chiedi all'IA** o **Aggiungi a memo**. I memo sono memorizzati accanto ai dati della dashboard in `Dashboards/Memos/`, mantengono link al testo citato quando possibile e possono essere modificati o eliminati dal pannello memo. Cliccando su una citazione di un memo si torna alla posizione di origine; mentre il pannello memo è aperto, gli intervalli dei memo sono evidenziati nel documento.

![Memo del widget File](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-memos.gif)

Il widget **MemoList** elenca i file di memo in tutta la dashboard. Cliccare su una riga non porta via dalla pagina; massimizza quel widget e apre il file selezionato con il suo pannello memo. Ripristinare il widget torna al MemoList.

I widget **Base** e **Workflow** includono un pulsante **Crea con l'IA** per creare il file `.base` o il workflow sottostante senza lasciare il pannello delle impostazioni. Per una base, l'IA può ispezionare le note con strumenti di sola lettura prima della creazione, e **Modifica con l'IA** mostra un diff con un campo per istruzioni aggiuntive per rifinire prima di applicare.

## Timeline

Cattura brevi post datati direttamente in una dashboard. I widget Timeline supportano inserimento rapido del testo, immagini allegate, filtri, post fissati, modifica inline, post lunghi comprimibili e riscrittura assistita dall'IA.

Usa **Modifica con l'IA** dal composer o dall'editor inline per riscrivere una bozza senza lasciare la dashboard:

## Board Kanban

Trasforma le note in una board drag-and-drop. Le schede sono note che corrispondono a un filtro per **tag** e/o **cartella**, raggruppate in colonne in base a una **proprietà di stato** del frontmatter. Trascina una scheda in un'altra colonna per aggiornare lo stato di quella nota — scritto direttamente nel frontmatter della nota. La board è completamente interattiva direttamente sulla dashboard.

Le definizioni delle board vengono salvate come file YAML `.kanban` riutilizzabili in `Dashboards/Kanbans/`. Le definizioni inline esistenti vengono migrate lì automaticamente. Più dashboard possono condividere la stessa definizione; l'ordine delle schede resta locale a ciascun widget.

- **Titolo e Nuova** — l'intestazione mostra un titolo della board opzionale (utile quando una dashboard contiene più board) e un pulsante **Nuova** che apre una finestra di dialogo per inserire un titolo e scegliere una colonna, quindi crea una nota che corrisponde già ai filtri della board (cartella, tag, stato).
- **Anteprima e apertura** — clicca su una scheda per visualizzarne l'anteprima della nota in una finestra di dialogo; l'icona di apertura della finestra apre la nota in una nuova scheda.
- **Colonne** — codificate per colore e completamente configurabili; una colonna opzionale «Non specificato» raccoglie le schede il cui stato non corrisponde a nessuna colonna.
- **Ordine manuale** — trascina le schede su/giù all’interno di una colonna per salvare un ordine personalizzato per la bacheca.
- **Campi visualizzati** — elenca proprietà frontmatter aggiuntive (ad es. `priority`, `due`) da mostrare su ogni scheda sotto il titolo.

Configura tutto dalle impostazioni del widget:

## Secret Manager

Secret Manager salva ogni valore come file `.encrypted` separato nel vault. Configura prima una password in **Impostazioni → Crittografia**; non è necessario attivare gli interruttori di cifratura di chat o workflow.

- Crea e organizza segreti in una cartella radice opzionale (`Secrets` per impostazione predefinita).
- Cerca per nome file, descrizione o metadati pubblici senza decifrare i valori segreti.
- Sblocca i valori per visualizzarli, modificarli o copiarli; la password viene memorizzata per la sessione corrente.
- Modifica valore, descrizione e metadati pubblici dalla finestra di dettaglio; il file resta cifrato.
- I valori in chiaro vengono usati solo in memoria e non vengono mai salvati senza cifratura nel vault.

> [!WARNING]
> Nomi, descrizioni, metadati pubblici e percorsi del vault sono memorizzati fuori dal testo cifrato. Inserisci password e token esclusivamente nel valore segreto.

> [!NOTE]
> **I widget di workflow leggono da una cache, non in tempo reale.** Un widget di workflow viene eseguito solo con il pulsante **Esegui**, l’esecuzione di prova dell’editor di configurazione, o una volta all’apertura quando il suo risultato in cache è più vecchio dell’**intervallo di aggiornamento automatico** (minuti; `0` = solo manuale). I risultati vengono salvati come normali file del vault in `Dashboards/Data/<encoded dashboard path>.json`, quindi si sincronizzano/versionano come gli altri file e sono inclusi nei workflow push/pull. Il workflow deve memorizzare il suo output Markdown/HTML in una variabile (predefinito `result`).

> **Per il formato del file `.dashboard`, lo schema YAML e i suggerimenti per la generazione con IA, chiedi alla chat di Gemini Helper. La fonte di conoscenza OKF integrata contiene il riferimento aggiornato per la dashboard.**

---

# Comune

## Modelli Supportati

### Piano a Pagamento
| Modello | Descrizione |
|---------|-------------|
| Gemini Helium | Modello predefinito |
| Gemini 4 Carbon | Ragionamento approfondito |
| Gemini 4 Neon | Ragionamento rapido |
| Gemini 3.8 Flash | Risposte rapide |
| Gemini 3.5 Flash Lite | Basso costo |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | Generazione e modifica di immagini |
| Gemini Nano Banana 2.1 | Generazione e modifica di immagini |
| Gemini 3.1 Flash Lite (Image) | Generazione di immagini fino a 1K |

> **Modalità Thinking:** Per i modelli Gemini supportati, scegli il livello di ragionamento nel selettore accanto alla scelta del modello (`default` / `minimal` / `low` / `medium` / `high` / `xhigh`). `default` lascia la scelta all'API Gemini. Gemma 4 e i modelli di immagini non hanno il selettore. L'impostazione viene ricordata per ogni modello e le parole chiave del messaggio non cambiano più automaticamente il livello di ragionamento.

### Piano Gratuito
| Modello | Operazioni sul Vault |
|---------|----------------------|
| Gemini Helium | ✅ |
| Gemini 3.8 Flash | ✅ |
| Gemini 3.5 Flash Lite | ✅ |
| Gemma 4 (31B, 26B A4B MoE) | ✅ |

## Installazione

### Community Plugins (Consigliato)
1. Apri **Impostazioni → Community plugins** in Obsidian
2. Seleziona **Browse**
3. Cerca `Gemini Helper`
4. Installa e abilita il plugin

### BRAT
Usa BRAT se vuoi testare versioni beta direttamente da questo repository.

1. Installa il plugin [BRAT](https://github.com/TfTHacker/obsidian42-brat)
2. Apri le impostazioni BRAT → "Add Beta plugin"
3. Inserisci: `https://github.com/takeshy/obsidian-gemini-helper`
4. Abilita il plugin nelle impostazioni dei Community plugins

### Manuale
1. Scarica `main.js`, `manifest.json`, `styles.css` dalle release
2. Crea la cartella `gemini-helper` in `.obsidian/plugins/`
3. Copia i file e abilita nelle impostazioni di Obsidian

### Da Sorgente
```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## Configurazione

### Impostazioni API
1. Ottieni la chiave API da [ai.google.dev](https://ai.google.dev)
2. Inseriscila nelle impostazioni del plugin
3. Seleziona il piano API (Gratuito/A pagamento)

![Impostazioni Base](docs/images/setting_basic.png)

### Impostazioni Workspace
- **System Prompt** - Istruzioni aggiuntive per l'AI
- **Tool Limits** - Controlla i limiti delle function call
- **Cartelle a cui l'AI puo accedere automaticamente** - Allowlist opzionale di cartelle per l'accesso automatico dell'AI al vault. Lascia vuoto per consentire l'intero vault; usa la crittografia per file che l'AI non deve mai leggere

![Limiti Strumenti](docs/images/setting_tool_history.png)

### Crittografia

Configura le chiavi che proteggono cronologia chat, log dei workflow, singoli file cifrati e Secret Manager.

**Configurazione:**

1. Imposta una password nelle impostazioni del plugin (memorizzata in modo sicuro usando crittografia a chiave pubblica)

![Configurazione Iniziale Crittografia](docs/images/setting_initial_encryption.png)

2. Dopo la configurazione, attiva la crittografia per ogni tipo di log:
   - **Crittografa cronologia chat AI** - Crittografa i file delle conversazioni chat
   - **Crittografa log di esecuzione workflow** - Crittografa i file della cronologia workflow

![Impostazioni Crittografia](docs/images/setting_encryption.png)

Ogni impostazione dei log può essere abilitata o disabilitata separatamente. L'editor dei file cifrati e Secret Manager richiedono solo la configurazione iniziale di password e chiavi.

**Funzionalità:**
- **Controlli separati** - Scegli quali log crittografare (chat, workflow o entrambi)
- **Crittografia automatica** - I nuovi file vengono crittografati al salvataggio in base alle impostazioni
- **Cache password** - Inserisci la password una volta per sessione
- **Visualizzatore dedicato** - I file crittografati si aprono in un editor sicuro con anteprima
- **Metadati ricercabili** - Aggiungi una descrizione e metadati chiave/valore esplicitamente pubblici senza decifrare il file
- **Opzione decrittografia** - Rimuovi la crittografia da singoli file quando necessario

**Come funziona:**

```
[Configurazione - una volta all'impostazione della password]
Password → Genera coppia di chiavi (RSA) → Crittografa chiave privata → Salva nelle impostazioni

[Crittografia - per ogni file]
Contenuto file → Crittografa con nuova chiave AES → Crittografa chiave AES con chiave pubblica
→ Salva nel file: dati crittografati + chiave privata crittografata (dalle impostazioni) + salt

[Decrittografia]
Password + salt → Ripristina chiave privata → Decrittografa chiave AES → Decrittografa contenuto
```

- La coppia di chiavi viene generata una volta (la generazione RSA è lenta), la chiave AES viene generata per ogni file
- Ogni file memorizza: contenuto crittografato + chiave privata crittografata (copiata dalle impostazioni) + salt
- I file sono autonomi — decrittografabili solo con la password, senza dipendenza dal plugin

<details>
<summary>Script Python di decrittografia (clicca per espandere)</summary>

```python
#!/usr/bin/env python3
"""Decrittografare file Gemini Helper senza il plugin."""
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
        raise ValueError("Formato file crittografato non valido")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("Key o salt mancante nel frontmatter")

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
        print(f"Uso: {sys.argv[0]} <file_crittografato>")
        sys.exit(1)
    password = getpass.getpass("Password: ")
    print(decrypt_file(sys.argv[1], password))
```

Richiede: `pip install cryptography`

</details>

> **Avvertenza:** Se dimentichi la password, i file crittografati non possono essere recuperati. Conserva la password in modo sicuro.

> **Suggerimento:** Per crittografare tutti i file in una directory contemporaneamente, usa un workflow. Chiedi alla chat di Gemini Helper l'esempio aggiornato di workflow `obsidian-command`.

![Flusso di Crittografia File](docs/images/enc.png)

**Vantaggi di sicurezza:**
- **Protetto dalla chat AI** - I file crittografati non possono essere letti dalle operazioni AI sul vault (strumento `read_note`). Questo mantiene i dati sensibili come le chiavi API al sicuro da esposizione accidentale durante la chat.
- **Accesso workflow con password** - I workflow possono leggere file crittografati usando il nodo `note-read`. Quando si accede, appare una finestra di dialogo per la password, e la password viene memorizzata nella cache per la sessione.
- **Archivia i segreti in sicurezza** - Invece di scrivere le chiavi API direttamente nei workflow, archiviale in file crittografati. Il workflow legge la chiave in fase di esecuzione dopo la verifica della password.

### Comandi Slash
- Definisci template di prompt personalizzati attivati con `/`
- Override opzionale di modello e ricerca per comando

![Comandi Slash](docs/images/setting_slash_command.png)

## Requisiti

- Obsidian v0.15.0+
- Chiave API Google AI
- Desktop e mobile supportati

## Privacy

**Dati memorizzati localmente:**
- Chiave API (memorizzata nelle impostazioni Obsidian)
- Cronologia chat (come file Markdown, opzionalmente crittografati)
- Cronologia esecuzione workflow (opzionalmente crittografata)
- Chiavi di crittografia (chiave privata crittografata con la tua password)

**Dati inviati a Google:**
- Tutti i messaggi della chat e gli allegati vengono inviati all'API Google Gemini per l'elaborazione
- Quando RAG è abilitato, i file del vault vengono caricati su Google File Search
- Quando la Ricerca Web è abilitata, le query vengono inviate a Google Search / Tavily / Brave Search

**Dati inviati a servizi di terze parti:**
- I nodi `http` dei workflow possono inviare dati a qualsiasi URL specificato nel workflow

**Server MCP (opzionali):**
- I server MCP (Model Context Protocol) possono essere configurati nelle impostazioni del plugin per i nodi `mcp` dei workflow
- I server MCP sono servizi esterni che forniscono strumenti e capacità aggiuntive

**Note sulla sicurezza:**
- Rivedi i workflow prima di eseguirli - i nodi `http` possono trasmettere dati del vault a endpoint esterni
- I nodi `note` dei workflow mostrano un dialogo di conferma prima di scrivere file (comportamento predefinito)
- I comandi slash con `confirmEdits: false` applicheranno automaticamente le modifiche ai file senza mostrare i pulsanti Applica/Annulla
- Credenziali sensibili: Non memorizzare chiavi API o token direttamente nel YAML del workflow (header `http`, impostazioni `mcp`, ecc.). Invece, conservali in file crittografati e usa il nodo `note-read` per recuperarli durante l'esecuzione. I workflow possono leggere file crittografati con richiesta di password.

Consulta i [Termini di Servizio Google AI](https://ai.google.dev/terms) per le politiche di conservazione dei dati.

## Licenza

MIT

## Link

- [Documentazione API Gemini](https://ai.google.dev/docs)
- [Documentazione Plugin Obsidian](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## Plugin Correlati

> **Dalla v1.11.0, questo plugin si concentra esclusivamente sulle funzionalità relative a Gemini.**
> Il supporto CLI è stato rimosso. È stato creato un nuovo plugin [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub) con supporto CLI e multi-provider LLM (OpenAI, Claude, OpenRouter, Local LLM).

| Plugin | Descrizione |
|--------|-------------|
| obsidian-gemini-helper | Focalizzato su Gemini (RAG tramite File Search API) |
| obsidian-llm-hub | Supporto multi-LLM, solo Desktop (RAG tramite Embedding, supporta gemini-embedding-2-preview) |
| obsidian-local-llm-hub | Solo LLM locale (RAG solo tramite embedding locali) |

## Supporto

Se trovi utile questo plugin, considera di offrirmi un caffè!

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)
