# Gemini Helper für Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

**Kostenloser und quelloffener** KI-Assistent für Obsidian mit **Chat**, **Workflow-Automatisierung** und **RAG**, unterstützt von Google Gemini.

> **Dieses Plugin ist vollständig kostenlos.** Sie benötigen nur einen Google Gemini API-Schlüssel (kostenlos oder kostenpflichtig) von [ai.google.dev](https://ai.google.dev).

## Highlights

- **KI-Chat** - Streaming-Antworten, Dateianhänge, Vault-Operationen, Slash-Befehle
- **Nutzungsverfolgung** - Zeigt ungefähre API-Token und Kosten pro Chat- und Workflow-Ausführung
- **Agent-Skills** - Wiederverwendbare Skills erweitern den Chat; die Skills Obsidian Markdown, Canvas, Bases und Dashboard sind integriert
- **Externe Skills** - Versionierte Skills aus dem offiziellen Repository `takeshy/llm-hub-skills` installieren
- **Workflow Builder** - Automatisieren Sie mehrstufige Aufgaben mit visuellem Node-Editor und 24 Node-Typen
- **MCP-Unterstützung** - Nutzen Sie MCP-Tools in Workflows und rendern Sie MCP-UI-Ressourcen direkt in Obsidian
- **RAG** - Retrieval-Augmented Generation für intelligente Suche in Ihrem Vault
- **OKF-Wissensquellen** - Open-Knowledge-Format-Bundles als kompaktes Chat-Wissen hinzufügen
- **[Ontologien](#ontologien)** - Regeln im Chat anwenden und gespeicherte Tests lokal ausführen
- **KI-Ordnerzugriff** - Begrenzen Sie, welche Ordner die KI automatisch lesen darf, wenn kein Zugriff auf den gesamten Vault gewünscht ist
- **Verschlüsselung & Secret Manager** - Chat-Verlauf und Workflow-Protokolle verschlüsseln und verschlüsselte Geheimnisse im Dashboard verwalten
- **Bearbeitungsverlauf** - Verfolgen und Wiederherstellen von KI-Änderungen mit Diff-Ansicht
- **Dashboard** - Ordnen Sie Bases-Ansichten, Dateien, Lesememos, Webseiten, Timelines, Kanban-Boards und Workflow-Ausgaben in einem responsiven Widget-Raster an

![Chat-Oberfläche](docs/images/chat.png)

## API-Schlüssel

Dieses Plugin benötigt einen Google Gemini API-Schlüssel. Sie können wählen zwischen:

| Funktion | Kostenloser API-Schlüssel | Kostenpflichtiger API-Schlüssel |
|----------|---------------------------|--------------------------------|
| Einfacher Chat | ✅ | ✅ |
| Vault-Operationen | ✅ | ✅ |
| Websuche | ✅ | ✅ |
| RAG | ✅ (eingeschränkt) | ✅ |
| Workflow | ✅ | ✅ |
| Bilderzeugung | ❌ | ✅ |
| Modelle | Helium, Flash, Gemma | Helium, Neon, Carbon, Flash, Gemma, Image |
| Kosten | **Kostenlos** | Nutzungsbasiert |

### Tipps für den kostenlosen API-Schlüssel

- **Rate-Limits** gelten pro Modell und werden täglich zurückgesetzt. Wechseln Sie das Modell, um weiterzuarbeiten.
- **RAG-Sync** ist eingeschränkt. Führen Sie "Sync Vault" täglich aus - bereits hochgeladene Dateien werden übersprungen.

---

# KI-Chat

Die KI-Chat-Funktion bietet eine interaktive Konversationsschnittstelle mit Google Gemini, integriert in Ihren Obsidian-Vault.

![Bilderzeugung im Chat](docs/images/chat_image.png)

## Chat öffnen
- Klicken Sie auf das Gemini-Symbol im Ribbon
- Befehl: "Gemini Helper: Open chat"
- Umschalten: "Gemini Helper: Toggle chat / editor"

## Chat-Steuerung
- **Enter** - Nachricht senden
- **Shift+Enter** - Neue Zeile
- **Stop-Schaltfläche** - Generierung stoppen
- **+-Schaltfläche** - Neuer Chat
- **Verlauf-Schaltfläche** - Frühere Chats laden

## Spracheingabe und Vorlesen

**Antworten vorlesen** — Aktivieren Sie *Antworten automatisch vorlesen* im Vault-Werkzeugmenü. Solange es an ist, weist ein Chip über der Eingabe darauf hin, und sein ✕ schaltet es wieder aus. Jede Antwortblase hat außerdem eine Lautsprecher-Schaltfläche, die diese Antwort vorliest oder mitten im Satz stoppt. Die Vorlesegeschwindigkeit lässt sich direkt unter dem Schalter und in Einstellungen → Chat ändern (0,5x bis 5x; wie schnell eine Stimme tatsächlich wird, hängt von ihr ab - Windows-Stimmen werden ab etwa 4x meist nicht schneller). Solange vorgelesen wird, bittet der System-Prompt das Modell um eine kurze gesprochene Antwort statt Markdown, Überschriften, Listen, Code oder URLs.

**Diktiertes automatisch senden** — Aktivieren Sie *Diktierten Text automatisch senden* in den Einstellungen: Endet eingefügter oder diktierter Text mit der Sendefloskel (`absenden` auf Deutsch, je Sprache editierbar), wird gesendet. Das funktioniert mit der Diktierfunktion des Betriebssystems, Aqua Voice und ähnlichen Werkzeugen.

**Sprachunterhaltung** — Installieren Sie [speech-popup](https://github.com/takeshy/speech-popup), dann erscheint über der Senden-Schaltfläche ein Mikrofon. Es öffnet immer nur das Popup, ein geschlossenes Fenster ist also einen Klick entfernt. Während einer Unterhaltung:

- Sprechen Sie und senden Sie aus dem Popup. speech-popup markiert mit `⟦voice-chat⟧`, was es einfügt (`show --append`), daher wird es als Ihre Nachricht gesendet; ein gewöhnliches Einfügen aus der Zwischenablage bleibt im Eingabefeld, ebenso eines, das während einer laufenden Antwort eintrifft.
- Die Antwort wird vorgelesen (mit der Unterhaltung eingeschaltet), und das Popup öffnet sich etwa 2,5 Sekunden nach dem Ende des Vorlesens erneut, damit die eigene Sprachausgabe nicht mit aufgenommen wird.
- Schalten Sie das Vorlesen über seinen Chip aus, läuft die Unterhaltung weiter: Das Popup öffnet sich nach jeder Antwort weiterhin, nur still.
- **Beenden**: Sagen Sie die Sendefloskel, ohne sonst etwas zu diktieren (Standard: `I'm done speaking`). speech-popup schließt wie immer, der Chat erhält einen leeren Zug und liest ihn als "fertig" - ohne einen Klick. Enter in einem leeren Popup, das ✕ auf dem Chip und das Öffnen eines anderen Chats beenden sie ebenfalls.
- Nach dem Beenden bleibt das Popup offen. Was es danach einfügt, verliert nur die Markierung: Der Text landet im Eingabefeld, ohne gesendet zu werden - so diktieren Sie eine lange Nachricht in mehreren Teilen und senden sie selbst.
- Findet der PATH von Obsidian die App nicht, tragen Sie den vollständigen Pfad unter Einstellungen → Chat → *speech-popup-Befehl* ein. Fehler werden mit Befehl und Fehlermeldung angezeigt.
- Erlauben Sie bei Flatpak-Obsidian einmalig das Host-Portal mit `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian` und tragen Sie oben den vollständigen Host-Pfad der Binärdatei ein (z. B. `/home/you/.local/bin/speech-popup`); die Befehle laufen dann über `flatpak-spawn --host`. Snap hat kein entsprechendes Portal - nutzen Sie das AppImage oder das Flatpak.

[Demo der Sprachunterhaltung auf YouTube ansehen](https://www.youtube.com/watch?v=w8uyateB-0s)

## Slash-Befehle

Erstellen Sie wiederverwendbare Prompt-Vorlagen, die mit `/` ausgelöst werden:

- Definieren Sie Vorlagen mit `{selection}` (ausgewählter Text) und `{content}` (aktive Notiz)
- Optionale Modell- und Suchüberschreibung pro Befehl
- Tippen Sie `/`, um verfügbare Befehle anzuzeigen

**Standard:** `/infographic` - Konvertiert Inhalte in HTML-Infografiken

![Infografik-Beispiel](docs/images/chat_infographic.png)

## @-Erwähnungen

Referenzieren Sie Dateien und Variablen durch Eingabe von `@`:

- `{selection}` - Ausgewählter Text
- `{content}` - Inhalt der aktiven Notiz
- Jede Vault-Datei - Durchsuchen und einfügen (nur Pfad; KI liest Inhalt über Tools)

> [!NOTE]
> **Wie `{selection}` und `{content}` funktionieren:** Wenn Sie von der Markdown-Ansicht zur Chat-Ansicht wechseln, würde die Auswahl normalerweise aufgrund des Fokuswechsels gelöscht. Um Ihre Auswahl zu bewahren, erfasst das Plugin sie beim Wechsel der Ansichten und hebt den ausgewählten Bereich mit einer Hintergrundfarbe in der Markdown-Ansicht hervor. Die Option `{selection}` erscheint nur in den @-Vorschlägen, wenn Text ausgewählt wurde.
>
> Sowohl `{selection}` als auch `{content}` werden absichtlich **nicht erweitert** im Eingabebereich – da das Chat-Eingabefeld kompakt ist, würde das Erweitern von langem Text die Eingabe erschweren. Der Inhalt wird beim Senden der Nachricht erweitert, was Sie überprüfen können, indem Sie Ihre gesendete Nachricht im Chat betrachten.

> [!NOTE]
> Vault-Datei-@-Erwähnungen fügen nur den Dateipfad ein — die KI liest den Inhalt über Tools.

## Dateianhänge

Hängen Sie Dateien direkt an: Bilder (PNG, JPEG, GIF, WebP), PDFs, Textdateien, Audio (MP3, WAV, FLAC, AAC, Opus, OGG), Video (MP4, WebM, MOV, AVI, MKV)

## Function Calling (Vault-Operationen)

Die KI kann mit Ihrem Vault über diese Tools interagieren:

| Tool | Beschreibung |
|------|--------------|
| `read_note` | Notizinhalt lesen |
| `create_note` | Neue Notizen erstellen |
| `propose_edit` | Bearbeiten mit Bestätigungsdialog |
| `propose_delete` | Löschen mit Bestätigungsdialog |
| `bulk_propose_edit` | Massenbearbeitung mehrerer Dateien mit Auswahldialog |
| `bulk_propose_delete` | Massenlöschung mehrerer Dateien mit Auswahldialog |
| `search_notes` | Vault nach Name oder Inhalt durchsuchen |
| `list_notes` | Notizen in Ordner auflisten |
| `rename_note` | Notizen umbenennen/verschieben |
| `create_folder` | Neue Ordner erstellen |
| `list_folders` | Ordner im Vault auflisten |
| `get_active_note_info` | Informationen über aktive Notiz abrufen |
| `get_rag_sync_status` | RAG-Sync-Status prüfen |
| `bulk_propose_rename` | Massenumbenennung mehrerer Dateien mit Auswahldialog |

### Vault-Tool-Modus

Klicken Sie auf das Datenbank-Symbol neben dem Eingabefeld, um die Vault-Werkzeuge für den Chat auszuwählen.

| Modus | Beschreibung | Verfügbare Tools |
|-------|--------------|------------------|
| **Vault: Alle** | Voller Vault-Zugriff | Alle Tools |
| **Vault: Ohne Suche** | Suchwerkzeuge ausschließen | Alle außer `search_notes`, `list_notes` |
| **Vault: Nur lesen** | Änderungen an Notizen und Ordnern verhindern | Suchen und lesen |
| **Vault: Aus** | Kein Vault-Zugriff | Keine |

<img src="docs/images/vault.png" width="492" alt="Vault-Zugriffsmodi und automatische Werkzeugauswahl im Chat">

**Wann welcher Modus verwendet werden sollte:**

- **Vault: Alle** - Standardmodus für allgemeine Verwendung. Die KI kann Ihren Vault lesen, schreiben und durchsuchen.
- **Vault: Ohne Suche** - Verwenden Sie diesen Modus, wenn Sie nur mit RAG suchen möchten oder wenn Sie die Zieldatei bereits kennen. Dies vermeidet redundante Vault-Suchen und spart Tokens und verbessert die Antwortzeit.
- **Vault: Aus** - Verwenden Sie diesen Modus, wenn Sie überhaupt keinen Vault-Zugriff benötigen.

> **Hinweis:** RAG, Web Search, Vault-Tools und MCP können über die Interactions API alle gleichzeitig verwendet werden.

### KI-Ordnerzugriff

Unter **Einstellungen → Workspace → Ordner, auf die KI automatisch zugreifen darf** können Sie optional auswählen, welche Ordner die KI automatisch lesen darf. Verwenden Sie dies, wenn es Verzeichnisse gibt, die die KI nur lesen soll, wenn Sie Dateien ausdrücklich anhängen oder referenzieren.

- Leer lassen, um der KI über automatische Vault-Operationen Zugriff auf den gesamten Vault zu erlauben
- Vault-relative Ordner wie `Public` oder `Shared/Docs` kommagetrennt eingeben
- Root-Zugriff wird nicht mit `/`, `.` oder einem leeren Pfad angegeben. Leer bedeutet keine Ordnerbeschränkung und erlaubt den gesamten Vault
- Pfadsegmente `.` und `..` werden abgelehnt
- Diese Einstellung begrenzt automatische Vault-Operationen in Chat und KI-Befehls-Workflows. Sie begrenzt nicht RAG-Abruf, manuelle Dateianhänge, MCP-Tools, Skripte oder direkte Workflow-Note-Nodes
- Für Dateien, die die KI niemals lesen soll, verwenden Sie Verschlüsselung, statt sich nur auf den Ordnerbereich zu verlassen

## Sicheres Bearbeiten

Wenn die KI `propose_edit` verwendet:
1. Ein Bestätigungsdialog zeigt die vorgeschlagenen Änderungen
2. Klicken Sie auf **Anwenden**, um Änderungen in die Datei zu schreiben
3. Klicken Sie auf **Verwerfen**, um ohne Änderung der Datei abzubrechen

> Änderungen werden NICHT geschrieben, bis Sie bestätigen.

## Bearbeitungsverlauf

Verfolgen und Wiederherstellen von Änderungen an Ihren Notizen:

- **Automatische Verfolgung** - Alle KI-Bearbeitungen (Chat, Workflow) und manuelle Änderungen werden aufgezeichnet
- **Dateimenü-Zugriff** - Rechtsklick auf eine Markdown-Datei für Zugriff auf:
  - **Snapshot** - Aktuellen Zustand als Snapshot speichern
  - **History** - Bearbeitungsverlauf-Modal öffnen

- **Befehlspalette** - Auch verfügbar über den Befehl "Show edit history"
- **Diff-Ansicht** - Sehen Sie genau, was sich geändert hat, mit farbcodierten Hinzufügungen/Löschungen
- **Wiederherstellen** - Mit einem Klick zu jeder früheren Version zurückkehren
- **Kopieren** - Speichere eine historische Version als neue Datei (Standardname: `{filename}_{datetime}.md`)
- **Größenveränderbares Modal** - Ziehen zum Verschieben, Größe an den Ecken ändern

**Diff-Anzeige:**
- `+` Zeilen existierten in der älteren Version
- `-` Zeilen wurden in der neueren Version hinzugefügt

**So funktioniert es:**

Der Bearbeitungsverlauf verwendet einen Snapshot-basierten Ansatz:

1. **Snapshot-Erstellung** - Wenn eine Datei zum ersten Mal geöffnet oder von der KI geändert wird, wird ein Snapshot ihres Inhalts gespeichert
2. **Diff-Aufzeichnung** - Wenn die Datei geändert wird, wird der Unterschied zwischen dem neuen Inhalt und dem Snapshot als Verlaufseintrag aufgezeichnet
3. **Snapshot-Aktualisierung** - Der Snapshot wird nach jeder Änderung auf den neuen Inhalt aktualisiert
4. **Wiederherstellen** - Um zu einer früheren Version zurückzukehren, werden Diffs vom Snapshot rückwärts angewendet

**Wann wird der Verlauf aufgezeichnet:**
- KI-Chat-Bearbeitungen (`propose_edit`-Tool)
- Workflow-Notizänderungen (`note`-Node)
- Manuelle Speicherungen über Befehl
- Auto-Erkennung, wenn die Datei beim Öffnen vom Snapshot abweicht

**Speicher:** Der Bearbeitungsverlauf wird im Arbeitsspeicher gespeichert und beim Neustart von Obsidian gelöscht. Die dauerhafte Versionsverfolgung wird durch die integrierte Dateiwiederherstellung von Obsidian abgedeckt.

![Bearbeitungsverlauf-Modal](docs/images/edit_history.png)

## RAG

Retrieval-Augmented Generation für intelligente Vault-Suche:

- **Unterstützte Dateien** - Markdown, PDF, Office-Dokumente (Doc, Docx, XLS, XLSX, PPTX)
- **Interner Modus** - Vault-Dateien mit Google File Search synchronisieren
- **Externer Modus** - Bestehende Store-IDs verwenden
- **Inkrementelle Synchronisierung** - Nur geänderte Dateien hochladen
- **Zielordner** - Ordner zum Einschließen angeben
- **Ausschlussmuster** - Regex-Muster zum Ausschließen von Dateien

![RAG-Einstellungen](docs/images/setting_rag.png)

## MCP-Server

MCP (Model Context Protocol)-Server bieten zusätzliche Werkzeuge, die die Fähigkeiten der KI über Vault-Operationen hinaus erweitern.

**Einrichtung:**

1. Plugin-Einstellungen öffnen → Abschnitt **MCP-Server**
2. Auf **Server hinzufügen** klicken
3. Servername und URL eingeben
4. Optionale Header (JSON-Format) für Authentifizierung konfigurieren
5. Auf **Verbindung testen** klicken, um zu verifizieren und verfügbare Werkzeuge abzurufen
6. Serverkonfiguration speichern

> **Hinweis:** Der Verbindungstest ist vor dem Speichern erforderlich. Dies stellt sicher, dass der Server erreichbar ist und zeigt die verfügbaren Werkzeuge an.

![MCP-Server-Einstellungen](docs/images/setting_mcp.png)

**Verwendung von MCP-Werkzeugen:**

- **Im Chat:** Klicken Sie auf **+** neben dem Funkensymbol, um Skills und MCP-Server auszuwählen. Beim Filtern nach **Alle**, **Skills** oder **MCP** bleibt die Auswahl erhalten.
- **In Workflows:** Verwenden Sie den `mcp`-Knoten, um MCP-Server-Werkzeuge aufzurufen.

<img src="docs/images/mcp_skills.png" width="498" alt="Auswahl von Skills und MCP-Servern mit Suchfeld und Filtern">

**Werkzeughinweise:** Nach einem erfolgreichen Verbindungstest werden die Namen der verfügbaren Werkzeuge gespeichert und sowohl in den Einstellungen als auch in der Chat-Oberfläche angezeigt.

### MCP Apps (Interaktive UI)

Einige MCP-Werkzeuge geben interaktive UI zurück, die es Ihnen ermöglicht, visuell mit den Werkzeugergebnissen zu interagieren. Diese Funktion basiert auf der [MCP Apps-Spezifikation](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps).

**So funktioniert es:**

- Wenn ein MCP-Werkzeug einen `ui://`-Ressourcen-URI in seinen Antwort-Metadaten zurückgibt, ruft das Plugin den HTML-Inhalt ab und rendert ihn
- Die UI wird aus Sicherheitsgründen in einem Sandbox-iframe angezeigt (`sandbox="allow-scripts allow-forms"`)
- Interaktive Apps können über eine JSON-RPC-Brücke zusätzliche MCP-Werkzeuge aufrufen und den Kontext aktualisieren

**Im Chat:**
- MCP Apps erscheinen inline in Assistenznachrichten mit einem Erweitern/Reduzieren-Button
- Klicken Sie auf ⊕ um auf Vollbild zu erweitern, ⊖ zum Reduzieren

**In Workflows:**
- MCP Apps werden während der Workflow-Ausführung in einem Modal-Dialog angezeigt
- Der Workflow pausiert für Benutzerinteraktion und wird fortgesetzt, wenn das Modal geschlossen wird

> **Sicherheit:** Alle MCP-App-Inhalte werden in einem Sandbox-iframe mit eingeschränkten Berechtigungen ausgeführt. Das iframe kann nicht auf das DOM der übergeordneten Seite, Cookies oder lokalen Speicher zugreifen. Nur `allow-scripts` und `allow-forms` sind aktiviert.

## Agent-Skills

Erweitern Sie die KI mit benutzerdefinierten Anweisungen, Referenzmaterialien und ausführbaren Workflows. Skills folgen dem branchenüblichen Agent-Skills-Muster (z.B. [OpenAI Codex](https://github.com/openai/codex) `.codex/skills/`).

- **Integrierte Skills** - Obsidian-spezifisches Wissen (Markdown, Canvas, Bases) sofort verfügbar. Basierend auf [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)
- **Benutzerdefinierte Anweisungen** - Definieren Sie domänenspezifisches Verhalten über `SKILL.md`-Dateien
- **Referenzmaterialien** - Styleguides, Vorlagen und Checklisten in `references/` einbinden
- **Workflow-Integration** - Skills können Workflows als Function-Calling-Werkzeuge bereitstellen
- **Externe Skills** - Kompatible Skills aus dem offiziellen Repository `takeshy/llm-hub-skills` installieren
- **Slash-Befehl** - Geben Sie `/folder-name` ein, um einen Skill sofort aufzurufen und zu senden
- **Selektive Aktivierung** - Wählen Sie, welche Skills pro Konversation aktiv sind
- **Kontextbezogene integrierte Skills** - Wenn eine Dashboard-, Canvas- oder Base-Datei geöffnet ist, verwendet der Chat automatisch den passenden integrierten Skill anstelle des generischen Markdown-Skills
- **Klickbare Skill-Chips** - Aktive Skill-Chips im Eingabebereich und in Assistentennachrichten sind klickbar und öffnen die passende `SKILL.md` (integrierte Skills werden als statische Labels angezeigt)
- **Workflow-Fehlerbehebung** - Wenn ein Skill-Workflow während eines Chats fehlschlägt, zeigt der fehlerhafte Tool-Aufruf einen **Workflow öffnen**-Button an, der die Datei öffnet *und* die Gemini-Ansicht auf den Workflow / skill-Tab umschaltet, sodass Sie sofort bearbeiten und erneut ausführen können

Erstellen Sie Skills genauso wie Workflows — wählen Sie **+ New (AI)**, aktivieren Sie **„Als Agent-Skill erstellen"** und beschreiben Sie, was Sie möchten. Die AI generiert sowohl die `SKILL.md`-Anweisungen als auch den Workflow. Um einen bestehenden Skill zu bearbeiten, öffnen Sie seine `SKILL.md` und klicken Sie auf **Skill mit KI ändern** im Workflow / skill-Tab — die KI aktualisiert sowohl den Anweisungstext als auch den referenzierten Workflow zusammen.

![Einstellungen für externe Skills](docs/images/external_skill.png)

Externe Skills werden aus dem offiziellen Repository importiert und in den `skills/`-Ordner Ihres Vaults kopiert. Das Einstellungsfeld zeigt installierbare Skills, installierte Versionen und Update-Prüfungen pro Skill. Importierte Skills verwenden denselben Selektor, dieselben Slash-Befehle, Referenzen und Workflow-Ausführung wie im Vault erstellte Skills.

> **Für Einrichtungsanleitungen und Beispiele fragen Sie den Gemini Helper Chat. Die integrierte OKF-Wissensquelle enthält die aktuelle Agent-Skills-Referenz.**

## OKF-Wissensquellen

Gemini Helper kann Open-Knowledge-Format-(OKF)-Bundles als Chat-Wissen lesen. Aktivieren Sie **OKF** unter **Einstellungen → Wissensquellen** und verweisen Sie es dann auf ein vault-relatives Verzeichnis wie `Knowledge` oder `.Knowledge`.

![OKF-Einstellungen](docs/images/okf.png)

OKF eignet sich am besten für kuratierten Domänenkontext: Konzepte, Metriken, Datensätze, Glossare und Playbooks. Es wird als kompakter Prompt-Kontext eingefügt, während Skills der Ort für wiederverwendbares Verhalten, Referenzen und ausführbare Workflows bleiben.

Gemini Helper liefert außerdem ein integriertes OKF-Bundle über seine eigenen Funktionen mit. Der Chat kann dieses integrierte Wissen nutzen, um Fragen zu Plugin-Einrichtung, Chat-Tools, Skills, Workflows, RAG, OKF, MCP, Dashboards, Sicherheit und Fehlerbehebung zu beantworten, ohne dass ein separates OKF-Verzeichnis erforderlich ist.

![OKF-Beispiel](docs/images/okf_sample.png)

> **Zur OKF-Struktur und den Grenzen fragen Sie den Gemini Helper Chat oder durchsuchen Sie das englische OKF-Bundle unter [`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md).**

## Ontologien

Speichere die [Beispielnotiz zum Mitgliederrabatt](docs/examples/member-discount.md) mit dem Eintrag `type: Ontology` in deinem Vault. Du brauchst dafür kein OKF-Paket. Wähle im Chat unter **Knowledge → + → Ontologies** die Notiz **Member discount**. Klicke unter dem Eingabefeld auf ihren Namen, um die Regeln aus dem JSON-LD-Block (`jsonld`) als Diagramm zu sehen. Mit **Edit comments** kannst du die Ontologie und einzelne Begriffe kommentieren (`rdfs:comment`).

<img src="docs/images/ontology-graph.png" alt="Voraussetzungen für den Mitgliederrabatt und die Beziehung zwischen Bestellung und Käufer" width="544">

Der Dialog lädt die Testdaten (`individuals`) und die erwarteten Ergebnisse (`expected`) aus dem `json`-Block der Notiz. Klicke auf **Run locally**, um die fünf Tests ohne KI auszuführen. Bei `orderC` fehlt die Anzahl der bisherigen Käufe. **Unknown** ist hier das erwartete Ergebnis.

<img src="docs/images/ontology-tests.png" alt="Alle fünf Ergebnisse stimmen mit den Erwartungen überein" width="544">

Öffne **Results and explanations** und klappe unter `ren` den Eintrag **Preferred member** auf. Unter **Missing facts** siehst du, dass die Anzahl der bisherigen Käufe fehlt.

<img src="docs/images/ontology-reason.png" alt="Die Mitgliedschaft ist aktiv, aber die Anzahl der Käufe fehlt." width="544">

Wähle **Knowledge → + → Create an ontology → Draft with AI**, um mit dem Skill `ontology` eine eigenständige Notiz zu erstellen. Beschreibe die Regeln und speichere den geprüften Entwurf über **Review and save → Save and use in chat**. Für ein OKF-Paket wählst du das Paket aus und aktivierst `okf-ontology`. Speichere die Regeln mit Quellenangaben als `ontology.md` neben `index.md`. Beide Skills fordern Grenzfälle und erwartete Ergebnisse an. Prüfe vor dem Speichern, ob die optionalen Tests enthalten sind.

---

# Workflow Builder

Erstellen Sie automatisierte mehrstufige Workflows direkt in Markdown-Dateien. **Keine Programmierkenntnisse erforderlich** - beschreiben Sie einfach in natürlicher Sprache, was Sie möchten, und die KI erstellt den Workflow für Sie.

![Visueller Workflow-Editor](docs/images/visual_workflow.png)

## Workflows ausführen

**Von der Seitenleiste:**
1. Öffnen Sie den **Workflow / skill**-Tab in der Seitenleiste
2. Öffnen Sie eine Datei mit `workflow`-Codeblock
3. Wählen Sie einen Workflow aus dem Dropdown (oder wählen Sie **Browse all workflows**, um alle Vault-Workflows zu durchsuchen)
4. Klicken Sie auf **Run**, um auszuführen
5. Klicken Sie auf **History**, um vergangene Durchläufe anzuzeigen

**Von der Befehlspalette (Run Workflow):**

Verwenden Sie den Befehl "Gemini Helper: Run Workflow", um Workflows von überall zu durchsuchen und auszuführen:

1. Öffnen Sie die Befehlspalette und suchen Sie nach "Run Workflow"
2. Durchsuchen Sie alle Vault-Dateien mit Workflow-Codeblöcken (Dateien im `workflows/`-Ordner werden zuerst angezeigt)
3. Zeigen Sie den Workflow-Inhalt und die AI-Generierungshistorie in der Vorschau an
4. Wählen Sie einen Workflow und klicken Sie auf **Run**, um auszuführen

![Workflow-Ausführen-Modal](docs/images/workflow_list.png)

Dies ist nützlich, um Workflows schnell auszuführen, ohne zuerst zur Workflow-Datei navigieren zu müssen.

![Workflow-Verlauf](docs/images/workflow_history.png)

## AI-gestützte Workflow- & Skill-Erstellung

**Sie müssen keine YAML-Syntax oder Node-Typen lernen.** Beschreiben Sie Ihren Workflow einfach in natürlicher Sprache:

1. Öffnen Sie den **Workflow / skill**-Tab in der Gemini-Seitenleiste
2. Wählen Sie **+ New (AI)** aus dem Dropdown
3. Beschreiben Sie, was Sie möchten: *"Erstelle einen Workflow, der die ausgewählte Notiz zusammenfasst und in einem Zusammenfassungsordner speichert"*
4. Aktivieren Sie **„Als Agent-Skill erstellen"**, wenn Sie statt eines eigenständigen Workflows einen Agent-Skill erstellen möchten
5. Wählen Sie ein Modell und klicken Sie auf **Generate**
6. Die KI erzeugt zunächst einen **Plan** in einfacher Sprache — prüfen Sie ihn und klicken Sie auf **OK** zum Fortfahren, **Neu planen**, um Feedback zu geben und den Plan neu zu erzeugen, oder **Abbrechen**
7. Nach der Generierung führt die KI eine **Überprüfung** des Ergebnisses durch. Werden Probleme gefunden, können Sie **OK** (mit Bestätigungsdialog), **Verfeinern** (neu generieren mit dem Review-Feedback) oder **Abbrechen** wählen. Saubere Reviews laufen automatisch weiter
8. Der Workflow wird gespeichert, sobald Sie die finale Vorschau akzeptieren

> **Tipp:** Wenn Sie **+ New (AI)** aus dem Dropdown bei einer Datei verwenden, die bereits Workflows enthält, wird der Ausgabepfad standardmäßig auf die aktuelle Datei gesetzt. Der generierte Workflow wird an diese Datei angehängt.

**Workflow von beliebiger Datei erstellen:**

Wenn Sie den Workflow / skill-Tab mit einer Datei öffnen, die keinen Workflow-Codeblock hat, wird eine **"Create workflow with AI"**-Schaltfläche angezeigt. Klicken Sie darauf, um einen neuen Workflow zu generieren (Standard-Ausgabe: `workflows/{{name}}.md`).

**@ Dateireferenzen:**

Geben Sie `@` im Beschreibungsfeld ein, um Dateien zu referenzieren:
- `@{selection}` - Aktuelle Editor-Auswahl
- `@{content}` - Inhalt der aktiven Notiz
- `@path/to/file.md` - Beliebige Vault-Datei

Wenn Sie auf Generate klicken, wird der Dateiinhalt direkt in die KI-Anfrage eingebettet. YAML-Frontmatter wird automatisch entfernt.

> **Tipp:** Dies ist nützlich, um Workflows basierend auf bestehenden Workflow-Beispielen oder Vorlagen in Ihrem Vault zu erstellen.

**Dateianhänge:**

Klicken Sie auf die Anhang-Schaltfläche, um Dateien (Bilder, PDFs, Textdateien) an Ihre Workflow-Generierungsanfrage anzuhängen. Dies ist nützlich, um der KI visuellen Kontext oder Beispiele zu liefern.

**Externe LLMs verwenden (Prompt kopieren / Antwort einfügen):**

Sie können jedes externe LLM (Claude, GPT usw.) verwenden, um Workflows zu generieren:

1. Geben Sie wie gewohnt den Workflow-Namen und die Beschreibung ein
2. Klicken Sie auf **Copy Prompt** - der vollständige Prompt wird in die Zwischenablage kopiert
3. Fügen Sie den Prompt in Ihr bevorzugtes LLM ein
4. Kopieren Sie die Antwort des LLM
5. Fügen Sie sie in das angezeigte **Paste Response**-Textfeld ein
6. Klicken Sie auf **Apply**, um den Workflow zu erstellen

Die eingefügte Antwort kann entweder rohes YAML oder ein vollständiges Markdown-Dokument mit `` ```workflow ``-Codeblöcken sein. Markdown-Antworten werden unverändert gespeichert, einschließlich der vom LLM erstellten Dokumentation.

![Workflow mit KI erstellen](docs/images/create_workflow_with_ai.png)

**Modal-Steuerung:**

Das KI-Workflow-Modal unterstützt Drag-and-Drop-Positionierung und Größenänderung von den Ecken für eine bessere Bearbeitungserfahrung.

**Anfrageverlauf:**

Jeder KI-generierte Workflow speichert einen Verlaufseintrag über dem Workflow-Codeblock, einschließlich:
- Zeitstempel und Aktion (Erstellt/Geändert)
- Ihre Anfragebeschreibung
- Referenzierte Dateiinhalte (in zusammenklappbaren Abschnitten)
**Bestehende Workflows auf die gleiche Weise ändern:**
1. Laden Sie einen beliebigen Workflow
2. Klicken Sie auf die Schaltfläche **AI Modify** (Funkelsymbol)
3. Beschreiben Sie die Änderungen: *"Füge einen Schritt hinzu, um die Zusammenfassung ins Japanische zu übersetzen"*
4. Der gleiche Ablauf Plan → Generierung → Überprüfung läuft ab. Sie können das Review-Ergebnis beliebig oft **Verfeinern**; jedes Verfeinern löst einen neuen Generierungsdurchlauf und eine neue Überprüfung aus, damit die angezeigte Review immer zum endgültigen YAML passt
5. Überprüfen Sie den Vorher/Nachher-Diff
6. Klicken Sie auf **Apply Changes**, um zu aktualisieren

**Skill mit KI ändern:**

Wenn die aktive Datei eine `SKILL.md` ist, zeigt der Workflow / skill-Tab statt (oder neben) der regulären Workflow-Modifikation eine **„Skill mit KI ändern"**-Schaltfläche. Sie bearbeitet den Skill als Ganzes — sowohl den SKILL.md-Anweisungstext *als auch* die referenzierte Workflow-Datei — in einem Durchgang und bewahrt das Frontmatter des Skills (name, description, workflows-Einträge).

**Ausführungsverlauf-Referenz:**

Beim Ändern eines Workflows mit KI können Sie auf vorherige Ausführungsergebnisse verweisen, um der KI Probleme zu erklären:

1. Klicken Sie auf die Schaltfläche **Ausführungsverlauf referenzieren**
2. Wählen Sie einen Ausführungslauf aus der Liste (Fehlerläufe sind hervorgehoben)
3. Wählen Sie die einzuschließenden Schritte (Fehlerschritte sind vorausgewählt)
4. Die KI erhält die Schritt-Input/Output-Daten, um zu verstehen, was schief gelaufen ist

Dies ist besonders nützlich zum Debuggen von Workflows - Sie können der KI sagen "Behebe den Fehler in Schritt 2" und sie sieht genau, welche Eingabe den Fehler verursacht hat.

**Anfrageverlauf:**

Beim Regenerieren eines Workflows (Klicken auf "Nein" in der Vorschau) werden alle vorherigen Anfragen der Sitzung an die KI übergeben. Dies hilft der KI, den vollständigen Kontext Ihrer Änderungen über mehrere Iterationen hinweg zu verstehen.

**Manuelle Workflow-Bearbeitung:**

Bearbeiten Sie Workflows direkt im visuellen Node-Editor mit Drag-and-Drop-Oberfläche.

![Manuelle Workflow-Bearbeitung](docs/images/modify_workflow_manual.png)

**Aus Datei neu laden:**
- Wählen Sie **Reload from file** aus dem Dropdown, um den Workflow aus der Markdown-Datei neu zu importieren

## Schnellstart (Manuell)

Sie können Workflows auch manuell schreiben. Fügen Sie einen Workflow-Codeblock zu einer beliebigen Markdown-Datei hinzu:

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

Öffnen Sie den **Workflow / skill**-Tab in der Gemini-Seitenleiste, um ihn auszuführen.

## Verfügbare Node-Typen

24 Node-Typen stehen für die Workflow-Erstellung zur Verfügung:

| Kategorie | Nodes |
|-----------|-------|
| Variablen | `variable`, `set` |
| Steuerung | `if`, `while` |
| LLM | `command` |
| Daten | `http`, `json`, `script` |
| Notizen | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| Dateien | `file-explorer`, `file-save` |
| Eingaben | `prompt-file`, `prompt-selection`, `dialog` |
| Komposition | `workflow` |
| RAG | `rag-sync` |
| Extern | `mcp`, `obsidian-command` |
| Dienstprogramm | `sleep` |

> **Für detaillierte Node-Spezifikationen und Beispiele fragen Sie den Gemini Helper Chat. Die integrierte OKF-Wissensquelle enthält die aktuelle Workflow-Referenz.**

## Tastenkürzel-Modus

Weisen Sie Tastenkürzel zu, um Workflows sofort auszuführen:

1. Fügen Sie ein `name:`-Feld zu Ihrem Workflow hinzu
2. Öffnen Sie die Workflow-Datei und wählen Sie den Workflow aus dem Dropdown
3. Klicken Sie auf das Tastatur-Symbol (⌨️) in der Workflow-Panel-Fußzeile
4. Gehen Sie zu Einstellungen → Tastenkürzel → suchen Sie "Workflow: [Ihr Workflow-Name]"
5. Weisen Sie ein Tastenkürzel zu (z.B. `Ctrl+Shift+T`)

Bei Auslösung durch Tastenkürzel:
- `prompt-file` verwendet automatisch die aktive Datei (kein Dialog)
- `prompt-selection` verwendet die aktuelle Auswahl, oder den gesamten Dateiinhalt, wenn keine Auswahl vorhanden ist

## Ereignis-Trigger

Workflows können automatisch durch Obsidian-Ereignisse ausgelöst werden:

![Ereignis-Trigger-Einstellungen](docs/images/event_setting.png)

| Ereignis | Beschreibung |
|----------|--------------|
| File Created | Wird ausgelöst, wenn eine neue Datei erstellt wird |
| File Modified | Wird ausgelöst, wenn eine Datei gespeichert wird (entprellt 5s) |
| File Deleted | Wird ausgelöst, wenn eine Datei gelöscht wird |
| File Renamed | Wird ausgelöst, wenn eine Datei umbenannt wird |
| File Opened | Wird ausgelöst, wenn eine Datei geöffnet wird |

**Ereignis-Trigger einrichten:**
1. Fügen Sie ein `name:`-Feld zu Ihrem Workflow hinzu
2. Öffnen Sie die Workflow-Datei und wählen Sie den Workflow aus dem Dropdown
3. Klicken Sie auf das Blitz-Symbol (⚡) in der Workflow-Panel-Fußzeile
4. Wählen Sie, welche Ereignisse den Workflow auslösen sollen
5. Fügen Sie optional einen Dateimusterfilter hinzu

**Dateimuster-Beispiele:**
- `**/*.md` - Alle Markdown-Dateien in jedem Ordner
- `journal/*.md` - Markdown-Dateien nur im Journal-Ordner
- `*.md` - Markdown-Dateien nur im Stammordner
- `**/{daily,weekly}/*.md` - Dateien in Daily- oder Weekly-Ordnern
- `projects/[a-z]*.md` - Dateien, die mit Kleinbuchstaben beginnen

**Ereignis-Variablen:** Bei Auslösung durch ein Ereignis werden diese Variablen automatisch gesetzt:

| Variable | Beschreibung |
|----------|--------------|
| `_eventType` | Ereignistyp: `create`, `modify`, `delete`, `rename`, `file-open` |
| `_eventFilePath` | Pfad der betroffenen Datei |
| `_eventFile` | JSON mit Dateiinformationen (path, basename, name, extension) |
| `_eventFileContent` | Dateiinhalt (für create/modify/file-open-Ereignisse) |
| `_eventOldPath` | Vorheriger Pfad (nur für Umbenennungs-Ereignisse) |

> **Hinweis:** `prompt-file`- und `prompt-selection`-Nodes verwenden automatisch die Ereignis-Datei, wenn sie durch Ereignisse ausgelöst werden. `prompt-selection` verwendet den gesamten Dateiinhalt als Auswahl.

---

# Dashboard

Für diese Funktionen muss das separate Plugin [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub) aktiviert sein.

Erstellen Sie eine persönliche **Start-/Übersichtsseite** aus einem responsiven Raster von Widgets. Ein Dashboard ist eine `.dashboard`-Datei, die **Bases-Ansichten**, **Dateien**, **Lesememos**, **Webseiten**, **Timelines**, **Workflow-Ausgaben** und **Kanban-Boards** in einem per Drag-and-Drop verschieb- und skalierbaren Raster anordnet — öffnen Sie es wie jede Notiz, um ein bearbeitbares Live-Board zu sehen.

![Dashboard](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-overview.png)

**Ein Dashboard erstellen:**
- Befehl: **„Gemini Helper: Dashboard erstellen"** — erstellt ein neues Board unter `Dashboards/` und öffnet es
- Oder bitten Sie die KI im Chat (der integrierte Agent-Skill **dashboard** erstellt `.dashboard`-Dateien und die zugrunde liegenden `.base`-Dateien für Sie)

**Bearbeiten:** Dashboards benötigen keinen separaten Bearbeitungsmodus mehr. Ziehen Sie Widgets, um sie zu verschieben, ziehen Sie den Griff unten rechts, um die Größe zu ändern, verwenden Sie das Zahnrad an jedem Widget für Einstellungen und **+ Widget hinzufügen** in der Symbolleiste, um weitere hinzuzufügen. Jedes Widget hat außerdem eine Maximieren-Schaltfläche; ein Klick darauf zeigt nur dieses Widget an, und das Wiederherstellen-Symbol kehrt zum normalen Raster zurück. Alle Änderungen werden automatisch gespeichert.

![Widgets anordnen](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-arrange.gif)

## Widget-Typen

Klicken Sie auf **+ Widget hinzufügen**, um einen Typ auszuwählen:

| Widget | Zeigt | Wichtige Konfiguration |
|--------|-------|------------|
| **Base** | Eine benannte Ansicht einer `.base`-Datei über die native Bases-UI von Obsidian (Tabelle / Karten / Liste) | `base`-Pfad, `view`-Name |
| **File** | Eine Vault-Datei, inline gerendert: Markdown/Text/HTML, Bilder, PDF, EPUB und andere Dateien mit einer Öffnen-Schaltfläche | `path`, `showHeader` |
| **Web Embed** | Eine Webseite in einem iframe, mit optionaler Kopfzeile und Browser-Öffnen-Schaltfläche | `url`, `showHeader` |
| **Workflow** | Die Ausgabe eines Workflows, headless ausgeführt und als Markdown oder HTML gerendert | `workflow`-Pfad, `output`, `refreshInterval` |
| **Kanban** | Notizen als ziehbare Karten, gruppiert in Status-Spalten | optionale `.kanban`-Datei, `tag`/`folder`-Filter, `statusProperty`, `columns`, `displayFields` |
| **Secret Manager** | Verschlüsselte Vault-Geheimnisse erstellen, suchen, anzeigen, bearbeiten und kopieren | optionaler Ordner mit `.encrypted`-Dateien |
| **Timeline** | Datierte Kurzbeiträge mit Tags, Bildanhängen, Anheften, Filtern, einklappbaren langen Beiträgen und KI-gestützter Entwurfsbearbeitung | `name`, `latestCount`, Einklappgrenzen |
| **MemoList** | Ein Index von Lesememo-Dateien des File-Widgets unter `Dashboards/Memos/` | keine |

Das **File**-Widget ist die Lesefläche für Notizen und Dokumente. Markdown-/Text-/HTML-Dateien werden inline gerendert, Bilder werden direkt angezeigt, und PDFs/EPUBs verwenden fortlaufende Leseansichten. Wählen Sie Text aus und klicken Sie mit der rechten Maustaste, um **Kopieren**, **KI fragen** oder **Zu Memo hinzufügen** auszuwählen. Memos werden neben den Dashboard-Daten unter `Dashboards/Memos/` gespeichert, behalten nach Möglichkeit Links zum zitierten Text bei und können im Memo-Panel bearbeitet oder gelöscht werden. Ein Klick auf ein Memo-Zitat springt zurück zur Quellstelle; solange das Memo-Panel geöffnet ist, werden Memo-Bereiche im Dokument hervorgehoben.

![File-Widget-Memo](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-memos.gif)

Das **MemoList**-Widget listet Memo-Dateien über das gesamte Dashboard hinweg auf. Ein Klick auf eine Zeile navigiert nicht weg; er maximiert dieses Widget und öffnet die ausgewählte Datei mit ihrem Memo-Panel. Beim Wiederherstellen des Widgets kehren Sie zur MemoList zurück.

**Base**- und **Workflow**-Widgets enthalten eine Schaltfläche **Mit KI erstellen**, um die zugrunde liegende `.base`-Datei oder den Workflow zu erstellen, ohne das Einstellungs-Panel zu verlassen. Base-Widgets können außerdem `.base`-Dateien erstellen/auswählen und den Anzeigetyp, die Reihenfolge, Sortierung, Begrenzung, Filter, das Kartenbild, die Listeneinrückung und rohes YAML der ausgewählten Ansicht direkt im Dashboard-Einstellungs-Panel bearbeiten. Bei KI-Bearbeitungen wird die vorgeschlagene `.base`-Änderung vor dem Anwenden als Diff angezeigt.

## Timeline

Erfassen Sie datierte Kurzbeiträge direkt auf einem Dashboard. Timeline-Widgets unterstützen schnelle Texteingabe, Bildanhänge, Filter, angeheftete Beiträge, Inline-Bearbeitung, einklappbare lange Beiträge und KI-gestütztes Umschreiben.

Verwenden Sie **Mit KI bearbeiten** im Composer oder Inline-Editor, um einen Entwurf zu überarbeiten, ohne das Dashboard zu verlassen:

## Kanban-Board

Verwandeln Sie Notizen in ein Drag-and-Drop-Board. Karten sind Notizen, die einem **Tag**- und/oder **Ordner**-Filter entsprechen, gruppiert in Spalten nach einer Frontmatter-**Status-Eigenschaft**. Ziehen Sie eine Karte in eine andere Spalte, um den Status dieser Notiz zu aktualisieren — direkt in die Frontmatter der Notiz geschrieben. Das Board ist direkt auf dem Dashboard voll interaktiv.

Board-Definitionen werden als wiederverwendbare `.kanban`-YAML-Dateien unter `Dashboards/Kanbans/` gespeichert. Vorhandene Inline-Definitionen werden automatisch dorthin migriert. Mehrere Dashboards können dieselbe Definition verwenden; die Kartenreihenfolge bleibt für jedes Dashboard-Widget lokal.

- **Titel & Neu** — die Kopfzeile zeigt einen optionalen Board-Titel (praktisch, wenn ein Dashboard mehrere Boards enthält) und eine Schaltfläche **Neu**, die ein Dialogfenster öffnet, in dem Sie einen Titel eingeben und eine Spalte auswählen, und dann eine Notiz erstellt, die bereits den Filtern des Boards entspricht (Ordner, Tag, Status).
- **Vorschau & Öffnen** — klicken Sie auf eine Karte, um ihre Notiz in einem Dialogfenster anzuzeigen; das Öffnen-Symbol des Dialogs springt in einem neuen Tab zur Notiz.
- **Spalten** — farbcodiert und vollständig konfigurierbar; eine optionale Spalte „Nicht angegeben" sammelt Karten, deren Status zu keiner Spalte passt.
- **Manuelle Reihenfolge** — ziehen Sie Karten innerhalb einer Spalte nach oben/unten, um eine benutzerdefinierte Reihenfolge für das Board zu speichern.
- **Anzeigefelder** — zusätzliche Frontmatter-Eigenschaften (z. B. `priority`, `due`) auflisten, die unter dem Titel jeder Karte angezeigt werden.

Konfigurieren Sie alles über die Widget-Einstellungen:

## Secret Manager

Der Secret Manager speichert jeden Wert als separate `.encrypted`-Vault-Datei. Richten Sie zuerst unter **Einstellungen → Verschlüsselung** ein Passwort ein; die Schalter für Chat- und Workflow-Protokolle müssen nicht aktiviert sein.

- Erstellen und organisieren Sie Geheimnisse in einem optionalen Stammordner (Standard: `Secrets`).
- Suchen Sie nach Dateiname, Beschreibung oder öffentlichen Metadaten, ohne geheime Werte zu entschlüsseln.
- Entsperren Sie Werte zum Anzeigen, Bearbeiten oder Kopieren; das Passwort wird für die aktuelle Sitzung zwischengespeichert.
- Bearbeiten Sie Wert, Beschreibung und öffentliche Metadaten im Detaildialog; die Datei bleibt verschlüsselt.
- Klartextwerte werden nur im Arbeitsspeicher verwendet und niemals unverschlüsselt im Vault gespeichert.

> [!WARNING]
> Namen, Beschreibungen, öffentliche Metadaten und Vault-Pfade liegen außerhalb des Chiffretexts. Speichern Sie Passwörter und Token ausschließlich im geheimen Wert.

> [!NOTE]
> **Workflow-Widgets lesen aus einem Cache, nicht live.** Ein Workflow-Widget wird nur über die Schaltfläche **Ausführen**, den Testlauf im Konfigurationseditor oder einmalig beim Öffnen ausgeführt, wenn sein zwischengespeichertes Ergebnis älter als das **Aktualisierungsintervall** ist (Minuten; `0` = nur manuell). Ergebnisse werden als normale Vault-Dateien unter `Dashboards/Data/<encoded dashboard path>.json` gespeichert, synchronisieren/versionieren wie andere Dateien und sind in Push/Pull-Workflows enthalten. Der Workflow muss seine Markdown-/HTML-Ausgabe in einer Variable speichern (Standard `result`).

> **Für das `.dashboard`-Dateiformat, das YAML-Schema und Tipps zur KI-Generierung fragen Sie den Gemini Helper Chat. Die integrierte OKF-Wissensquelle enthält die aktuelle Dashboard-Referenz.**

---

# Allgemeines

## Unterstützte Modelle

### Kostenpflichtiger Plan
| Modell | Beschreibung |
|--------|--------------|
| Gemini Helium | Standardmodell |
| Gemini 4 Carbon | Tiefes Schlussfolgern |
| Gemini 4 Neon | Schnelles Schlussfolgern |
| Gemini 3.8 Flash | Schnelle Antworten |
| Gemini 3.5 Flash Lite | Geringe Kosten |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | Bildgenerierung und -bearbeitung |
| Gemini Nano Banana 2.1 | Bildgenerierung und -bearbeitung |
| Gemini 3.1 Flash Lite (Image) | Bildgenerierung bis 1K |

> **Thinking-Modus:** Für unterstützte Gemini-Modelle wählen Sie die Denkstufe im Auswahlfeld neben der Modellauswahl (`default` / `minimal` / `low` / `medium` / `high` / `xhigh`). `default` überlässt die Wahl der Gemini-API. Gemma 4 und Bildmodelle haben keine Denkstufen-Auswahl. Die Einstellung wird pro Modell gespeichert, und Schlüsselwörter in der Nachricht ändern die Denkstufe nicht mehr automatisch.

### Kostenloser Plan
| Modell | Vault-Operationen |
|--------|-------------------|
| Gemini Helium | ✅ |
| Gemini 3.8 Flash | ✅ |
| Gemini 3.5 Flash Lite | ✅ |
| Gemma 4 (31B, 26B A4B MoE) | ✅ |

## Installation

### Community-Plugins (Empfohlen)
1. Öffnen Sie in Obsidian **Einstellungen → Community-Plugins**
2. Wählen Sie **Durchsuchen**
3. Suchen Sie nach `Gemini Helper`
4. Installieren und aktivieren Sie das Plugin

### BRAT
Verwenden Sie BRAT, wenn Sie Beta-Versionen direkt aus diesem Repository testen möchten.

1. Installieren Sie das [BRAT](https://github.com/TfTHacker/obsidian42-brat)-Plugin
2. Öffnen Sie BRAT-Einstellungen → "Add Beta plugin"
3. Geben Sie ein: `https://github.com/takeshy/obsidian-gemini-helper`
4. Aktivieren Sie das Plugin in den Community-Plugin-Einstellungen

### Manuell
1. Laden Sie `main.js`, `manifest.json`, `styles.css` von den Releases herunter
2. Erstellen Sie einen `gemini-helper`-Ordner in `.obsidian/plugins/`
3. Kopieren Sie die Dateien und aktivieren Sie in den Obsidian-Einstellungen

### Aus dem Quellcode
```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## Konfiguration

### API-Einstellungen
1. Holen Sie sich einen API-Schlüssel von [ai.google.dev](https://ai.google.dev)
2. Geben Sie ihn in den Plugin-Einstellungen ein
3. Wählen Sie den API-Plan (Kostenlos/Kostenpflichtig)

![Grundeinstellungen](docs/images/setting_basic.png)

### Workspace-Einstellungen
- **System Prompt** - Zusätzliche KI-Anweisungen
- **Tool Limits** - Steuerung der Function-Call-Limits
- **Ordner, auf die KI automatisch zugreifen darf** - Optionale Ordner-Allowlist für automatischen KI-Vault-Zugriff. Leer lassen, um den gesamten Vault zu erlauben; verwenden Sie Verschlüsselung für Dateien, die die KI niemals lesen soll

![Tool-Limits](docs/images/setting_tool_history.png)

### Verschlüsselung

Richten Sie die Schlüssel für Chat-Verlauf, Workflow-Protokolle, einzelne verschlüsselte Dateien und den Dashboard Secret Manager ein.

**Einrichtung:**

1. Legen Sie ein Passwort in den Plugin-Einstellungen fest (sicher gespeichert mittels Public-Key-Kryptographie)

![Initiale Verschlüsselungseinrichtung](docs/images/setting_initial_encryption.png)

2. Nach der Einrichtung aktivieren Sie die Verschlüsselung für jeden Protokolltyp:
   - **AI-Chat-Verlauf verschlüsseln** - Verschlüsselt Chat-Konversationsdateien
   - **Workflow-Ausführungsprotokolle verschlüsseln** - Verschlüsselt Workflow-Verlaufsdateien

![Verschlüsselungseinstellungen](docs/images/setting_encryption.png)

Jede Protokolleinstellung kann unabhängig aktiviert/deaktiviert werden. Der Editor für verschlüsselte Dateien und der Secret Manager benötigen nur die anfängliche Passwort-/Schlüsseleinrichtung.

**Funktionen:**
- **Separate Steuerung** - Wählen Sie, welche Protokolle verschlüsselt werden sollen (Chat, Workflow oder beide)
- **Automatische Verschlüsselung** - Neue Dateien werden beim Speichern basierend auf den Einstellungen verschlüsselt
- **Passwort-Caching** - Passwort einmal pro Sitzung eingeben
- **Dedizierter Viewer** - Verschlüsselte Dateien öffnen sich in einem sicheren Editor mit Vorschau
- **Durchsuchbare Metadaten** - Optionale Beschreibung und ausdrücklich öffentliche Schlüssel/Wert-Metadaten ohne Entschlüsselung hinzufügen
- **Entschlüsselungsoption** - Verschlüsselung bei Bedarf von einzelnen Dateien entfernen

**Funktionsweise:**

```
[Setup - einmalig bei Passwortvergabe]
Passwort → Schlüsselpaar generieren (RSA) → Privaten Schlüssel verschlüsseln → In Einstellungen speichern

[Verschlüsselung - pro Datei]
Dateiinhalt → Mit neuem AES-Schlüssel verschlüsseln → AES-Schlüssel mit öffentlichem Schlüssel verschlüsseln
→ In Datei speichern: verschlüsselte Daten + verschlüsselter privater Schlüssel (aus Einstellungen) + Salt

[Entschlüsselung]
Passwort + Salt → Privaten Schlüssel wiederherstellen → AES-Schlüssel entschlüsseln → Inhalt entschlüsseln
```

- Schlüsselpaar wird einmalig generiert (RSA-Generierung ist langsam), AES-Schlüssel wird pro Datei generiert
- Jede Datei speichert: verschlüsselten Inhalt + verschlüsselten privaten Schlüssel (aus Einstellungen kopiert) + Salt
- Dateien sind eigenständig — nur mit Passwort entschlüsselbar, keine Plugin-Abhängigkeit

<details>
<summary>Python-Entschlüsselungsskript (zum Erweitern klicken)</summary>

```python
#!/usr/bin/env python3
"""Gemini Helper verschlüsselte Dateien ohne Plugin entschlüsseln."""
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
        raise ValueError("Ungültiges verschlüsseltes Dateiformat")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("Key oder Salt fehlt im Frontmatter")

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
        print(f"Verwendung: {sys.argv[0]} <verschlüsselte_datei>")
        sys.exit(1)
    password = getpass.getpass("Passwort: ")
    print(decrypt_file(sys.argv[1], password))
```

Benötigt: `pip install cryptography`

</details>

> **Warnung:** Wenn Sie Ihr Passwort vergessen, können verschlüsselte Dateien nicht wiederhergestellt werden. Bewahren Sie Ihr Passwort sicher auf.

> **Tipp:** Um alle Dateien in einem Verzeichnis auf einmal zu verschlüsseln, verwenden Sie einen Workflow. Fragen Sie den Gemini Helper Chat nach dem aktuellen `obsidian-command`-Workflow-Beispiel.

![Dateiverschlüsselungs-Workflow](docs/images/enc.png)

**Sicherheitsvorteile:**
- **Geschützt vor AI-Chat** - Verschlüsselte Dateien können nicht von AI-Vault-Operationen (`read_note`-Tool) gelesen werden. Dies schützt sensible Daten wie API-Schlüssel vor versehentlicher Offenlegung während des Chats.
- **Workflow-Zugriff mit Passwort** - Workflows können verschlüsselte Dateien mit dem `note-read`-Knoten lesen. Beim Zugriff erscheint ein Passwort-Dialog, und das Passwort wird für die Sitzung zwischengespeichert.
- **Geheimnisse sicher speichern** - Anstatt API-Schlüssel direkt in Workflows zu schreiben, speichern Sie sie in verschlüsselten Dateien. Der Workflow liest den Schlüssel zur Laufzeit nach der Passwortverifizierung.

### Slash-Befehle
- Benutzerdefinierte Prompt-Vorlagen definieren, die mit `/` ausgelöst werden
- Optionale Modell- und Suchüberschreibung pro Befehl

![Slash-Befehle](docs/images/setting_slash_command.png)

## Anforderungen

- Obsidian v0.15.0+
- Google AI API-Schlüssel
- Desktop und Mobil unterstützt

## Datenschutz

**Lokal gespeicherte Daten:**
- API-Schlüssel (in Obsidian-Einstellungen gespeichert)
- Chat-Verlauf (als Markdown-Dateien, optional verschlüsselt)
- Workflow-Ausführungsverlauf (optional verschlüsselt)
- Verschlüsselungsschlüssel (privater Schlüssel mit Ihrem Passwort verschlüsselt)

**An Google gesendete Daten:**
- Alle Chat-Nachrichten und Dateianhänge werden zur Verarbeitung an die Google Gemini API gesendet
- Bei aktiviertem RAG werden Vault-Dateien zu Google File Search hochgeladen
- Bei aktivierter Websuche werden Anfragen an Google Search / Tavily / Brave Search gesendet

**An Drittanbieter gesendete Daten:**
- Workflow-`http`-Nodes können Daten an jede im Workflow angegebene URL senden

**MCP-Server (optional):**
- MCP-Server (Model Context Protocol) können in den Plugin-Einstellungen für Workflow-`mcp`-Nodes konfiguriert werden
- MCP-Server sind externe Dienste, die zusätzliche Tools und Funktionen bereitstellen

**Sicherheitshinweise:**
- Überprüfen Sie Workflows vor der Ausführung - `http`-Nodes können Vault-Daten an externe Endpunkte übertragen
- Workflow-`note`-Nodes zeigen standardmäßig einen Bestätigungsdialog vor dem Schreiben von Dateien
- Slash-Befehle mit `confirmEdits: false` wenden Dateiänderungen automatisch an, ohne Anwenden/Verwerfen-Schaltflächen anzuzeigen
- Sensible Anmeldedaten: Speichern Sie API-Schlüssel oder Tokens nicht direkt im Workflow-YAML (`http`-Header, `mcp`-Einstellungen usw.). Speichern Sie diese stattdessen in verschlüsselten Dateien und verwenden Sie den `note-read`-Node, um sie zur Laufzeit abzurufen. Workflows können verschlüsselte Dateien mit Passwortabfrage lesen.

Siehe [Google AI Nutzungsbedingungen](https://ai.google.dev/terms) für Datenaufbewahrungsrichtlinien.

## Lizenz

MIT

## Links

- [Gemini API-Dokumentation](https://ai.google.dev/docs)
- [Obsidian Plugin-Dokumentation](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## Verwandte Plugins

> **Seit v1.11.0 konzentriert sich dieses Plugin ausschließlich auf Gemini-bezogene Funktionen.**
> Die CLI-Unterstützung wurde entfernt. Ein neues Plugin [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub) wurde mit CLI- und Multi-LLM-Anbieter-Unterstützung (OpenAI, Claude, OpenRouter, Local LLM) erstellt.

| Plugin | Beschreibung |
|--------|-------------|
| obsidian-gemini-helper | Gemini-fokussiert (RAG über File Search API) |
| obsidian-llm-hub | Multi-LLM-Unterstützung, nur Desktop (RAG über Embedding, unterstützt gemini-embedding-2-preview) |
| obsidian-local-llm-hub | Nur lokale LLMs (RAG nur über lokale Embeddings) |

## Unterstützung

Wenn Sie dieses Plugin nützlich finden, spendieren Sie mir einen Kaffee!

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)
