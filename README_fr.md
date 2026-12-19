# Gemini Helper pour Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

Assistant IA **gratuit et open-source** pour Obsidian avec **Chat**, **Automatisation de Workflows** et **RAG** propulse par Google Gemini.

> **Ce plugin est entierement gratuit.** Vous avez uniquement besoin d'une cle API Google Gemini (gratuite ou payante) depuis [ai.google.dev](https://ai.google.dev).

## Points Forts

- **Chat IA** - Reponses en streaming, pieces jointes, operations sur le coffre, commandes slash
- **Suivi d'utilisation** - Affiche les tokens API et le cout approximatif de chaque chat et execution de workflow
- **Skills d'agent** - Des skills reutilisables etendent le chat ; les skills Markdown, Canvas, Bases et Dashboard pour Obsidian sont integres
- **Skills externes** - Installez des skills versionnes depuis le depot officiel `takeshy/llm-hub-skills`
- **Constructeur de Workflows** - Automatisez des taches multi-etapes avec l'editeur visuel de noeuds et 24 types de noeuds
- **Support MCP** - Utilisez des outils MCP dans les workflows et affichez les ressources MCP UI dans Obsidian
- **RAG** - Generation Augmentee par Recuperation pour une recherche intelligente dans votre coffre
- **Sources de connaissances OKF** - Ajoutez des bundles Open Knowledge Format comme connaissance de chat compacte
- **[Ontologies](#ontologies)** - Appliquez des règles dans le chat et exécutez les tests enregistrés en local
- **Acces aux dossiers par l'IA** - Limitez les dossiers que l'IA peut lire automatiquement quand vous ne voulez pas d'acces a tout le coffre
- **Chiffrement et Secret Manager** - Chiffrez l'historique de chat et les journaux de workflows, et gérez des secrets chiffrés depuis un dashboard
- **Historique d'Edition** - Suivez et restaurez les modifications faites par l'IA avec vue des differences
- **Tableau de bord** - Organisez des vues Bases, des fichiers, des memos de lecture, des pages web, des timelines, des tableaux Kanban et la sortie de workflows dans une grille de widgets responsive

![Interface de Chat](docs/images/chat.png)

## Cle API

Ce plugin necessite une cle API Google Gemini. Vous pouvez choisir entre :

| Fonctionnalite | Cle API Gratuite | Cle API Payante |
|----------------|------------------|-----------------|
| Chat basique | ✅ | ✅ |
| Operations sur le coffre | ✅ | ✅ |
| Recherche Web | ✅ | ✅ |
| RAG | ✅ (limite) | ✅ |
| Workflow | ✅ | ✅ |
| Generation d'images | ❌ | ✅ |
| Modeles | Helium, Flash, Gemma | Helium, Neon, Carbon, Flash, Gemma, Image |
| Cout | **Gratuit** | Paiement a l'usage |

### Conseils pour la Cle API Gratuite

- Les **limites de debit** sont par modele et se reinitialisent quotidiennement. Changez de modele pour continuer a travailler.
- La **synchronisation RAG** est limitee. Lancez "Sync Vault" quotidiennement - les fichiers deja uploades sont ignores.

---

# Chat IA

La fonctionnalite Chat IA fournit une interface de conversation interactive avec Google Gemini, integree a votre coffre Obsidian.

![Generation d'images dans le chat](docs/images/chat_image.png)

## Ouvrir le Chat
- Cliquez sur l'icone Gemini dans le ruban
- Commande : "Gemini Helper: Open chat"
- Basculer : "Gemini Helper: Toggle chat / editor"

## Controles du Chat
- **Entree** - Envoyer le message
- **Shift+Entree** - Nouvelle ligne
- **Bouton Stop** - Arreter la generation
- **Bouton +** - Nouveau chat
- **Bouton Historique** - Charger les chats precedents

## Saisie vocale et lecture à voix haute

**Lire les réponses** — Activez *Lire automatiquement les réponses* dans le menu des outils du coffre. Tant que c'est actif, une puce au-dessus de la saisie l'indique, et son ✕ la désactive. Chaque bulle de réponse comporte aussi un bouton haut-parleur pour la lire à la demande ou l'arrêter en cours de phrase. La vitesse de lecture se règle juste sous l'interrupteur et dans Paramètres → Chat (de 0,5x à 5x ; la vitesse réellement atteinte dépend de la voix : les voix Windows cessent généralement d'accélérer au-delà de 4x environ). Pendant la lecture, l'invite système demande au modèle une réponse orale et brève plutôt que du Markdown, des titres, des listes, du code ou des URL.

**Envoyer le texte dicté** — Activez *Envoyer automatiquement le texte dicté* dans les paramètres : l'envoi se fait lorsque le texte collé ou dicté se termine par la phrase d'envoi (`envoie` en français, modifiable par langue). Cela fonctionne avec la dictée du système, Aqua Voice et d'autres outils vocaux.

**Conversation vocale** — Installez [speech-popup](https://github.com/takeshy/speech-popup) : un bouton micro apparaît au-dessus du bouton d'envoi. Il ne fait qu'ouvrir la fenêtre, donc une fenêtre fermée revient en un clic. Pendant une conversation :

- Parlez, puis envoyez depuis la fenêtre. speech-popup marque ce qu'il colle avec `⟦voice-chat⟧` (`show --append`), le texte est donc envoyé comme votre message ; un collage ordinaire du presse-papiers reste dans la zone de saisie, tout comme un collage qui arrive pendant la génération d'une réponse.
- La réponse est lue à voix haute (activée avec la conversation) et la fenêtre se rouvre environ 2,5 secondes après la fin de la lecture, pour que votre propre voix de synthèse ne soit pas enregistrée.
- Si vous coupez la lecture avec sa puce, la conversation continue : la fenêtre se rouvre après chaque réponse, en silence.
- **Pour terminer** : dites la phrase d'envoi sans rien dicter d'autre (`I'm done speaking` par défaut). speech-popup se ferme comme d'habitude, le chat reçoit un tour vide et le lit comme « j'ai fini », sans le moindre clic. Entrée dans une fenêtre vide, le ✕ de la puce et l'ouverture d'un autre chat y mettent fin également.
- Après la fin, la fenêtre reste ouverte. Ce qu'elle colle ensuite perd seulement la marque : le texte arrive dans la zone de saisie sans être envoyé, ce qui permet de dicter un long message en plusieurs fois et de l'envoyer soi-même.
- Si le PATH d'Obsidian ne trouve pas l'application, indiquez le chemin complet dans Paramètres → Chat → *Commande speech-popup*. Les échecs sont signalés avec la commande et son erreur.
- Sur Obsidian Flatpak, autorisez une fois le portail hôte avec `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian`, puis indiquez ci-dessus le chemin complet de l'exécutable sur l'hôte (par exemple `/home/you/.local/bin/speech-popup`) ; les commandes passent par `flatpak-spawn --host`. Snap n'a pas de portail équivalent : utilisez l'AppImage ou le Flatpak.

[Voir la démonstration de la conversation vocale sur YouTube](https://www.youtube.com/watch?v=w8uyateB-0s)

## Commandes Slash

Creez des modeles de prompts reutilisables declenches par `/` :

- Definissez des modeles avec `{selection}` (texte selectionne) et `{content}` (note active)
- Modele et recherche optionnels personnalisables par commande
- Tapez `/` pour voir les commandes disponibles

**Par defaut :** `/infographic` - Convertit le contenu en infographie HTML

![Exemple d'Infographie](docs/images/chat_infographic.png)

## Mentions @

Referencez des fichiers et variables en tapant `@` :

- `{selection}` - Texte selectionne
- `{content}` - Contenu de la note active
- N'importe quel fichier du coffre - Parcourez et inserez (chemin uniquement ; l'IA lit le contenu via les outils)

> [!NOTE]
> **Comment fonctionnent `{selection}` et `{content}` :** Lorsque vous passez de la vue Markdown a la vue Chat, la selection serait normalement effacee en raison du changement de focus. Pour preserver votre selection, le plugin la capture lors du changement de vue et met en surbrillance la zone selectionnee avec une couleur d'arriere-plan dans la vue Markdown. L'option `{selection}` n'apparait dans les suggestions @ que lorsqu'un texte a ete selectionne.
>
> `{selection}` et `{content}` ne sont intentionnellement **pas developpes** dans la zone de saisie--comme la zone de saisie du chat est compacte, developper un texte long rendrait la saisie difficile. Le contenu est developpe lorsque vous envoyez le message, ce que vous pouvez verifier en consultant votre message envoye dans le chat.

> [!NOTE]
> Les mentions @ de fichiers du coffre inserent uniquement le chemin du fichier — l'IA lit le contenu via les outils.

## Pieces Jointes

Joignez des fichiers directement : Images (PNG, JPEG, GIF, WebP), PDFs, Fichiers texte, Audio (MP3, WAV, FLAC, AAC, Opus, OGG), Video (MP4, WebM, MOV, AVI, MKV)

## Appel de Fonctions (Operations sur le Coffre)

L'IA peut interagir avec votre coffre en utilisant ces outils :

| Outil | Description |
|-------|-------------|
| `read_note` | Lire le contenu d'une note |
| `create_note` | Creer de nouvelles notes |
| `propose_edit` | Editer avec dialogue de confirmation |
| `propose_delete` | Supprimer avec dialogue de confirmation |
| `bulk_propose_edit` | Edition en masse de plusieurs fichiers avec dialogue de selection |
| `bulk_propose_delete` | Suppression en masse de plusieurs fichiers avec dialogue de selection |
| `search_notes` | Rechercher dans le coffre par nom ou contenu |
| `list_notes` | Lister les notes dans un dossier |
| `rename_note` | Renommer/deplacer des notes |
| `create_folder` | Creer de nouveaux dossiers |
| `list_folders` | Lister les dossiers dans le coffre |
| `get_active_note_info` | Obtenir des infos sur la note active |
| `get_rag_sync_status` | Verifier le statut de synchronisation RAG |
| `bulk_propose_rename` | Renommage en masse de plusieurs fichiers avec dialogue de selection |

### Mode Outils du Coffre

Cliquez sur l’icône de base de données à côté du champ de saisie pour choisir les outils du coffre accessibles à l’IA.

| Mode | Description | Outils Disponibles |
|------|-------------|-------------------|
| **Vault: Tous** | Acces complet au coffre | Tous les outils |
| **Vault: Sans recherche** | Exclure les outils de recherche | Tous sauf `search_notes`, `list_notes` |
| **Vault: Lecture seule** | Empêche la modification des notes et des dossiers | Recherche et lecture |
| **Vault: Desactive** | Aucun acces au coffre | Aucun |

<img src="docs/images/vault.png" width="492" alt="Modes d’accès au coffre et sélection automatique des outils dans le chat">

**Quand utiliser chaque mode :**

- **Vault: Tous** - Mode par defaut pour une utilisation generale. L'IA peut lire, ecrire et rechercher dans votre coffre.
- **Vault: Sans recherche** - Utilisez-le lorsque vous souhaitez rechercher uniquement avec RAG, ou lorsque vous connaissez deja le fichier cible. Cela evite les recherches redondantes dans le vault, economisant des tokens et ameliorant le temps de reponse.
- **Vault: Desactive** - Utilisez-le lorsque vous n'avez pas besoin d'acces au vault du tout.

> **Note :** RAG, Web Search, outils Vault et MCP peuvent tous etre utilises simultanement via l'API Interactions.

### Acces aux dossiers par l'IA

Dans **Parametres -> Espace de travail -> Dossiers auxquels l'IA peut acceder automatiquement**, vous pouvez choisir les dossiers que l'IA peut lire automatiquement. Utilisez cette option lorsqu'il existe des repertoires que vous ne voulez pas que l'IA lise sauf si vous joignez ou referencez explicitement des fichiers.

- Laissez vide pour autoriser l'IA a acceder a tout le coffre via les operations Vault automatiques
- Entrez des dossiers relatifs au coffre comme `Public` ou `Shared/Docs`, separes par des virgules
- L'acces au dossier racine ne se specifie pas avec `/`, `.` ou un chemin vide. Vide signifie aucune restriction de dossier, donc tout le coffre est autorise
- Les segments de chemin `.` et `..` sont rejetes
- Ce parametre limite les operations Vault automatiques dans Chat et les workflows de commande IA. Il ne limite pas la recuperation RAG, les pieces jointes manuelles, les outils MCP, les scripts ni les noeuds workflow note directs
- Pour les fichiers que l'IA ne doit jamais lire, utilisez le chiffrement au lieu de vous fier uniquement au perimetre de dossiers

## Edition Securisee

Quand l'IA utilise `propose_edit` :
1. Un dialogue de confirmation affiche les modifications proposees
2. Cliquez sur **Appliquer** pour ecrire les modifications dans le fichier
3. Cliquez sur **Annuler** pour annuler sans modifier le fichier

> Les modifications ne sont PAS ecrites tant que vous ne confirmez pas.

## Historique d'Edition

Suivez et restaurez les modifications apportees a vos notes :

- **Suivi automatique** - Toutes les modifications IA (chat, workflow) et manuelles sont enregistrees
- **Acces via menu fichier** - Clic droit sur un fichier markdown pour acceder a :
  - **Snapshot** - Sauvegarder l'etat actuel comme instantane
  - **History** - Ouvrir le modal d'historique d'edition

- **Palette de commandes** - Aussi disponible via la commande "Show edit history"
- **Vue des differences** - Voyez exactement ce qui a change avec ajouts/suppressions codes par couleur
- **Restaurer** - Revenez a n'importe quelle version precedente en un clic
- **Copier** - Enregistre une version historique comme nouveau fichier (nom par defaut : `{filename}_{datetime}.md`)
- **Modal redimensionnable** - Glissez pour deplacer, redimensionnez depuis les coins

**Affichage des differences :**
- Les lignes `+` existaient dans la version precedente
- Les lignes `-` ont ete ajoutees dans la version plus recente

**Comment ca fonctionne :**

L'historique d'edition utilise une approche basee sur les instantanes :

1. **Creation d'instantane** - Quand un fichier est ouvert pour la premiere fois ou modifie par l'IA, un instantane de son contenu est sauvegarde
2. **Enregistrement des differences** - Quand le fichier est modifie, la difference entre le nouveau contenu et l'instantane est enregistree comme entree d'historique
3. **Mise a jour de l'instantane** - L'instantane est mis a jour avec le nouveau contenu apres chaque modification
4. **Restaurer** - Pour restaurer une version precedente, les differences sont appliquees en sens inverse depuis l'instantane

**Quand l'historique est enregistre :**
- Modifications chat IA (outil `propose_edit`)
- Modifications de notes dans les workflows (noeud `note`)
- Sauvegardes manuelles via commande
- Auto-detection quand le fichier differe de l'instantane a l'ouverture

**Stockage :** L'historique des modifications est stocke en memoire et efface au redemarrage d'Obsidian. Le suivi persistant des versions est couvert par la recuperation de fichiers integree d'Obsidian.

![Modal Historique d'Edition](docs/images/edit_history.png)

## RAG

Generation Augmentee par Recuperation pour une recherche intelligente dans le coffre :

- **Fichiers supportes** - Markdown, PDF, Documents Office (Doc, Docx, XLS, XLSX, PPTX)
- **Mode interne** - Synchroniser les fichiers du coffre vers Google File Search
- **Mode externe** - Utiliser des IDs de store existants
- **Synchronisation incrementale** - Uploader uniquement les fichiers modifies
- **Dossiers cibles** - Specifier les dossiers a inclure
- **Patterns d'exclusion** - Patterns regex pour exclure des fichiers

![Parametres RAG](docs/images/setting_rag.png)

## Serveurs MCP

Les serveurs MCP (Model Context Protocol) fournissent des outils supplementaires qui etendent les capacites de l'IA au-dela des operations du vault.

**Configuration :**

1. Ouvrez les parametres du plugin -> section **Serveurs MCP**
2. Cliquez sur **Ajouter un serveur**
3. Entrez le nom et l'URL du serveur
4. Configurez les en-tetes optionnels (format JSON) pour l'authentification
5. Cliquez sur **Tester la connexion** pour verifier et recuperer les outils disponibles
6. Enregistrez la configuration du serveur

> **Note :** Le test de connexion est obligatoire avant l'enregistrement. Cela garantit que le serveur est accessible et affiche les outils disponibles.

![Parametres des Serveurs MCP](docs/images/setting_mcp.png)

**Utilisation des outils MCP :**

- **Dans le chat :** Cliquez sur **+** à côté des étincelles pour choisir les skills et les serveurs MCP. Les filtres **Tous**, **Skills** et **MCP** conservent votre sélection.
- **Dans les workflows :** Utilisez le noeud `mcp` pour appeler les outils du serveur MCP.

<img src="docs/images/mcp_skills.png" width="498" alt="Sélection des skills et des serveurs MCP avec recherche et filtres">

**Indices d'outils :** Apres un test de connexion reussi, les noms des outils disponibles sont enregistres et affiches dans les parametres et l'interface de chat.

### MCP Apps (UI Interactive)

Certains outils MCP retournent une UI interactive qui permet d'interagir visuellement avec les resultats de l'outil. Cette fonctionnalite est basee sur la [specification MCP Apps](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps).

**Comment ca fonctionne :**

- Quand un outil MCP retourne un URI de ressource `ui://` dans les metadonnees de sa reponse, le plugin recupere et affiche le contenu HTML
- L'UI est affichee dans un iframe isole pour la securite (`sandbox="allow-scripts allow-forms"`)
- Les applications interactives peuvent appeler des outils MCP supplementaires et mettre a jour le contexte via un pont JSON-RPC

**Dans le Chat :**
- MCP Apps apparait en ligne dans les messages de l'assistant avec un bouton developper/reduire
- Cliquez sur ⊕ pour developper en plein ecran, ⊖ pour reduire

**Dans les Workflows :**
- MCP Apps est affiche dans une boite de dialogue modale pendant l'execution du workflow
- Le workflow se met en pause pour permettre l'interaction de l'utilisateur, puis continue quand le modal est ferme

> **Securite :** Tout le contenu MCP App s'execute dans un iframe isole avec des permissions restreintes. L'iframe ne peut pas acceder au DOM de la page parente, aux cookies ou au stockage local. Seuls `allow-scripts` et `allow-forms` sont actives.

## Skills d'Agent

Etendez les capacites de l'IA avec des instructions personnalisees, des documents de reference et des workflows executables. Les skills suivent le modele standard de l'industrie pour les skills d'agent (ex. [OpenAI Codex](https://github.com/openai/codex) `.codex/skills/`).

- **Skills intégrés** - Connaissances spécifiques à Obsidian (Markdown, Canvas, Bases) incluses par défaut. Basé sur [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)
- **Instructions personnalisees** - Definissez un comportement specifique au domaine via des fichiers `SKILL.md`
- **Documents de reference** - Incluez des guides de style, modeles et listes de controle dans `references/`
- **Integration des workflows** - Les skills peuvent exposer des workflows comme outils de Function Calling
- **Skills externes** - Installez des skills compatibles depuis le depot officiel `takeshy/llm-hub-skills`
- **Commande slash** - Tapez `/folder-name` pour invoquer un skill instantanement et envoyer
- **Activation selective** - Choisissez quels skills sont actifs par conversation
- **Skills integres selon le contexte** - Quand un fichier Dashboard, Canvas ou Base est ouvert, le chat utilise automatiquement le skill integre correspondant au lieu du skill Markdown generique
- **Puces de skill cliquables** - Les puces des skills actifs dans la zone de saisie et sur les messages de l'assistant sont cliquables et ouvrent le `SKILL.md` correspondant (les skills integres sont affiches comme etiquettes statiques)
- **Recuperation d'erreurs de workflow** - Si un workflow de skill echoue pendant un chat, l'appel d'outil defaillant affiche un bouton **Ouvrir le workflow** qui ouvre le fichier *et* bascule la vue Gemini sur l'onglet Workflow / skill pour que vous puissiez editer et relancer immediatement

Creez des skills de la meme maniere que les workflows -- selectionnez **+ New (AI)**, cochez **"Creer en tant qu'agent skill"** et decrivez ce que vous souhaitez. L'AI genere a la fois les instructions du `SKILL.md` et le workflow. Pour editer un skill existant, ouvrez son `SKILL.md` et cliquez sur **Modifier le skill avec l'IA** dans l'onglet Workflow / skill -- l'IA met a jour ensemble le corps des instructions et le workflow reference.

![Parametres des skills externes](docs/images/external_skill.png)

Les skills externes sont importes depuis le depot officiel et copies dans le dossier `skills/` de votre coffre. Le panneau de parametres affiche les skills installables, les versions installees et les verifications de mise a jour par skill. Les skills importes utilisent le meme selecteur, les memes commandes slash, references et execution de workflow que les skills crees dans le coffre.

> **Pour les instructions de configuration et des exemples, demandez au chat Gemini Helper. La source de connaissances OKF integree contient la reference actuelle des Skills d'Agent.**

## Sources de connaissances OKF

Gemini Helper peut lire des bundles Open Knowledge Format (OKF) comme connaissance de chat. Activez **OKF** dans **Parametres → Sources de connaissances**, puis pointez-le vers un repertoire relatif au coffre tel que `Knowledge` ou `.Knowledge`.

![Parametres OKF](docs/images/okf.png)

OKF est ideal pour un contexte de domaine soigne : concepts, metriques, jeux de donnees, glossaires et playbooks. Il est injecte comme contexte de prompt compact, tandis que les skills restent l'endroit pour le comportement reutilisable, les references et les workflows executables.

Gemini Helper embarque egalement un bundle OKF integre sur ses propres fonctionnalites. Le chat peut utiliser cette connaissance integree pour repondre aux questions sur la configuration du plugin, les outils de chat, les skills, les workflows, le RAG, l'OKF, le MCP, les tableaux de bord, la securite et le depannage, sans necessiter de repertoire OKF separe.

![Exemple OKF](docs/images/okf_sample.png)

> **Pour la structure et les limites d'OKF, demandez au chat Gemini Helper ou parcourez le bundle OKF en anglais dans [`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md).**

## Ontologies

Enregistrez la [note d’exemple sur la remise adhérent](docs/examples/member-discount.md) dans votre coffre en conservant la propriété `type: Ontology`. Vous pouvez l’utiliser sans configurer OKF. Dans le chat, ouvrez **Knowledge → + → Ontologies** et sélectionnez **Member discount**. Cliquez sur le nom sous le champ de saisie pour voir le diagramme généré à partir du bloc JSON-LD (`jsonld`). **Edit comments** permet de commenter l’ontologie et chaque concept (`rdfs:comment`).

<img src="docs/images/ontology-graph.png" alt="Conditions à remplir par l’acheteur et sa commande pour bénéficier de la remise" width="544">

La fenêtre charge les cas de test (`individuals`) et les résultats attendus (`expected`) depuis le bloc `json` de la note. Cliquez sur **Run locally** pour lancer les cinq tests sans IA. Pour `orderC`, le nombre d’achats précédents manque. Le résultat attendu est donc **Unknown**.

<img src="docs/images/ontology-tests.png" alt="Les cinq résultats correspondent aux attentes" width="544">

Ouvrez **Results and explanations**, puis développez **Preferred member** sous `ren`. La rubrique **Missing facts** indique que le nombre d’achats précédents manque.

<img src="docs/images/ontology-reason.png" alt="L’adhésion est active, mais le nombre d’achats est inconnu." width="544">

Pour créer une note autonome avec la compétence `ontology`, choisissez **Knowledge → + → Create an ontology → Draft with AI**. Décrivez les règles et enregistrez la proposition validée via **Review and save → Save and use in chat**. Pour OKF, sélectionnez le paquet et activez `okf-ontology` afin de créer les règles avec leurs sources. Enregistrez `ontology.md` à côté de `index.md`. Les deux compétences demandent des tests aux valeurs limites et les résultats attendus. Les tests sont facultatifs, vérifiez leur présence avant d’enregistrer.

---

# Constructeur de Workflows

Construisez des workflows automatises multi-etapes directement dans les fichiers Markdown. **Aucune connaissance en programmation requise** - decrivez simplement ce que vous voulez en langage naturel, et l'IA creera le workflow pour vous.

![Editeur Visuel de Workflow](docs/images/visual_workflow.png)

## Execution des Workflows

**Depuis la Barre Laterale :**
1. Ouvrez l'onglet **Workflow / skill** dans la barre laterale
2. Ouvrez un fichier avec un bloc de code `workflow`
3. Selectionnez le workflow dans le menu deroulant (ou choisissez **Browse all workflows** pour rechercher tous les workflows du coffre)
4. Cliquez sur **Executer** pour lancer
5. Cliquez sur **Historique** pour voir les executions passees

**Depuis la Palette de Commandes (Run Workflow) :**

Utilisez la commande "Gemini Helper: Run Workflow" pour parcourir et executer des workflows depuis n'importe ou :

1. Ouvrez la palette de commandes et recherchez "Run Workflow"
2. Parcourez tous les fichiers du vault contenant des blocs de code workflow (les fichiers du dossier `workflows/` sont affiches en premier)
3. Previsualisez le contenu du workflow et l'historique de generation par IA
4. Selectionnez un workflow et cliquez sur **Run** pour executer

![Modal Executer Workflow](docs/images/workflow_list.png)

Ceci est utile pour executer rapidement des workflows sans naviguer d'abord vers le fichier du workflow.

![Historique des Workflows](docs/images/workflow_history.png)

## Creation de Workflows et Skills avec l'IA

**Vous n'avez pas besoin d'apprendre la syntaxe YAML ou les types de noeuds.** Decrivez simplement votre workflow en langage courant :

1. Ouvrez l'onglet **Workflow / skill** dans la barre laterale Gemini
2. Selectionnez **+ New (AI)** dans le menu deroulant
3. Decrivez ce que vous voulez : *"Creer un workflow qui resume la note selectionnee et l'enregistre dans un dossier summaries"*
4. Cochez **"Creer en tant qu'agent skill"** si vous souhaitez creer un agent skill au lieu d'un workflow autonome
5. Selectionnez un modele et cliquez sur **Generer**
6. L'IA produit d'abord un **plan** en langage simple — verifiez-le et cliquez sur **OK** pour continuer, **Replanifier** pour donner du feedback et regenerer le plan, ou **Annuler**
7. Apres la generation, l'IA execute une **verification** sur le resultat. Si des problemes sont detectes, vous pouvez choisir **OK** (avec dialogue de confirmation), **Affiner** (regenerer avec le feedback de la verification), ou **Annuler**. Les verifications sans probleme avancent automatiquement
8. Le workflow est sauvegarde une fois que vous acceptez l'apercu final

> **Astuce :** Lors de l'utilisation de **+ New (AI)** depuis le menu deroulant sur un fichier qui contient deja des workflows, le chemin de sortie est defini par defaut sur le fichier actuel. Le workflow genere sera ajoute a ce fichier.

**Creer un workflow depuis n'importe quel fichier :**

Lors de l'ouverture de l'onglet Workflow / skill avec un fichier qui n'a pas de bloc de code workflow, un bouton **"Create workflow with AI"** est affiche. Cliquez dessus pour generer un nouveau workflow (sortie par defaut : `workflows/{{name}}.md`).

**References de Fichiers avec @ :**

Tapez `@` dans le champ de description pour referencer des fichiers :
- `@{selection}` - Selection actuelle de l'editeur
- `@{content}` - Contenu de la note active
- `@path/to/file.md` - N'importe quel fichier du vault

Lorsque vous cliquez sur Generer, le contenu du fichier est integre directement dans la requete IA. Le frontmatter YAML est automatiquement supprime.

> **Conseil :** Ceci est utile pour creer des workflows bases sur des exemples ou modeles de workflow existants dans votre vault.

**Pieces Jointes :**

Cliquez sur le bouton de piece jointe pour joindre des fichiers (images, PDFs, fichiers texte) a votre demande de generation de workflow. Ceci est utile pour fournir un contexte visuel ou des exemples a l'IA.

**Utiliser des LLMs Externes (Copier le Prompt / Coller la Reponse) :**

Vous pouvez utiliser n'importe quel LLM externe (Claude, GPT, etc.) pour generer des workflows :

1. Remplissez le nom et la description du workflow comme d'habitude
2. Cliquez sur **Copy Prompt** - le prompt complet est copie dans le presse-papiers
3. Collez le prompt dans votre LLM prefere
4. Copiez la reponse du LLM
5. Collez-la dans la zone de texte **Paste Response** qui apparait
6. Cliquez sur **Apply** pour creer le workflow

La reponse collee peut etre du YAML brut ou un document Markdown complet avec des blocs de code `` ```workflow ``. Les reponses Markdown sont enregistrees telles quelles, preservant toute documentation incluse par le LLM.

![Creer un Workflow avec l'IA](docs/images/create_workflow_with_ai.png)

**Controles du Modal :**

Le modal de workflow IA supporte le positionnement par glisser-deposer et le redimensionnement depuis les coins pour une meilleure experience d'edition.

**Historique des Requetes :**

Chaque workflow genere par IA enregistre une entree d'historique au-dessus du bloc de code du workflow, incluant :
- Horodatage et action (Cree/Modifie)
- Votre description de la requete
- Contenus des fichiers references (dans des sections repliables)
**Modifier les workflows existants de la meme maniere :**
1. Chargez n'importe quel workflow
2. Cliquez sur le bouton **AI Modify** (icone etincelle)
3. Decrivez les modifications : *"Ajouter une etape pour traduire le resume en japonais"*
4. Le meme flux plan → generation → verification s'execute. Vous pouvez **Affiner** le resultat de la verification autant de fois que souhaite ; chaque Affiner declenche une nouvelle passe de generation et une nouvelle verification, afin que la verification affichee corresponde toujours au YAML final
5. Verifiez le diff avant/apres
6. Cliquez sur **Apply Changes** pour mettre a jour

**Modifier la competence avec l'IA :**

Lorsque le fichier actif est un `SKILL.md`, l'onglet Workflow / skill affiche un bouton **"Modifier la competence avec l'IA"** au lieu (ou en complement) du modificateur de workflow habituel. Il edite la competence dans son ensemble — a la fois le corps des instructions SKILL.md *et* le fichier de workflow reference — en une seule passe, en preservant le frontmatter de la competence (name, description, entrees workflows).

**Reference a l'Historique d'Execution :**

Lors de la modification d'un workflow avec l'IA, vous pouvez faire reference aux resultats d'execution precedents pour aider l'IA a comprendre les problemes :

1. Cliquez sur le bouton **Reference execution history**
2. Selectionnez une execution dans la liste (les executions en erreur sont surlignees)
3. Choisissez les etapes a inclure (les etapes en erreur sont preselectionnees)
4. L'IA recoit les donnees d'entree/sortie de l'etape pour comprendre ce qui a mal tourne

C'est particulierement utile pour deboguer les workflows - vous pouvez dire a l'IA "Corrige l'erreur a l'etape 2" et elle verra exactement quelle entree a cause l'echec.

**Historique des Requetes :**

Lors de la regeneration d'un workflow (en cliquant sur "Non" dans l'apercu), toutes les requetes precedentes de la session sont transmises a l'IA. Cela aide l'IA a comprendre le contexte complet de vos modifications sur plusieurs iterations.

**Edition Manuelle de Workflow :**

Editez les workflows directement dans l'editeur visuel de noeuds avec interface glisser-deposer.

![Edition Manuelle de Workflow](docs/images/modify_workflow_manual.png)

**Recharger depuis le Fichier :**
- Selectionnez **Reload from file** dans le menu deroulant pour reimporter le workflow depuis le fichier markdown

## Demarrage Rapide (Manuel)

Vous pouvez egalement ecrire des workflows manuellement. Ajoutez un bloc de code workflow a n'importe quel fichier Markdown :

````markdown
```workflow
name: Resume Rapide
nodes:
  - id: input
    type: dialog
    title: Entrez le sujet
    inputTitle: Sujet
    saveTo: topic
  - id: generate
    type: command
    prompt: "Ecrivez un bref resume sur {{topic.input}}"
    saveTo: result
  - id: save
    type: note
    path: "summaries/{{topic.input}}.md"
    content: "{{result}}"
    mode: create
```
````

Ouvrez l'onglet **Workflow / skill** dans la barre laterale Gemini pour l'executer.

## Types de Noeuds Disponibles

24 types de noeuds sont disponibles pour construire des workflows :

| Categorie | Noeuds |
|-----------|-------|
| Variables | `variable`, `set` |
| Controle | `if`, `while` |
| LLM | `command` |
| Donnees | `http`, `json`, `script` |
| Notes | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| Fichiers | `file-explorer`, `file-save` |
| Prompts | `prompt-file`, `prompt-selection`, `dialog` |
| Composition | `workflow` |
| RAG | `rag-sync` |
| Externe | `mcp`, `obsidian-command` |
| Utilitaire | `sleep` |

> **Pour les specifications detaillees des noeuds et des exemples, demandez au chat Gemini Helper. La source de connaissances OKF integree contient la reference actuelle des workflows.**

## Mode Raccourcis Clavier

Assignez des raccourcis clavier pour executer des workflows instantanement :

1. Ajoutez un champ `name:` a votre workflow
2. Ouvrez le fichier workflow et selectionnez le workflow dans le menu deroulant
3. Cliquez sur l'icone clavier (⌨️) dans le pied de page du panneau Workflow
4. Allez dans Parametres -> Raccourcis clavier -> recherchez "Workflow: [Nom de Votre Workflow]"
5. Assignez un raccourci (ex., `Ctrl+Shift+T`)

Quand declenche par raccourci :
- `prompt-file` utilise le fichier actif automatiquement (pas de dialogue)
- `prompt-selection` utilise la selection courante, ou le contenu complet du fichier si pas de selection

## Declencheurs d'Evenements

Les workflows peuvent etre automatiquement declenches par des evenements Obsidian :

![Parametres de Declencheur d'Evenement](docs/images/event_setting.png)

| Evenement | Description |
|-----------|-------------|
| Fichier Cree | Declenche quand un nouveau fichier est cree |
| Fichier Modifie | Declenche quand un fichier est sauvegarde (avec delai de 5s) |
| Fichier Supprime | Declenche quand un fichier est supprime |
| Fichier Renomme | Declenche quand un fichier est renomme |
| Fichier Ouvert | Declenche quand un fichier est ouvert |

**Configuration du declencheur d'evenement :**
1. Ajoutez un champ `name:` a votre workflow
2. Ouvrez le fichier workflow et selectionnez le workflow dans le menu deroulant
3. Cliquez sur l'icone eclair (⚡) dans le pied de page du panneau Workflow
4. Selectionnez quels evenements doivent declencher le workflow
5. Optionnellement ajoutez un filtre de pattern de fichier

**Exemples de patterns de fichier :**
- `**/*.md` - Tous les fichiers Markdown dans n'importe quel dossier
- `journal/*.md` - Fichiers Markdown dans le dossier journal uniquement
- `*.md` - Fichiers Markdown dans le dossier racine uniquement
- `**/{daily,weekly}/*.md` - Fichiers dans les dossiers daily ou weekly
- `projects/[a-z]*.md` - Fichiers commencant par une lettre minuscule

**Variables d'evenement :** Quand declenche par un evenement, ces variables sont definies automatiquement :

| Variable | Description |
|----------|-------------|
| `_eventType` | Type d'evenement : `create`, `modify`, `delete`, `rename`, `file-open` |
| `_eventFilePath` | Chemin du fichier affecte |
| `_eventFile` | JSON avec les infos du fichier (path, basename, name, extension) |
| `_eventFileContent` | Contenu du fichier (pour les evenements create/modify/file-open) |
| `_eventOldPath` | Chemin precedent (pour les evenements rename uniquement) |

> **Note :** Les noeuds `prompt-file` et `prompt-selection` utilisent automatiquement le fichier de l'evenement quand declenches par des evenements. `prompt-selection` utilise le contenu entier du fichier comme selection.

---

# Tableau de bord

Pour utiliser ces fonctionnalités, activez le module complémentaire [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub).

Construisez une **page d'accueil / de synthèse** personnelle à partir d'une grille de widgets responsive. Un tableau de bord est un fichier `.dashboard` qui organise des **vues Bases**, des **fichiers**, des **mémos de lecture**, des **pages web**, des **timelines**, la **sortie de workflows**, et des **tableaux kanban** dans une grille où l'on déplace et redimensionne par glisser-déposer — ouvrez-le comme n'importe quelle note pour voir un tableau modifiable en direct.

![Tableau de bord](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-overview.png)

**Créer un tableau de bord :**
- Commande : **« Gemini Helper : Créer un tableau de bord »** — crée un nouveau tableau dans `Dashboards/` et l'ouvre
- Ou demandez à l'IA dans le chat (le skill d'agent intégré **dashboard** crée les fichiers `.dashboard` et les fichiers `.base` sous-jacents pour vous)

**Édition :** Les tableaux de bord ne nécessitent plus de mode édition séparé. Faites glisser les widgets pour les déplacer, faites glisser la poignée en bas à droite pour les redimensionner, utilisez l'icône d'engrenage sur chaque widget pour ses paramètres, et utilisez **+ Ajouter un widget** dans la barre d'outils pour en ajouter d'autres. Chaque widget dispose également d'un bouton d'agrandissement ; cliquer dessus n'affiche que ce widget, et l'icône de restauration revient à la grille normale. Toutes les modifications sont enregistrées automatiquement.

![Organiser les widgets](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-arrange.gif)

## Types de widget

Cliquez sur **+ Ajouter un widget** pour choisir un type :

| Widget | Affiche | Configuration clé |
|--------|-------|------------|
| **Base** | Une vue nommée d'un fichier `.base` via l'interface Bases native d'Obsidian (tableau / cartes / liste) | chemin `base`, nom de `view` |
| **File** | Un fichier du coffre rendu en ligne : Markdown/texte/HTML, images, PDF, EPUB, et autres fichiers avec un bouton d'ouverture | `path`, `showHeader` |
| **Web Embed** | Une page web dans un iframe, avec un en-tête optionnel et un bouton d’ouverture dans le navigateur | `url`, `showHeader` |
| **Workflow** | La sortie d'un workflow, exécuté en headless et rendu en Markdown ou HTML | chemin `workflow`, `output`, `refreshInterval` |
| **Kanban** | Des notes sous forme de cartes déplaçables, groupées en colonnes par statut | fichier `.kanban` facultatif, filtre `tag`/`folder`, `statusProperty`, `columns`, `displayFields` |
| **Secret Manager** | Créer, rechercher, afficher, modifier et copier des secrets chiffrés du vault | dossier facultatif contenant des fichiers `.encrypted` |
| **Timeline** | Publications datées avec tags, images jointes, épinglage, filtres, longues publications repliables et réécriture de brouillon avec l'IA | `name`, `latestCount`, limites de repli |
| **MemoList** | Un index des fichiers de mémos de lecture du widget File sous `Dashboards/Memos/` | aucune |

Le widget **File** est la surface de lecture pour les notes et documents. Les fichiers Markdown/texte/HTML s'affichent en ligne, les images s'affichent directement, et les PDF/EPUB utilisent des vues de lecture continue. Sélectionnez du texte et faites un clic droit pour **Copier**, **Demander à l'IA**, ou **Ajouter au mémo**. Les mémos sont stockés à côté des données du tableau de bord sous `Dashboards/Memos/`, conservent des liens vers le texte cité lorsque c'est possible, et peuvent être édités ou supprimés depuis le panneau des mémos. Cliquer sur une citation de mémo revient à l'emplacement source ; pendant que le panneau des mémos est ouvert, les plages de mémos sont surlignées dans le document.

![Mémo du widget File](https://raw.githubusercontent.com/takeshy/obsidian-dashboard-hub/main/docs/images/dashboard-memos.gif)

Le widget **MemoList** liste les fichiers de mémos de l'ensemble du tableau de bord. Cliquer sur une ligne ne change pas de page ; cela agrandit ce widget et ouvre le fichier sélectionné avec son panneau de mémos. Restaurer le widget revient à la MemoList.

Les widgets **Base** et **Workflow** incluent un bouton **Créer avec l'IA** pour créer le fichier `.base` ou le workflow sous-jacent sans quitter le panneau de paramètres. Pour une base, l'IA peut inspecter vos notes avec des outils en lecture seule avant la création, et **Modifier avec l'IA** affiche un diff avec un champ d'instructions supplémentaires pour affiner avant d'appliquer.

## Timeline

Capturez des publications courtes datées directement sur un tableau de bord. Les widgets Timeline prennent en charge la saisie rapide, les images jointes, les filtres, les publications épinglées, l'édition en ligne, les longues publications repliables et la réécriture assistée par l'IA.

Utilisez **Modifier avec l'IA** depuis le composer ou l'éditeur en ligne pour réécrire un brouillon sans quitter le tableau de bord :

## Tableau Kanban

Transformez des notes en un tableau par glisser-déposer. Les cartes sont des notes correspondant à un filtre par **tag** et/ou **dossier**, groupées en colonnes selon une **propriété de statut** du frontmatter. Faites glisser une carte vers une autre colonne pour mettre à jour le statut de cette note — écrit directement dans le frontmatter de la note. Le tableau est entièrement interactif directement sur le tableau de bord.

Les définitions de tableau sont enregistrées comme fichiers YAML `.kanban` réutilisables sous `Dashboards/Kanbans/`. Les définitions inline existantes y sont migrées automatiquement. Plusieurs dashboards peuvent partager la même définition ; l'ordre des cartes reste propre à chaque widget.

- **Titre & Nouveau** — l'en-tête affiche un titre de tableau optionnel (pratique lorsqu'un tableau de bord contient plusieurs tableaux) et un bouton **Nouveau** qui ouvre une boîte de dialogue pour saisir un titre et choisir une colonne, puis crée une note correspondant déjà aux filtres du tableau (dossier, tag, statut).
- **Aperçu & ouverture** — cliquez sur une carte pour prévisualiser sa note dans une boîte de dialogue ; l'icône d'ouverture de la boîte de dialogue ouvre la note dans un nouvel onglet.
- **Colonnes** — codées par couleur et entièrement configurables ; une colonne optionnelle « Non spécifié » regroupe les cartes dont le statut ne correspond à aucune colonne.
- **Ordre manuel** — faites glisser les cartes vers le haut/bas dans une colonne pour conserver un ordre personnalisé pour le tableau.
- **Champs affichés** — listez des propriétés frontmatter supplémentaires (par ex. `priority`, `due`) à afficher sur chaque carte sous le titre.

Configurez tout depuis les paramètres du widget :

## Secret Manager

Secret Manager stocke chaque valeur dans un fichier `.encrypted` distinct du vault. Configurez d'abord un mot de passe dans **Paramètres → Chiffrement** ; les options de chiffrement du chat et des workflows n'ont pas besoin d'être activées.

- Créez et organisez les secrets dans un dossier racine facultatif (`Secrets` par défaut).
- Recherchez par nom, description ou métadonnées publiques sans déchiffrer les valeurs secrètes.
- Déverrouillez une valeur pour l'afficher, la modifier ou la copier ; le mot de passe est mis en cache pour la session.
- Modifiez la valeur, la description et les métadonnées publiques depuis le détail ; le fichier reste chiffré.
- Les valeurs en clair ne sont utilisées qu'en mémoire et ne sont jamais enregistrées sans chiffrement dans le vault.

> [!WARNING]
> Les noms, descriptions, métadonnées publiques et chemins du vault sont stockés hors du texte chiffré. Placez les mots de passe et jetons uniquement dans la valeur secrète.

> [!NOTE]
> **Les widgets de workflow lisent depuis un cache, pas en direct.** Un widget de workflow ne s'exécute que via le bouton **Exécuter**, l'exécution de test de l'éditeur de configuration, ou une fois à l'ouverture lorsque son résultat en cache est plus ancien que l'**intervalle d'actualisation automatique** (minutes ; `0` = manuel uniquement). Les résultats sont stockés comme fichiers normaux du coffre sous `Dashboards/Data/<encoded dashboard path>.json`, ils se synchronisent/versionnent comme les autres fichiers et sont inclus dans les workflows push/pull. Le workflow doit stocker sa sortie Markdown/HTML dans une variable (par défaut `result`).

> **Pour le format de fichier `.dashboard`, le schéma YAML et des conseils de génération par IA, demandez au chat Gemini Helper. La source de connaissances OKF intégrée contient la référence actuelle du tableau de bord.**

---

# Commun

## Modeles Supportes

### Plan Payant
| Modele | Description |
|--------|-------------|
| Gemini Helium | Modèle par défaut |
| Gemini 4 Carbon | Raisonnement approfondi |
| Gemini 4 Neon | Raisonnement rapide |
| Gemini 3.8 Flash | Réponses rapides |
| Gemini 3.5 Flash Lite | Faible coût |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | Génération et modification d’images |
| Gemini Nano Banana 2.1 | Génération et modification d’images |
| Gemini 3.1 Flash Lite (Image) | Génération d’images jusqu’à 1K |

> **Mode Thinking :** Pour les modeles Gemini pris en charge, choisissez le niveau de reflexion dans le selecteur a cote du choix du modele (`default` / `minimal` / `low` / `medium` / `high` / `xhigh`). `default` laisse le choix a l'API Gemini. Gemma 4 et les modeles d'image n'ont pas de selecteur. Le reglage est memorise par modele, et les mots-cles du message ne modifient plus automatiquement le niveau de reflexion.

### Plan Gratuit
| Modele | Operations sur le Coffre |
|--------|--------------------------|
| Gemini Helium | ✅ |
| Gemini 3.8 Flash | ✅ |
| Gemini 3.5 Flash Lite | ✅ |
| Gemma 4 (31B, 26B A4B MoE) | ✅ |

## Installation

### Plugins communautaires (Recommande)
1. Ouvrez **Parametres -> Plugins communautaires** dans Obsidian
2. Selectionnez **Parcourir**
3. Recherchez `Gemini Helper`
4. Installez et activez le plugin

### BRAT
Utilisez BRAT si vous souhaitez tester des versions beta directement depuis ce depot.

1. Installez le plugin [BRAT](https://github.com/TfTHacker/obsidian42-brat)
2. Ouvrez les parametres BRAT -> "Add Beta plugin"
3. Entrez : `https://github.com/takeshy/obsidian-gemini-helper`
4. Activez le plugin dans les parametres des plugins communautaires

### Manuel
1. Telechargez `main.js`, `manifest.json`, `styles.css` depuis les releases
2. Creez le dossier `gemini-helper` dans `.obsidian/plugins/`
3. Copiez les fichiers et activez dans les parametres Obsidian

### Depuis les Sources
```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## Configuration

### Parametres API
1. Obtenez une cle API depuis [ai.google.dev](https://ai.google.dev)
2. Entrez-la dans les parametres du plugin
3. Selectionnez le plan API (Gratuit/Payant)

![Parametres de Base](docs/images/setting_basic.png)

### Parametres de l'Espace de Travail
- **Prompt Systeme** - Instructions additionnelles pour l'IA
- **Limites d'Outils** - Controler les limites d'appels de fonctions
- **Dossiers auxquels l'IA peut acceder automatiquement** - Liste optionnelle de dossiers autorises pour l'acces automatique de l'IA au coffre. Laissez vide pour autoriser tout le coffre ; utilisez le chiffrement pour les fichiers que l'IA ne doit jamais lire

![Limites d'Outils](docs/images/setting_tool_history.png)

### Chiffrement

Configurez les clés protégeant l'historique de chat, les journaux de workflows, les fichiers chiffrés individuels et Secret Manager.

**Configuration :**

1. Definissez un mot de passe dans les parametres du plugin (stocke de maniere securisee via cryptographie a cle publique)

![Configuration initiale du chiffrement](docs/images/setting_initial_encryption.png)

2. Apres la configuration, activez le chiffrement pour chaque type de journal :
   - **Chiffrer l'historique de chat IA** - Chiffre les fichiers de conversation de chat
   - **Chiffrer les journaux d'execution de workflows** - Chiffre les fichiers d'historique de workflows

![Parametres de chiffrement](docs/images/setting_encryption.png)

Chaque paramètre de journal peut être activé ou désactivé indépendamment. L'éditeur de fichiers chiffrés et Secret Manager nécessitent uniquement la configuration initiale du mot de passe et des clés.

**Fonctionnalites :**
- **Controles separes** - Choisissez quels journaux chiffrer (chat, workflow, ou les deux)
- **Chiffrement automatique** - Les nouveaux fichiers sont chiffres lors de la sauvegarde selon les parametres
- **Mise en cache du mot de passe** - Entrez le mot de passe une fois par session
- **Visualiseur dedie** - Les fichiers chiffres s'ouvrent dans un editeur securise avec apercu
- **Métadonnées recherchables** - Ajoutez une description et des métadonnées clé/valeur explicitement publiques sans déchiffrer le fichier
- **Option de dechiffrement** - Supprimez le chiffrement de fichiers individuels si necessaire

**Fonctionnement :**

```
[Configuration - une fois lors de la definition du mot de passe]
Mot de passe -> Generer paire de cles (RSA) -> Chiffrer cle privee -> Stocker dans les parametres

[Chiffrement - pour chaque fichier]
Contenu du fichier -> Chiffrer avec nouvelle cle AES -> Chiffrer cle AES avec cle publique
-> Sauvegarder : donnees chiffrees + cle privee chiffree (depuis les parametres) + salt

[Dechiffrement]
Mot de passe + salt -> Restaurer cle privee -> Dechiffrer cle AES -> Dechiffrer contenu
```

- La paire de cles est generee une fois (la generation RSA est lente), la cle AES est generee par fichier
- Chaque fichier stocke : contenu chiffre + cle privee chiffree (copiee des parametres) + salt
- Les fichiers sont autonomes -- dechiffrables avec juste le mot de passe, sans dependance au plugin

<details>
<summary>Script Python de dechiffrement (cliquez pour developper)</summary>

```python
#!/usr/bin/env python3
"""Dechiffrer les fichiers Gemini Helper sans le plugin."""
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
        raise ValueError("Format de fichier chiffre invalide")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("Cle ou salt manquant dans frontmatter")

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
        print(f"Usage : {sys.argv[0]} <fichier_chiffre>")
        sys.exit(1)
    password = getpass.getpass("Mot de passe : ")
    print(decrypt_file(sys.argv[1], password))
```

Requis : `pip install cryptography`

</details>

> **Avertissement :** Si vous oubliez votre mot de passe, les fichiers chiffres ne peuvent pas etre recuperes. Conservez votre mot de passe en lieu sur.

> **Astuce :** Pour chiffrer tous les fichiers d'un repertoire en une fois, utilisez un workflow. Demandez au chat Gemini Helper l'exemple actuel de workflow `obsidian-command`.

![Processus de chiffrement des fichiers](docs/images/enc.png)

**Avantages de securite :**
- **Protege du chat IA** - Les fichiers chiffres ne peuvent pas etre lus par les operations de coffre de l'IA (outil `read_note`). Cela protege les donnees sensibles comme les cles API d'une exposition accidentelle pendant le chat.
- **Acces workflow avec mot de passe** - Les workflows peuvent lire les fichiers chiffres en utilisant le noeud `note-read`. A l'acces, une boite de dialogue de mot de passe apparait, et le mot de passe est mis en cache pour la session.
- **Stockez les secrets en securite** - Au lieu d'ecrire les cles API directement dans les workflows, stockez-les dans des fichiers chiffres. Le workflow lit la cle a l'execution apres verification du mot de passe.

### Commandes Slash
- Definir des modeles de prompts personnalises declenches par `/`
- Modele et recherche optionnels par commande

![Commandes Slash](docs/images/setting_slash_command.png)

## Prerequis

- Obsidian v0.15.0+
- Cle API Google AI
- Desktop et mobile supportes

## Confidentialite

**Donnees stockees localement :**
- Cle API (stockee dans les parametres Obsidian)
- Historique des chats (fichiers Markdown, optionnellement chiffres)
- Historique d'execution des workflows (optionnellement chiffre)
- Cles de chiffrement (cle privee chiffree avec votre mot de passe)

**Donnees envoyees a Google :**
- Tous les messages de chat et pieces jointes sont envoyes a l'API Google Gemini pour traitement
- Quand le RAG est active, les fichiers du coffre sont uploades vers Google File Search
- Quand la Recherche Web est activee, les requetes sont envoyees a Google Search / Tavily / Brave Search

**Donnees envoyees a des services tiers :**
- Les noeuds `http` des workflows peuvent envoyer des donnees a n'importe quelle URL specifiee dans le workflow

**Serveurs MCP (optionnel) :**
- Les serveurs MCP (Model Context Protocol) peuvent etre configures dans les parametres du plugin pour les noeuds `mcp` des workflows
- Les serveurs MCP sont des services externes qui fournissent des outils et capacites supplementaires

**Notes de securite :**
- Verifiez les workflows avant de les executer - les noeuds `http` peuvent transmettre des donnees du coffre a des endpoints externes
- Les noeuds `note` des workflows affichent un dialogue de confirmation avant d'ecrire des fichiers (comportement par defaut)
- Les commandes slash avec `confirmEdits: false` appliqueront automatiquement les modifications de fichiers sans afficher les boutons Appliquer/Annuler
- Informations d'identification sensibles : Ne stockez pas de cles API ou de tokens directement dans le YAML des workflows (en-tetes `http`, parametres `mcp`, etc.). Stockez-les plutot dans des fichiers chiffres et utilisez le noeud `note-read` pour les recuperer lors de l'execution. Les workflows peuvent lire les fichiers chiffres avec une demande de mot de passe.

Voir les [Conditions d'Utilisation de Google AI](https://ai.google.dev/terms) pour les politiques de retention des donnees.

## Licence

MIT

## Liens

- [Documentation API Gemini](https://ai.google.dev/docs)
- [Documentation des Plugins Obsidian](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## Plugins Associes

> **Depuis la v1.11.0, ce plugin se concentre exclusivement sur les fonctionnalites liees a Gemini.**
> Le support CLI a ete supprime. Un nouveau plugin [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub) a ete cree avec le support CLI et multi-fournisseurs LLM (OpenAI, Claude, OpenRouter, Local LLM).

| Plugin | Description |
|--------|-------------|
| obsidian-gemini-helper | Centre sur Gemini (RAG via File Search API) |
| obsidian-llm-hub | Support multi-LLM, Desktop uniquement (RAG via Embedding, supporte gemini-embedding-2-preview) |
| obsidian-local-llm-hub | LLM local uniquement (RAG via embeddings locaux uniquement) |

## Support

Si vous trouvez ce plugin utile, pensez a m'offrir un cafe !

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)
