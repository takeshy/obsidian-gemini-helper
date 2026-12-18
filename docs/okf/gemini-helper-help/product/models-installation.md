---
type: Product Reference
title: Models and Installation
description: Supported API plans, model availability, installation options, requirements, related plugins, and support links.
tags: [models, installation, requirements]
timestamp: 2026-12-19T00:00:00Z
---

# Models and Installation

Gemini Helper requires Obsidian v0.15.0 or later and a Google AI API key. Desktop and mobile Obsidian are supported, although absolute external OKF paths require desktop filesystem access.

Free API keys support basic chat, vault operations, web search, limited RAG sync, and workflows. Paid API keys add paid Gemini models and image generation.

# Paid Plan Models

- Gemini Helium (default).
- Gemini 4 Carbon - deep reasoning for complex tasks with a unified 1M-token input, thinking, and output context window.
- Gemini 4 Neon - fast frontier reasoning with a unified 1M-token context window and thinking through `xhigh`.
- Gemini 3.8 Flash - fast 1M-context model.
- Gemini 3.5 Flash Lite - low-latency, cost-effective 1M-context model.
- Gemma 4 31B.
- Gemma 4 26B A4B MoE.
- Gemini Nano Banana 3 - image generation and editing. Chat selects this model for automatic image generation on the paid plan.
- Gemini Nano Banana 2.1 - efficient image generation and editing with improved text rendering.
- Gemini 3.1 Flash Lite (Image) - fastest, lowest-cost image generation, up to 1K.

# Free Plan Models

- Gemini Helium (default).
- Gemini 3.8 Flash.
- Gemini 3.5 Flash Lite.
- Gemma 4 31B.
- Gemma 4 26B A4B MoE.

# Thinking Mode

Select the thinking level beside the model picker. Helium offers `minimal`, `low`, `medium`, `high`, and `xhigh`. Gemini 4 Neon supports `low` through `xhigh`, and Gemini 4 Carbon supports `low` through `high`. Choose `default` to let the API decide. The plugin remembers your choice for each model. Legacy workflows with thinking turned off use `minimal` for Helium and `low` for Neon and Carbon. Gemma 4 and image models have no thinking selector.

# Installation

Recommended installation is through Obsidian Community plugins: Settings -> Community plugins -> Browse -> search "Gemini Helper" -> install and enable.

BRAT can install beta versions from `https://github.com/takeshy/obsidian-gemini-helper`.

Manual installation copies `main.js`, `manifest.json`, and `styles.css` into `.obsidian/plugins/gemini-helper/`.

Source installation:

```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

# Related Plugins

Gemini Helper focuses exclusively on Gemini-related features. For multi-LLM support, use `obsidian-llm-hub`. For local LLM only workflows, use `obsidian-local-llm-hub`.
